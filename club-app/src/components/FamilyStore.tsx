import { PaidMembershipTiers } from "./PaidMembershipTiers";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Database } from "../types/database";
import { hasCurrentMemberPricing, prepareHostedCheckout } from "../lib/storeCheckout";
import returnsPolicy from "../../../shared/returns-policy.json";

type Variant = {
  id: string;
  name: string;
  price_delta_cents: number;
  member_price_delta_cents: number;
  inventory_quantity: number | null;
  attributes: Record<string, unknown>;
  is_active: boolean;
};

type Product = {
  id: string;
  product_key: string;
  name: string;
  product_type: string;
  description: string | null;
  base_price_cents: number;
  member_price_cents: number | null;
  currency: string;
  image_asset_key: string | null;
  track_inventory: boolean;
  inventory_quantity: number | null;
  allow_backorder: boolean;
  is_featured: boolean;
  product_variants: Variant[] | null;
};

type Membership = {
  plan_key: string | null;
  plan_name: string | null;
  subscription_status: string | null;
  current_period_end: string | null;
};

type CartLine = {
  productId: string;
  variantId: string | null;
  quantity: number;
};

function cartStorageKey(householdId: string) {
  return `dc-store-cart:${householdId}`;
}

function checkoutStorageKey(householdId: string) {
  return `dc-store-checkout:${householdId}`;
}

function rememberedCheckout(householdId: string) {
  try { return sessionStorage.getItem(checkoutStorageKey(householdId)); }
  catch { return null; }
}

function isCheckoutReturn() {
  return ["success", "canceled"].includes(new URLSearchParams(window.location.search).get("checkout") ?? "");
}

function rememberCheckout(householdId: string, sessionId: string | null) {
  try {
    if (sessionId) sessionStorage.setItem(checkoutStorageKey(householdId), sessionId);
    else sessionStorage.removeItem(checkoutStorageKey(householdId));
  } catch { /* The order remains available in the household order history. */ }
}

function readCart(householdId: string): CartLine[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(cartStorageKey(householdId)) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.slice(0, 50).filter((line): line is CartLine =>
      typeof line === "object" && line !== null &&
      typeof line.productId === "string" &&
      (line.variantId === null || typeof line.variantId === "string") &&
      Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= 20
    );
  } catch {
    return [];
  }
}

type CheckoutReadiness = {
  provider_configured: boolean;
  provider_status: string;
  health_status: string;
  message: string;
};

type CheckoutResult = Database["public"]["Functions"]["create_checkout_order"]["Returns"][number];

type ReturnStatus = "checking" | "paid" | "pending" | "canceled" | "unavailable";

function money(cents: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency
  }).format(cents / 100);
}

function productImage(assetKey: string | null) {
  if (!assetKey) return "https://dustincourageous.com/assets/images/dc-shield.jpeg";
  if (assetKey.startsWith("http")) return assetKey;
  return "https://dustincourageous.com/assets/images/" + assetKey;
}

export function FamilyStore({ householdId }: { householdId: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const loadVersion = useRef(0);
  const statusVersion = useRef(0);
  const actionBusy = useRef(false);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [cart, setCart] = useState<CartLine[]>(() => readCart(householdId));
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [promoCode, setPromoCode] = useState("");
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const [checkoutSummary, setCheckoutSummary] = useState<CheckoutResult | null>(null);
  const [checkoutReadiness, setCheckoutReadiness] = useState<CheckoutReadiness | null>(null);
  const [checkoutUncertain, setCheckoutUncertain] = useState(() => !!rememberedCheckout(householdId) || isCheckoutReturn());
  const [returnStatus, setReturnStatus] = useState<ReturnStatus | null>(() =>
    rememberedCheckout(householdId) ||
    isCheckoutReturn()
      ? "checking" : null
  );

  const checkReturnedCheckout = useCallback(async () => {
    const version = ++statusVersion.current;
    const sessionId = rememberedCheckout(householdId);
    if (!sessionId) {
      setReturnStatus("unavailable");
      return;
    }

    setReturnStatus("checking");
    try {
    const { data, error } = await supabase
      .from("checkout_session_summary")
      .select("checkout_status,order_status")
      .eq("checkout_session_id", sessionId)
      .eq("household_id", householdId)
      .maybeSingle();

    if (version !== statusVersion.current) return;
    if (error || !data) {
      setReturnStatus("unavailable");
    } else if (["paid", "fulfilled", "partially_fulfilled"].includes(data.order_status ?? "")) {
      setReturnStatus("paid");
      setCheckoutUncertain(false);
      setCart([]);
      rememberCheckout(householdId, null);
    } else if (["canceled", "expired", "failed"].includes(data.checkout_status ?? "") ||
      ["canceled", "failed"].includes(data.order_status ?? "")) {
      setReturnStatus("canceled");
      setCheckoutUncertain(false);
      rememberCheckout(householdId, null);
    } else {
      setReturnStatus("pending");
    }
    } catch {
      if (version === statusVersion.current) setReturnStatus("unavailable");
    }
  }, [householdId]);

  useEffect(() => {
    if (returnStatus === "checking") void checkReturnedCheckout();
    return () => { statusVersion.current += 1; };
    // Run once for the provider return; refreshes use the button below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [householdId]);

  const load = useCallback(async () => {
    const version = ++loadVersion.current;
    setCatalogLoading(true);
    setCatalogLoaded(false);
    setCatalogError("");
    setCheckoutReadiness(null);
    try {
    const [productResult, membershipResult, readinessResult] = await Promise.all([
      supabase
        .from("products")
        .select("id,product_key,name,product_type,description,base_price_cents,member_price_cents,currency,image_asset_key,track_inventory,inventory_quantity,allow_backorder,is_featured,product_variants(id,name,price_delta_cents,member_price_delta_cents,inventory_quantity,attributes,is_active)")
        .eq("status", "active")
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: true }),
      supabase
        .from("household_membership_summary")
        .select("plan_key,plan_name,subscription_status,current_period_end")
        .eq("household_id", householdId)
        .maybeSingle(),
      supabase.rpc("get_checkout_readiness")
    ]);

    const error = productResult.error || membershipResult.error || readinessResult.error;
    if (version !== loadVersion.current) return;
    if (error) throw error;

    const nextProducts = ((productResult.data ?? []) as Product[]).map((product) => ({
      ...product,
      product_variants: (product.product_variants ?? [])
        .filter((variant) => variant.is_active)
    }));

    setProducts(nextProducts);
    setCatalogLoaded(true);
    setMembership((membershipResult.data ?? null) as Membership | null);
    setCheckoutReadiness(((readinessResult.data ?? [])[0] ?? null) as CheckoutReadiness | null);

    setSelectedVariants((current) => {
      const next = { ...current };
      for (const product of nextProducts) {
        if (!next[product.id] && product.product_variants?.length) {
          next[product.id] = product.product_variants[0].id;
        }
      }
      return next;
    });
    } catch {
      if (version === loadVersion.current) setCatalogError("The store could not be loaded. Your saved cart is still here. Please try again.");
    } finally {
      if (version === loadVersion.current) setCatalogLoading(false);
    }
  }, [householdId]);

  useEffect(() => {
    void load();
    return () => { loadVersion.current += 1; };
  }, [load]);

  useEffect(() => {
    try {
      localStorage.setItem(cartStorageKey(householdId), JSON.stringify(cart));
    } catch {
      // Browsers with storage disabled can still use the cart for this session.
    }
  }, [householdId, cart]);

  useEffect(() => {
    if (!catalogLoaded) return;
    setCart((current) => current.filter((line) => {
      const product = products.find((item) => item.id === line.productId);
      if (!product) return false;
      const variants = product.product_variants ?? [];
      if (variants.length) return variants.some((variant) => variant.id === line.variantId);
      return line.variantId === null;
    }));
  }, [catalogLoaded, products]);

  const isPaidMember = hasCurrentMemberPricing(membership);

  function displayUnitPrice(product: Product, variantId: string | null) {
    const variant = variantId
      ? product.product_variants?.find((item) => item.id === variantId)
      : null;

    const productPrice =
      isPaidMember && product.member_price_cents !== null
        ? product.member_price_cents
        : product.base_price_cents;

    const variantDelta = variant
      ? isPaidMember
        ? variant.member_price_delta_cents
        : variant.price_delta_cents
      : 0;

    return Math.max(0, productPrice + variantDelta);
  }

  function addToCart(product: Product) {
    if (actionBusy.current || checkoutUncertain) return;
    const variantId = product.product_variants?.length
      ? selectedVariants[product.id] ?? product.product_variants[0].id
      : null;

    setCheckoutSummary(null);
    setMessage("");
    setCart((current) => {
      const existingIndex = current.findIndex(
        (line) => line.productId === product.id && line.variantId === variantId
      );

      if (existingIndex >= 0) {
        return current.map((line, index) =>
          index === existingIndex
            ? { ...line, quantity: Math.min(20, line.quantity + 1) }
            : line
        );
      }

      return [...current, { productId: product.id, variantId, quantity: 1 }];
    });
  }

  function updateQuantity(index: number, quantity: number) {
    if (actionBusy.current || checkoutUncertain) return;
    setCheckoutSummary(null);
    if (quantity <= 0) {
      setCart((current) => current.filter((_, lineIndex) => lineIndex !== index));
      return;
    }

    setCart((current) =>
      current.map((line, lineIndex) =>
        lineIndex === index
          ? { ...line, quantity: Math.max(1, Math.min(20, quantity)) }
          : line
      )
    );
  }

  const cartPreview = useMemo(
    () =>
      cart.map((line) => {
        const product = products.find((item) => item.id === line.productId);
        const variant = product?.product_variants?.find(
          (item) => item.id === line.variantId
        );

        return {
          line,
          product,
          variant,
          unitPrice: product ? displayUnitPrice(product, line.variantId) : 0
        };
      }),
    [cart, products, isPaidMember]
  );

  const previewSubtotal = cartPreview.reduce(
    (sum, item) => sum + item.unitPrice * item.line.quantity,
    0
  );

  async function checkout() {
    if (actionBusy.current || checkoutUncertain || !catalogLoaded || !cart.length) return;

    if (!checkoutReadiness?.provider_configured) {
      setMessage(checkoutReadiness?.message || "Online checkout is not connected yet.");
      return;
    }

    actionBusy.current = true;
    setWorking(true);
    setMessage("");
    setCheckoutSummary(null);

    try {
    const { data: checkoutRows, error: checkoutError } = await supabase.rpc(
      "create_checkout_order",
      {
        p_household_id: householdId,
        p_items: cart.map((line) => ({
          product_id: line.productId,
          variant_id: line.variantId,
          quantity: line.quantity
        })),
        p_promo_code: promoCode.trim() || undefined
      }
    );

    if (checkoutError) {
      // Network failures can arrive after the order has been committed.
      if (!checkoutError.code || !/^[A-Z0-9]{5}$/.test(checkoutError.code)) {
        setCheckoutUncertain(true);
        setReturnStatus("unavailable");
      }
      setMessage(checkoutError.message);
      return;
    }

    const summary = (checkoutRows ?? [])[0] as CheckoutResult | undefined;

    if (!summary) {
      throw new Error("The checkout response could not be confirmed. Check Orders & fulfillment before trying again.");
    }

    setCheckoutSummary(summary);
    const checkoutUrl = await prepareHostedCheckout(supabase, summary.checkout_session_id, (sessionId) => {
      rememberCheckout(householdId, sessionId);
      setCheckoutUncertain(true);
      setReturnStatus("pending");
    });
    window.location.assign(checkoutUrl);
    } catch (error) {
      setCheckoutUncertain(true);
      setReturnStatus(rememberedCheckout(householdId) ? "pending" : "unavailable");
      setMessage(error instanceof Error ? error.message : "Checkout could not be confirmed. Check Orders & fulfillment before trying again.");
    } finally {
      actionBusy.current = false;
      setWorking(false);
    }
  }

  return (
    <div className="family-store">
      <section className="family-store-hero">
        <div>
          <p className="eyebrow gold">Courageous Kids Store</p>
          <h1>Books, Gear & Adventure Extras</h1>
          <p>
            Explore approved Dustin Courageous books and adventure extras for your family.
            Available discounts and your final total are confirmed before payment.
          </p>
        </div>
        <div className="store-member-chip">
          <span>{catalogLoaded && isPaidMember ? "Member pricing" : "Household access"}</span>
          <strong>{catalogLoaded ? membership?.plan_name || "Membership details unavailable" : "Checking membership..."}</strong>
        </div>
      </section>

      <section className="settings-card">
        <h2>Adventure Club memberships</h2>
        <PaidMembershipTiers />
      </section>
      {message && <div className="form-message" role="alert">{message}</div>}

      {returnStatus && (
        <section className="store-return-status" role="status" aria-live="polite">
          <strong>{returnStatus === "paid" ? "Payment confirmed" : "Checkout update"}</strong>
          <p>
            {returnStatus === "checking" && "Checking your order with Adventure Club..."}
            {returnStatus === "paid" && "Your order is paid. You can find it under Membership & Settings → Orders & fulfillment."}
            {returnStatus === "pending" && "Your payment has not been confirmed yet. It may take a moment for the provider to notify us. Please check again before placing another order."}
            {returnStatus === "canceled" && "This checkout did not complete. Your cart is still here if you want to try again."}
            {returnStatus === "unavailable" && "We could not verify this checkout in this browser. Check Orders & fulfillment or contact support before trying again."}
          </p>
          <p>{returnsPolicy}</p>
          {(returnStatus === "pending" || returnStatus === "unavailable") && (
            <div className="button-row">
              <button type="button" className="secondary-button" disabled={working} onClick={() => void checkReturnedCheckout()}>
                Check order status
              </button>
            </div>
          )}
        </section>
      )}

      {catalogLoading ? <p className="muted" role="status">Loading the family store...</p> : catalogError ? (
        <div className="empty-state">
          <p role="alert">{catalogError}</p>
          <button type="button" className="secondary-button" onClick={() => void load()}>Retry Store</button>
        </div>
      ) : <div className="family-store-layout">
        <section className="store-catalog">
          <div className="section-heading">
            <div>
              <p className="eyebrow red">Shop</p>
              <h2>Adventure Club Products</h2>
            </div>
            <span className="pill">{products.length} available</span>
          </div>

          {products.length ? (
            <div className="store-product-grid">
              {products.map((product) => {
                const variants = product.product_variants ?? [];
                const variantId = variants.length
                  ? selectedVariants[product.id] ?? variants[0].id
                  : null;
                const variant = variants.find((item) => item.id === variantId);
                const unitPrice = displayUnitPrice(product, variantId);
                const regularPrice =
                  product.base_price_cents + (variant?.price_delta_cents ?? 0);
                const soldOut = product.track_inventory && (
                  variant
                    ? variant.inventory_quantity === 0 && !product.allow_backorder
                    : product.inventory_quantity === 0 && !product.allow_backorder);

                return (
                  <article className="store-product-card" key={product.id}>
                    <div className="store-product-image">
                      <img src={productImage(product.image_asset_key)} alt={product.name} />
                      {product.is_featured && <span>Featured</span>}
                    </div>

                    <div className="store-product-copy">
                      <span>{product.product_type.replaceAll("_", " ")}</span>
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>

                      {variants.length > 0 && (
                        <label>
                          Option
                          <select
                            value={variantId ?? ""}
                            onChange={(event) =>
                              setSelectedVariants((current) => ({
                                ...current,
                                [product.id]: event.target.value
                              }))
                            }
                          >
                            {variants.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}

                      <div className="store-price-row">
                        <div>
                          <strong>{money(unitPrice, product.currency)}</strong>
                          {isPaidMember && unitPrice < regularPrice && (
                            <small>{money(regularPrice, product.currency)} regular</small>
                          )}
                        </div>
                        <button
                          className="secondary-button"
                          type="button"
                          disabled={soldOut || working || checkoutUncertain}
                          onClick={() => addToCart(product)}
                        >
                          {soldOut ? "Sold out" : "Add to cart"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">◆</div>
              <h3>The store catalog is being prepared.</h3>
              <p>
                Products will appear only after their DC brand review is approved and they are
                activated through Governance.
              </p>
            </div>
          )}
        </section>

        <aside className="store-cart">
          <div className="section-heading compact-heading">
            <div>
              <p className="eyebrow gold">Cart</p>
              <h2>Your Order</h2>
            </div>
            <span className="pill">
              {cart.reduce((sum, line) => sum + line.quantity, 0)} items
            </span>
          </div>

          {cartPreview.length ? (
            <>
              <div className="store-cart-lines">
                {cartPreview.map((item, index) => (
                  <article
                    key={item.line.productId + ":" + String(item.line.variantId)}
                  >
                    <div>
                      <strong>{item.product?.name || "Product"}</strong>
                      {item.variant && <small>{item.variant.name}</small>}
                      <span>{money(item.unitPrice, item.product?.currency)} each</span>
                    </div>

                    <div className="store-quantity">
                      <button
                        type="button"
                        disabled={working || checkoutUncertain}
                        aria-label={`Decrease quantity of ${item.product?.name || "product"}`}
                        onClick={() =>
                          updateQuantity(index, item.line.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <strong>{item.line.quantity}</strong>
                      <button
                        type="button"
                        disabled={working || checkoutUncertain || item.line.quantity >= 20}
                        aria-label={`Increase quantity of ${item.product?.name || "product"}`}
                        onClick={() =>
                          updateQuantity(index, item.line.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <label className="store-promo">
                Promo code <span className="optional">(optional)</span>
                <input
                  disabled={working || checkoutUncertain}
                  value={promoCode}
                  onChange={(event) =>
                    setPromoCode(event.target.value.toUpperCase().trim())
                  }
                  placeholder="CODE"
                />
              </label>

              <div className="store-total-preview">
                <span>Estimated Merchandise Subtotal</span>
                <strong>{money(previewSubtotal, cartPreview[0]?.product?.currency)}</strong>
                <small>
                  Final member pricing, promo discount, inventory, tax, and shipping are
                  validated server-side before payment.
                </small>
              </div>

              {checkoutSummary && (
                <div className="store-server-total">
                  <span>Server-validated Total</span>
                  <strong>
                    {money(checkoutSummary.total_cents, checkoutSummary.currency)}
                  </strong>
                  {checkoutSummary.discount_cents > 0 && (
                    <small>
                      Includes {money(checkoutSummary.discount_cents, checkoutSummary.currency)} discount
                    </small>
                  )}
                </div>
              )}

              <button
                className="primary-button store-checkout-button"
                type="button"
                disabled={working || checkoutUncertain || !checkoutReadiness?.provider_configured}
                onClick={() => void checkout()}
              >
                {working
                  ? "Preparing secure checkout..."
                  : checkoutUncertain
                    ? "Check current order first"
                  : checkoutReadiness?.provider_configured
                    ? "Continue to secure checkout"
                    : "Checkout coming soon"}
              </button>

              {!checkoutReadiness?.provider_configured && (
                <p className="store-provider-note">
                  Checkout hasn’t opened yet. You won’t be charged.
                </p>
              )}

              <p className="privacy-note">{returnsPolicy}</p>

              <p className="privacy-note">
                Adventure Club does not collect or store your card number or CVV. Payment is
                completed only through the configured hosted payment provider.
              </p>
            </>
          ) : (
            <p className="muted">Your cart is empty.</p>
          )}
        </aside>
      </div>}
    </div>
  );
}

import { useState } from "react";
import { churchQuote, churchSku, lastPlan, planChoice, rememberPlan } from "../lib/planChoice";
import paidTiers from "../../../shared/club-membership-tiers.json";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (cents: number) => currency.format(cents / 100);
const first = paidTiers.find(t => t.churchBand === "first")!;
const repeat = paidTiers.find(t => t.churchBand === "repeat")!;
const testStore = import.meta.env.VITE_CLUB_TEST_STORE === "true";

export function PaidMembershipTiers({ familyHub = false }: { familyHub?: boolean }) {
  const [saved] = useState(() => testStore ? lastPlan() : null);
  const [count, setCount] = useState(saved?.count ?? "0");
  const [sku, setSku] = useState(saved?.sku ?? "");
  const [stored, setStored] = useState(true);
  const total = churchQuote(count);
  const choice = planChoice(sku, count);
  function choose(next: string, kids: string) {
    setSku(next);
    setStored(rememberPlan(planChoice(next, kids)));
  }
  return (
    <>
      <p className="settings-note">Dustin Courageous LLC offers these monthly plans. Paid enrollment hasn’t opened yet.</p>
      <div className="membership-plan-grid">
        {paidTiers.map(tier => (
          <article className="membership-plan-card" key={tier.sku}>
            <h3>{tier.option}</h3>
            <strong>{money(tier.cents)} / month</strong>
            <p>{tier.terms}</p>
            {testStore && <button type="button" className="secondary-button"
              aria-pressed={sku === tier.sku} disabled={tier.sku === churchSku && total === null}
              onClick={() => choose(tier.sku, count)}>Choose {tier.option}</button>}
          </article>
        ))}
      </div>
      <h3>Church plans</h3>
      <p>When enrollment opens, families can join on their own with a church tag. Churches can also cover kids. Add {money(first.cents)} a month for up to {first.kids} kids or {money(repeat.cents)} for up to {repeat.kids}. Each additional group of {repeat.kids} or fewer costs {money(repeat.cents)} a month.</p>
      <label>How many kids will the church pay for?
        <input type="number" min="0" step="1" value={count} onChange={event => {
          setCount(event.target.value);
          if (sku === churchSku) choose(sku, event.target.value);
        }} />
      </label>
      <output aria-live="polite">{total !== null ? "Church total per month including the base plan is " + money(total) + "." : "Enter a whole number of kids."}</output>
      {testStore && choice && <div className="settings-card" role="status">
        <strong>Test selection · {choice.label} · {money(choice.cents)} per month</strong>
        <p>This selection does not charge you or change your membership.</p>
        {familyHub ? <a className="primary-button" href={choice.href}>Review test cart</a> :
          <p>{stored ? "After signup, open Family Hub and choose Membership & Settings to review your test cart." :
            "This browser could not save the selection. Choose your plan again in Family Hub."}</p>}
        <button type="button" className="text-button" onClick={() => choose("", "0")}>Clear selection</button>
      </div>}
      <h3>E-reader</h3>
      <p>Each e-reader purchase includes the books you buy and free club access. Paid members can use the e-reader. A one-year commitment includes all books. Register up to 3 devices per account. Keep your login in your household.</p>
    </>
  );
}

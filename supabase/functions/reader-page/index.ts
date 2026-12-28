import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.117.1";
import { pageHeaders, readPage } from "./page.ts";

Deno.serve(async (req: Request) => {
  const headers = pageHeaders(req.headers.get("Origin"));
  const deny = (status: number) => new Response(null, { status, headers });
  if (req.headers.has("Origin") && !headers.has("Access-Control-Allow-Origin")) return deny(403);
  if (req.method === "OPTIONS") return deny(204);
  if (req.method !== "POST") return deny(405);
  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return deny(401);
  const input = await req.json().catch(() => null);
  if (!input) return deny(400);
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const publishable = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ?? "{}").default;
    const secret = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default;
    if (!url || !publishable || !secret) return deny(503);
    const auth = { persistSession: false, autoRefreshToken: false };
    const caller = createClient(url, publishable, { auth, global: { headers: { Authorization: authorization } } });
    const identity = await caller.auth.getUser(authorization.slice(7));
    if (identity.error || !identity.data.user) return deny(401);
    const image = await readPage(input, {
      async manifest(childId, bookId, deviceKey) {
        const { data, error } = await caller.rpc("get_digital_book", {
          p_child_profile_id: childId, p_book_id: bookId, p_device_key: deviceKey
        });
        return error ? null : data;
      },
      async image(path) {
        const server = createClient(url, secret, { auth });
        const { data, error } = await server.storage.from("dc-digital-books").download(path);
        return error ? null : data;
      }
    });
    if (!image) return deny(403);
    // supabase-js reads octet-stream responses as Blob, but image/* as text.
    headers.set("Content-Type", "application/octet-stream");
    headers.set("X-Reader-Type", image.type);
    return new Response(image, { status: 200, headers });
  } catch {
    return deny(503);
  }
});

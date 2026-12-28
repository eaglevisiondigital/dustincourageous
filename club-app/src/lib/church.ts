import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../types/database";

export type ChurchLink = { tag: string | null; seats: number; paidUntil: string | null };
type Reservation = { id: string; seats: number; claimed: boolean };
export type ChurchCoverage = {
  tag: string; capacity: number; paidUntil: string | null; reservations: Reservation[];
  code: string | null; reference: string | null;
};

// These review-only RPCs are intentionally absent from the deployed database types.
type Client = SupabaseClient<Database>;
type Draft = { rpc: (name: "club_church" | "club_church_seats", args: Record<string,string|number|null>) =>
  PromiseLike<{data: unknown; error: {code?: string} | null}> };
const isCount = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
const validDate = (value: unknown) => typeof value === "string" && Number.isFinite(Date.parse(value));
const isCode = (value: unknown): value is string => typeof value === "string" && /^[0-9A-F]{32}$/.test(value);

async function request(client: Client, name: Parameters<Draft["rpc"]>[0], args: Parameters<Draft["rpc"]>[1]) {
  const {data,error} = await (client as unknown as Draft).rpc(name,args);
  if (error?.code === "PGRST202") throw new Error("Church connections are not open yet.");
  if (error || !data || typeof data !== "object") throw new Error("Church access could not be confirmed.");
  return data;
}

export async function churchLink(client: Client, householdId: string, change?: {tag:string; code?:string} | "unlink") {
  const tag = change === "unlink" ? "" : change?.tag.trim() ?? null;
  const code = change && change !== "unlink" ? change.code?.trim().toUpperCase() || null : null;
  if (!householdId || (tag === "" && change !== "unlink") || (code !== null && !isCode(code))) {
    throw new Error("Check your church tag and coverage code.");
  }
  const result = await request(client, "club_church", {
    p_household_id:householdId, p_tag:tag, p_code:code
  }) as ChurchLink;
  if ((result.tag !== null && (typeof result.tag !== "string" || !result.tag.trim())) ||
      (tag !== null && result.tag !== (tag || null)) || !isCount(result.seats) ||
      (result.seats > 0 ? !result.tag || !validDate(result.paidUntil) : result.paidUntil !== null || !!code)) {
    throw new Error("Church connection could not be confirmed.");
  }
  return result;
}

export async function churchCoverage(client: Client, churchId: string, change?: {kids:number} | {release:string}) {
  const kids = change && "kids" in change ? change.kids : null;
  const release = change && "release" in change ? change.release : null;
  if (!churchId || (kids !== null && (!isCount(kids) || !kids)) || (release !== null && !release)) {
    throw new Error("Check the number of seats or reservation.");
  }
  const result = await request(client,"club_church_seats",{
    p_church_id:churchId, p_kids:kids, p_release:release
  }) as ChurchCoverage;
  if (!result.tag || typeof result.tag !== "string" || !isCount(result.capacity) ||
      (result.paidUntil !== null && !validDate(result.paidUntil)) || (result.capacity > 0 && !result.paidUntil) ||
      !Array.isArray(result.reservations) || result.reservations.some(r => !r || typeof r.id !== "string" || !r.id ||
        !isCount(r.seats) || r.seats===0 || typeof r.claimed !== "boolean" || r.id === release) ||
      (kids !== null ? !isCode(result.code) || !result.reservations.some(r => r.id === result.reference && r.seats === kids && !r.claimed)
        : result.code !== null || result.reference !== null)) {
    throw new Error("Check current coverage before trying again.");
  }
  return result;
}

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../types/database";

const states = ["purchase_required", "eligible", "invalid", "limited", "lifetime", "unavailable"] as const;
export type KingsKidsStatus = typeof states[number];
type Args = { p_household_id: string; p_guardian_session_token: string; p_code?: string };
type AccessDatabase = Database & { public: { Functions: { kings_kids: { Args: Args; Returns: string } } } };

export async function checkKingsKids(client: SupabaseClient<Database>, householdId: string, code?: string): Promise<KingsKidsStatus> {
  const unlock = sessionStorage.getItem("dc_guardian_session_token");
  if (!householdId || !unlock) throw new Error("Unlock Family Hub again.");
  const args: Args = { p_household_id: householdId, p_guardian_session_token: unlock };
  if (code !== undefined) {
    if (!code.trim() || code.length > 256) return "invalid";
    args.p_code = code.trim().toUpperCase();
  }
  const { data, error } = await (client as unknown as SupabaseClient<AccessDatabase>).rpc("kings_kids", args);
  if (error || !states.some(s => s === data)) throw new Error("Could not confirm access.");
  return data as KingsKidsStatus;
}

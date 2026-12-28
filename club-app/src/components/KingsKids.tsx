import { useRef, useState } from "react";
import { checkKingsKids, type KingsKidsStatus } from "../lib/kingsKids";
import { supabase } from "../lib/supabase";

const messages: Record<KingsKidsStatus, string> = {
  purchase_required: "Sign in with the account that purchased a digital book for this family. A print book or membership alone does not qualify.",
  eligible: "Your digital book purchase qualifies. Enter your code for lifetime Club access at no charge.",
  invalid: "We couldn’t redeem that code. Check the code and whether it has already been used.",
  limited: "Please wait a minute before trying again.",
  lifetime: "Your family has lifetime Club access through King’s Kids. This does not cancel any separate subscription.",
  unavailable: "Redemption is unavailable right now. Your code was not used."
};

export function KingsKids({ householdId }: { householdId: string }) {
  return <Redemption key={householdId} householdId={householdId} />;
}

function Redemption({ householdId }: { householdId: string }) {
  const [state,setState] = useState<KingsKidsStatus | "failed" | null>(null);
  const [busy,setBusy] = useState(false);
  const pending = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  async function check(code?: string) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    if (input.current) input.current.value = "";
    try {
      setState(await checkKingsKids(supabase, householdId, code));
    } catch {
      setState("failed");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return <section className="settings-card" aria-busy={busy}>
    <h3>King’s Kids lifetime access</h3>
    {busy && <p role="status">Checking access...</p>}
    {!busy && state && <p role="status">{state === "failed" ?
      "We couldn’t confirm access. Unlock Family Hub again and check your status before retrying." : messages[state]}</p>}
    {(state === "eligible" || state === "invalid") ?
      <form onSubmit={event => { event.preventDefault(); void check(input.current?.value ?? ""); }}>
        <label>King’s Kids code
          <input type="password" autoComplete="off" ref={input} required maxLength={256} disabled={busy} />
        </label>
        <button className="primary-button" disabled={busy}>Redeem lifetime access</button>
      </form> :
      state !== "lifetime" && <button className="secondary-button" type="button" disabled={busy} onClick={() => void check()}>
        {state ? "Check access again" : "Check my eligibility"}
      </button>}
  </section>;
}

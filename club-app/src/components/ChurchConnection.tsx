import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { churchLink, type ChurchLink } from "../lib/church";

export function ChurchConnection({ householdId, onChange }: { householdId:string; onChange:()=>Promise<void> }) {
  const [link,setLink] = useState<ChurchLink|null>(null);
  const [tag,setTag] = useState("");
  const [code,setCode] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(true);
  const [retry,setRetry] = useState(0);
  const [confirm,setConfirm] = useState(false);
  const saving = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current=true;
    return ()=>{mounted.current=false;};
  },[]);

  useEffect(() => {
    let current = true;
    setBusy(true);
    setError("");
    churchLink(supabase,householdId).then(result => {
      if (current) {setLink(result);setTag(result.tag ?? "");}
    }).catch(reason => {
      if (current) setError(reason instanceof Error && reason.message === "Church connections are not open yet."
        ? reason.message : "We couldn’t load your church connection.");
    }).finally(() => {if (current) setBusy(false);});
    return () => {current=false;};
  },[householdId,retry]);

  async function save(unlink=false) {
    if (busy || saving.current) return;
    saving.current=true;
    setBusy(true);
    setError("");
    try {
      const result = await churchLink(supabase,householdId,unlink ? "unlink" : {tag,code});
      if (!mounted.current) return;
      setLink(result);
      setTag(result.tag ?? "");
      setCode("");
      setConfirm(false);
      if (link?.seats !== result.seats) await onChange();
    } catch {
      setError(unlink ? "We couldn’t confirm removal. Refresh your connection." :
        "We couldn’t confirm your connection. Check the tag and any coverage code. Coverage must include all active kids.");
    } finally {
      saving.current=false;
      setBusy(false);
    }
  }

  return (
    <section className="settings-card" aria-busy={busy}>
      <h2>Church connection</h2>
      <p className="settings-note">A church tag connects your family without changing your plan or sharing your children’s profiles. A church can also give you a one-time code to cover your kids.</p>
      {error && <p role="alert">{error}</p>}
      {link && <>
        <p role="status">{link.tag ? <>Connected to <strong>{link.tag}</strong>. {link.paidUntil
          ? <>Your church covers {link.seats} {link.seats===1?"kid":"kids"} through {new Date(link.paidUntil).toLocaleDateString()}.</>
          : "Your family manages its own plan."}</> : "No church connected."}</p>
        {!link.seats && <form className="form-stack" onSubmit={event => {event.preventDefault();void save();}}>
          {!link.tag && <label>Church tag
            <input required value={tag} disabled={busy} autoCapitalize="none" onChange={e=>setTag(e.target.value)}/>
          </label>}
          <label>Coverage code{!link.tag && " (optional)"}
            <input required={!!link.tag} value={code} disabled={busy} autoComplete="off" onChange={e=>setCode(e.target.value)}/>
          </label>
          <button className="primary-button compact" disabled={busy || !tag.trim() || (!!link.tag && !code.trim())}>
            {code.trim() ? "Use coverage code" : link.tag ? "Add coverage" : "Connect church"}
          </button>
        </form>}
        {link.tag && (confirm ? <>
          <p>Disconnecting releases any church coverage immediately. Your own purchases stay with your family.</p>
          <button type="button" className="secondary-button" disabled={busy} onClick={()=>void save(true)}>Confirm disconnect</button>
          <button type="button" className="text-button" disabled={busy} onClick={()=>setConfirm(false)}>Keep connection</button>
        </> : <button type="button" className="text-button" disabled={busy} onClick={()=>setConfirm(true)}>Disconnect church</button>)}
      </>}
      {error && <button type="button" className="secondary-button" disabled={busy} onClick={()=>setRetry(v=>v+1)}>Refresh connection</button>}
    </section>
  );
}

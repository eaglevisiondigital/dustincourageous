import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { churchCoverage, type ChurchCoverage as Coverage } from "../lib/church";

// Render with the organization ID as key so a switch clears the one-time code.
export function ChurchCoverage({churchId}:{churchId:string}) {
  const [coverage,setCoverage] = useState<Coverage|null>(null);
  const [kids,setKids] = useState("1");
  const [busy,setBusy] = useState(true);
  const [error,setError] = useState("");
  const [release,setRelease] = useState("");
  const [retry,setRetry] = useState(0);
  const saving = useRef(false);

  useEffect(() => {
    let current=true;
    setBusy(true);
    setError("");
    churchCoverage(supabase,churchId).then(data=>{
      if (current) setCoverage(data);
    }).catch(()=>{
      if (current) setError("Church coverage isn’t available right now.");
    }).finally(()=>{if (current) setBusy(false);});
    return ()=>{current=false;};
  },[churchId,retry]);

  async function save(change:{kids:number}|{release:string}) {
    if (saving.current || busy) return;
    saving.current=true;
    setBusy(true);
    setRelease("");
    try {
      setCoverage(await churchCoverage(supabase,churchId,change));
      setKids("1");
    } catch {
      // A lost response may have reserved seats. Never repeat the request automatically.
      setCoverage(null);
      setError("We couldn’t confirm that change. Refresh coverage and check reservations before trying again.");
    } finally {
      saving.current=false;
      setBusy(false);
    }
  }

  const available = coverage ? coverage.capacity - coverage.reservations.reduce((sum,r)=>sum+r.seats,0) : 0;
  return (
    <section className="settings-card" aria-busy={busy}>
      <h3>Church coverage</h3>
      {error && <p role="alert">{error}</p>}
      {coverage && <>
        <p>Families can enter the tag <strong>{coverage.tag}</strong> in Family Hub under Membership. They keep control of their accounts.</p>
        <p role="status">{coverage.paidUntil
          ? <>{available} of {coverage.capacity} seats available until {new Date(coverage.paidUntil).toLocaleDateString()}.</>
          : "No paid seats available."}</p>
        {coverage.code && <div className="leader-invite-link" role="status">
          <strong>One-time coverage code</strong>
          <code>{coverage.code}</code>
          <p>Share this code privately with one family. It appears only once. Keep the reservation number for changes.</p>
          <code>{coverage.reference}</code>
        </div>}
        {available>0 && <form className="admin-form" onSubmit={event=>{event.preventDefault();void save({kids:Number(kids)});}}>
          <label>Kids in one family
            <input type="number" min="1" max={available} step="1" required disabled={busy} value={kids} onChange={e=>setKids(e.target.value)}/>
          </label>
          <button className="secondary-button" disabled={busy}>Reserve seats and create code</button>
        </form>}
        {coverage.reservations.length>0 && <div className="settings-stack">
          <h4>Reservations</h4>
          {coverage.reservations.map(r=><article className="membership-plan-card" key={r.id}>
            <div>
              <strong>{r.seats} {r.seats===1?"seat":"seats"} · {r.claimed?"In use":"Reserved"}</strong>
              <p className="settings-note">{r.id}</p>
            </div>
            {release===r.id ? <div>
              <p>{r.claimed?"This family will lose church coverage immediately.":"The coverage code will stop working."}</p>
              <button type="button" className="secondary-button" disabled={busy} onClick={()=>void save({release:r.id})}>Confirm release</button>
              <button type="button" className="text-button" disabled={busy} onClick={()=>setRelease("")}>Cancel</button>
            </div> : <button type="button" className="text-button" disabled={busy} onClick={()=>setRelease(r.id)}>Release seats</button>}
          </article>)}
        </div>}
      </>}
      <button type="button" className="text-button" disabled={busy} onClick={()=>{setRelease("");setRetry(v=>v+1);}}>Refresh coverage</button>
    </section>
  );
}

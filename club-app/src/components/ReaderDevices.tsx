import { useState } from "react";
import { manageReaderDevices, type ReaderDevice } from "../lib/digitalBooks";
import { supabase } from "../lib/supabase";

export function ReaderDevices({ childId }: { childId: string }) {
  const [devices, setDevices] = useState<ReaderDevice[] | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function update(action: "list" | "register" | "remove", id?: string) {
    if (busy) return;
    setBusy(true);
    setConfirm(null);
    setFailed(false);
    try {
      setDevices(await manageReaderDevices(supabase, childId, action, id));
    } catch {
      setDevices(null);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const registered = devices?.some(row => row.current);
  return <div className="reader-devices" aria-busy={busy}>
    <button type="button" className="secondary-button" disabled={busy} aria-expanded={devices !== null}
      onClick={() => {
        if (devices) { setDevices(null); setConfirm(null); }
        else void update("list");
      }}>{devices ? "Hide reader devices" : "Reader devices"}</button>
    {busy && <p role="status">Checking devices...</p>}
    {failed && <p role="alert">We could not confirm your devices. Unlock Family Hub again and check your list.</p>}
    {devices && <>
      <p role="status">{devices.length} of 3 devices registered for this account. Each browser profile counts as one device. Signing out keeps its place.</p>
      {!registered && (devices.length < 3 ?
        <button type="button" className="primary-button compact" disabled={busy} onClick={() => void update("register")}>Register this browser</button> :
        <p>Open Reader devices on a registered browser and remove one before adding this browser.</p>)}
      <ul>{devices.map(row => <li key={row.id}>
        <strong>Device {row.slot}{row.current ? " (this browser)" : ""}</strong>
        <span>Added <time dateTime={row.registeredAt}>{new Date(row.registeredAt).toLocaleString()}</time></span>
        {registered && (confirm === row.id ? <>
          <p>Device {row.slot} will lose reader access. Your books and saved places will stay in your account.</p>
          <button className="secondary-button" type="button" disabled={busy} onClick={() => void update("remove", row.id)}>Confirm removal of device {row.slot}</button>
          <button className="text-button" type="button" disabled={busy} onClick={() => setConfirm(null)}>Cancel</button>
        </> : <button type="button" className="secondary-button" disabled={busy} onClick={() => setConfirm(row.id)}>Remove device {row.slot}</button>)}
      </li>)}</ul>
    </>}
  </div>;
}

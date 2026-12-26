import { useState } from "react";
import { API_URL } from "./config.js";
import "./Extras.css";

export default function ForgotCode() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(event) {
    event.preventDefault();
    setBusy(true);
    setNote("");
    try {
      const res = await fetch(`${API_URL}/api/sp/recover`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setNote(data.message || data.error || "Please try again.");
    } catch {
      setNote("Could not reach PadhakuGang. Please try again.");
    }
    setBusy(false);
  }

  if (!open) {
    return <button type="button" onClick={() => setOpen(true)}>Forgot your code?</button>;
  }
  return (
    <form onSubmit={send} className="pg-form">
      <label>Gmail address you used
        <input type="email" value={email} maxLength={80} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <button type="submit" disabled={busy}>Email my code</button>
      <small>Used Telegram instead? Look in your WhatsApp or on the “Check your code” page of the phone you used.</small>
      {note && <p role="status">{note}</p>}
    </form>
  );
}

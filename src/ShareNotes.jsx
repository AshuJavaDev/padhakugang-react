import { useState } from "react";
import "./Extras.css";

// "Share my notes": a title, a subject, the file and one promise.
export default function ShareNotes({ onShare }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [allowed, setAllowed] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!open) return <button type="button" className="pg-tool-link" onClick={() => setOpen(true)}>📝 Share my notes</button>;

  async function send(event) {
    event.preventDefault();
    setBusy(true);
    const done = await onShare(file, { title: title.trim(), subject: subject.trim() });
    setBusy(false);
    if (done) { setOpen(false); setTitle(""); setSubject(""); setFile(null); setAllowed(false); }
  }

  return (
    <form className="pg-form" onSubmit={send}>
      <label>Title<input maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Example: Polity: Fundamental Rights" required /></label>
      <label>Subject (optional)<input maxLength={40} value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
      <label>PDF or photo<input type="file" accept="image/png,image/jpeg,application/pdf" onChange={(e) => setFile(e.target.files[0] || null)} required /></label>
      <label className="pg-check">
        <input type="checkbox" checked={allowed} onChange={(e) => setAllowed(e.target.checked)} />
        <span>These are my own notes, or I am allowed to share them. No coaching material or books.</span>
      </label>
      <button type="submit" disabled={busy || !file || !allowed || !title.trim()}>{busy ? "Sharing..." : "Share with this room"}</button>
      <button type="button" onClick={() => setOpen(false)}>Cancel</button>
    </form>
  );
}

import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { GROUPS } from "./tributeGroups.js";
import "./Extras.css";

const EMPTY = { name: "", note: "", photoUrl: "", story: "", category: "STUDENT", commentsOpen: false };

// Super admin only: add or edit a person, switch their messages on or off, delete messages.
export default function TributeAdmin({ onExpired }) {
  const [people, setPeople] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  function load() {
    return Promise.all([adminFetch("/admin/tribute/companions"), adminFetch("/admin/tribute/messages")]).then(([a, b]) => {
      if (a.expired || b.expired) return onExpired?.();
      if (a.ok && Array.isArray(a.data)) setPeople(a.data);
      if (b.ok && Array.isArray(b.data)) setMessages(b.data);
    });
  }
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function send(path, options, done) {
    setBusy(true);
    const res = await adminFetch(path, options);
    setBusy(false);
    if (res.expired) { onExpired?.(); return false; }
    setNote(res.ok ? done : typeof res.data === "string" && res.data ? res.data : "Could not save. Try again.");
    if (res.ok) await load();
    return res.ok;
  }

  async function savePerson(event) {
    event.preventDefault();
    const ok = await send(form.id ? `/admin/tribute/companions/${form.id}` : "/admin/tribute/companions", {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }, "Saved.");
    if (ok) setForm(EMPTY);
  }

  return (
    <div className="pg-form">
      <form onSubmit={savePerson}>
        <label>Name<input value={form.name} maxLength={100} onChange={set("name")} required /></label>
        <label>Group
          <select value={form.category} onChange={set("category")}>
            {Object.entries(GROUPS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <label>Short note (on the card)<input value={form.note || ""} maxLength={200} onChange={set("note")} /></label>
        <label>Photo address<input value={form.photoUrl || ""} maxLength={255} onChange={set("photoUrl")} /></label>
        <label>Their story (own page)<textarea rows={6} maxLength={5000} value={form.story || ""} onChange={set("story")} /></label>
        <label className="pg-check">
          <input type="checkbox" checked={form.commentsOpen} onChange={set("commentsOpen")} />
          Allow messages (only if the family is comfortable)
        </label>
        <button type="submit" disabled={busy || !form.name.trim()}>{form.id ? "Save changes" : "Add person"}</button>
        {form.id && <button type="button" onClick={() => setForm(EMPTY)}>Cancel</button>}
      </form>
      {note && <p role="status">{note}</p>}

      <h3>People</h3>
      <ul className="pg-list">
        {people.map((p) => (
          <li key={p.id}>
            <span>{p.name}<small>{GROUPS[p.category]} · messages {p.commentsOpen ? "on" : "off"}</small></span>
            <button type="button" onClick={() => setForm({ ...EMPTY, ...p })}>Edit</button>
            <button type="button" disabled={busy} onClick={async () => {
              if (!window.confirm(`Remove ${p.name} and all messages for them? This cannot be undone.`)) return;
              const ok = await send(`/admin/tribute/companions/${p.id}`, { method: "DELETE" }, "Removed.");
              if (ok && form.id === p.id) setForm(EMPTY);
            }}>Remove</button>
          </li>
        ))}
      </ul>

      <h3>Recent messages (reported first)</h3>
      <ul className="pg-list">
        {messages.map((m) => (
          <li key={m.id}>
            <span>
              {m.reports > 0 && <strong>🚩 {m.reports} · </strong>}{m.message}
              <small>{m.authorName}{m.companionId ? ` · for ${people.find((p) => p.id === m.companionId)?.name || "…"}` : " · main wall"}</small>
            </span>
            <button type="button" disabled={busy} onClick={() => {
              if (window.confirm("Delete this message?")) send(`/admin/tribute/messages/${m.id}`, { method: "DELETE" }, "Message deleted.");
            }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { roomLabel } from "./rooms.js";
import "./Extras.css";

// Dashboard: post or remove announcements for the chosen room (super admin: also for everyone).
export default function AnnounceTab({ room, isSuper, onExpired }) {
  const [everyone, setEveryone] = useState(false);
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function load() {
    return adminFetch(`/api/rooms/${room}/announcements`).then((res) => {
      if (res.expired) return onExpired?.();
      if (res.ok && Array.isArray(res.data)) setItems(res.data);
    });
  }
  useEffect(() => { load(); }, [room]); // eslint-disable-line react-hooks/exhaustive-deps

  async function send(path, options) {
    setBusy(true);
    const res = await adminFetch(path, options);
    setBusy(false);
    if (res.expired) { onExpired?.(); return false; }
    setMessage(typeof res.data === "string" ? res.data : res.ok ? "Done." : "Could not save. Try again.");
    if (res.ok) await load();
    return res.ok;
  }

  async function post(event) {
    event.preventDefault();
    const ok = await send("/admin/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: everyone ? "all" : room, text, link }),
    });
    if (ok) { setText(""); setLink(""); }
  }

  return (
    <div className="pg-form">
      <form onSubmit={post}>
        <label>
          Announcement
          <textarea rows={3} maxLength={300} value={text} onChange={(e) => setText(e.target.value)}
            placeholder="Example: Test is live, ends by 8 PM" required />
        </label>
        <label>
          Link (optional, starts with https://)
          <input type="url" value={link} onChange={(e) => setLink(e.target.value)} />
        </label>
        {isSuper && (
          <label className="pg-check">
            <input type="checkbox" checked={everyone} onChange={(e) => setEveryone(e.target.checked)} />
            Show in every room and on the home page
          </label>
        )}
        <button type="submit" disabled={busy || !text.trim()}>
          Post {everyone ? "for everyone" : `in ${roomLabel(room)}`}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
      <ul className="pg-list">
        {items.map((a) => (
          <li key={a.id}>
            <span>{a.text}<small>{a.roomId === "all" ? "Everyone" : roomLabel(a.roomId)} · {a.postedByName}</small></span>
            {(isSuper || a.roomId !== "all") && (
              <button type="button" disabled={busy} onClick={() => send(`/admin/announcements/${a.id}`, { method: "DELETE" })}>
                Remove
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

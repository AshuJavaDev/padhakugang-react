import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { roomLabel } from "./rooms.js";
import "./Extras.css";

// a cell starting with = + - @ would run as a formula in Excel / Sheets
const cell = (value) => {
  let s = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

// Super admin only: the WhatsApp numbers adult students chose to give.
export default function ContactsTab({ onExpired }) {
  const [items, setItems] = useState([]);
  const [note, setNote] = useState("");

  function load() {
    return adminFetch("/admin/contacts").then((res) => {
      if (res.expired) return onExpired?.();
      if (res.ok && Array.isArray(res.data)) setItems(res.data);
      else setNote("Could not load the list.");
    });
  }
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function remove(c) {
    if (!window.confirm(`Delete ${c.name}'s number?`)) return;
    const res = await adminFetch(`/admin/contacts/${c.id}`, { method: "DELETE" });
    if (res.expired) return onExpired?.();
    setNote(res.ok ? "Deleted." : "Could not delete. Try again.");
    if (res.ok) await load();
  }

  function download() {
    const head = ["Name", "Number", "Room", "Stage", "City", "Agreed on", "Last seen"];
    const rows = items.map((c) => [c.name, c.phone, roomLabel(c.roomId), c.stage, c.city, c.consentAt, c.lastSeenAt]);
    const csv = [head, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "padhakugang-contacts.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="pg-form">
      <p>{items.length} student{items.length === 1 ? "" : "s"}. Numbers are not verified. Stored only. Students have not agreed to messages, so ask them before sending any.</p>
      <button type="button" onClick={download} disabled={!items.length}>Download as CSV</button>
      {note && <p role="status">{note}</p>}
      <ul className="pg-list">
        {items.map((c) => (
          <li key={c.id}>
            <span>{c.name} · {c.phone}<small>{roomLabel(c.roomId)}{c.city ? ` · ${c.city}` : ""}</small></span>
            <button type="button" onClick={() => remove(c)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

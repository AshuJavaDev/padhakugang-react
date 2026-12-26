import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { roomLabel } from "./rooms.js";

const WORDS = {
  MUTE: "muted", UNMUTE: "unmuted", KICK: "removed", DISMISS_REPORTS: "dismissed reports on",
  PIN_FILE: "pinned", UNPIN_FILE: "unpinned", DELETE_FILE: "deleted",
  CREATE_MENTOR: "created mentor", ENABLE_MENTOR: "enabled mentor", DISABLE_MENTOR: "disabled mentor",
  CHANGE_POWERS: "changed powers of",
  DELETE_CONTACT: "deleted the number of",
  ANNOUNCE: "announced", REMOVE_ANNOUNCEMENT: "removed the announcement",
  ADD_TRIBUTE: "added to Tribute", EDIT_TRIBUTE: "edited in Tribute", DELETE_TRIBUTE: "removed from Tribute", DELETE_TRIBUTE_MESSAGE: "deleted a tribute message from",
};

// Super admin only: the latest moderation actions, newest first.
export default function MentorActivity({ onExpired }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    adminFetch("/admin/actions").then((res) => {
      if (!live) return;
      if (res.expired) onExpired?.();
      else if (res.ok && Array.isArray(res.data)) setRows(res.data);
      else setError("Could not load the activity list.");
    });
    return () => { live = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (error) return <p role="alert" style={{ color: "#b3261e" }}>{error}</p>;
  if (!rows) return <p style={{ color: "#51607d" }}>Loading activity…</p>;
  if (!rows.length) return <p style={{ color: "#51607d" }}>No moderation actions yet.</p>;

  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, textAlign: "left" }}>
      {rows.map((r) => (
        <li key={r.id} style={{ borderBottom: "1px solid #eee", padding: "8px 2px", overflowWrap: "anywhere" }}>
          <strong>{r.username}</strong> {WORDS[r.action] || r.action} <strong>{r.target}</strong>
          <div style={{ fontSize: 12, color: "#5a657c" }}>
            {r.roomId ? `${roomLabel(r.roomId)} · ` : ""}{new Date(r.createdAt).toLocaleString()}
          </div>
        </li>
      ))}
    </ul>
  );
}

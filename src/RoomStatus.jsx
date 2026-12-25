import { useEffect, useRef, useState } from "react";
import "./RoomStatus.css";

// "One. Two. Three." → one line each, so the warning is easy to read
function toLines(text) {
  return (text.match(/[^.!?]+[.!?]*/g) || [text]).map((line) => line.trim()).filter(Boolean);
}

// Red in-page box for mute / kick (replaces the browser alert). The wording comes from the server.
export function RoomNotice({ notice, onClose }) {
  const okRef = useRef(null);
  useEffect(() => { okRef.current?.focus(); }, []);

  return (
    <div className="pg-notice-layer">
      <section
        className="pg-notice-box"
        role="alertdialog"
        aria-labelledby="pg-notice-title"
        aria-describedby="pg-notice-text"
        onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}
      >
        <h2 id="pg-notice-title">
          <span aria-hidden="true">⚠️ </span>
          {notice.type === "KICK" ? "You were removed from the room" : "You are muted"}
        </h2>
        <div id="pg-notice-text">
          {toLines(notice.text).map((line) => <p key={line}>{line}</p>)}
        </div>
        <button ref={okRef} type="button" className="pg-notice-ok" onClick={onClose}>OK</button>
      </section>
    </div>
  );
}

// Shows only when something changes: connecting, dropped, or just back.
export function ConnectionBar({ connected }) {
  const [phase, setPhase] = useState("first");   // first → online → dropped → back → online

  // adjust during render when `connected` flips (React's recommended pattern, no extra effect)
  const [lastConnected, setLastConnected] = useState(connected);
  if (connected !== lastConnected) {
    setLastConnected(connected);
    if (connected) setPhase(phase === "first" ? "online" : "back");
    else setPhase("dropped");
  }

  useEffect(() => {
    if (phase !== "back") return;
    const timer = setTimeout(() => setPhase("online"), 3000);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === "online") return null;
  return (
    <div className={`pg-connection pg-connection--${phase === "back" ? "ok" : "wait"}`} role="status">
      {phase === "first" && "Connecting to the room…"}
      {phase === "dropped" && "Connection lost. Reconnecting… You can send again once you are back online."}
      {phase === "back" && "✓ Back online"}
    </div>
  );
}

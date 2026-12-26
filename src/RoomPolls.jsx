import { useCallback, useEffect, useState } from "react";
import { API_URL } from "./config.js";
import "./Extras.css";

// Polls from the mentor. Results and the right answer appear only after "Reveal".
export default function RoomPolls({ room, pass, device, version }) {
  const [polls, setPolls] = useState([]);
  const [note, setNote] = useState("");

  const load = useCallback(() => {
    if (!pass) return Promise.resolve([]);
    return fetch(`${API_URL}/api/rooms/${room}/polls?device=${encodeURIComponent(device)}`, { headers: { "X-Room-Pass": pass } })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []);
  }, [room, pass, device]);

  useEffect(() => {
    let live = true;
    load().then((list) => { if (live) setPolls(list); });
    return () => { live = false; };
  }, [load, version]);

  async function vote(id, choice) {
    try {
      const res = await fetch(`${API_URL}/api/rooms/${room}/polls/${id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Room-Pass": pass },
        body: JSON.stringify({ device, choice }),
      });
      setNote(res.ok ? "" : (await res.text()) || "Could not vote. Try again.");
    } catch {
      setNote("Could not reach PadhakuGang. Try again.");
    }
    setPolls(await load());
  }

  if (!polls.length) return null;
  const [latest, ...older] = polls;
  const card = (p) => <PollCard key={p.id} poll={p} onVote={(choice) => vote(p.id, choice)} />;

  return (
    <section className="pg-polls" aria-label="Polls">
      {card(latest)}
      {note && <p role="alert">{note}</p>}
      {older.length > 0 && (
        <details>
          <summary>Earlier polls ({older.length})</summary>
          {older.map(card)}
        </details>
      )}
    </section>
  );
}

export function PollCard({ poll, onVote, children }) {
  const open = onVote && !poll.revealed && poll.mine === null;
  return (
    <article className="pg-poll">
      <p><strong>📊 {poll.question}</strong><small>by {poll.by} · {poll.total} voted</small></p>
      {poll.options.map((text, i) => {
        const percent = poll.counts ? Math.round((100 * poll.counts[i]) / Math.max(1, poll.total)) : null;
        const right = poll.correct === i;
        return (
          <button key={i} type="button" disabled={!open} onClick={() => onVote(i)}
            className={`pg-option${right ? " right" : ""}${poll.mine === i ? " mine" : ""}`}>
            <span>{right ? "✅ " : ""}{text}{poll.mine === i ? " (your vote)" : ""}</span>
            {percent !== null && <span>{percent}%</span>}
          </button>
        );
      })}
      {onVote && !poll.revealed && poll.mine !== null && <p>Vote saved. Results appear when the mentor reveals them.</p>}
      {onVote && poll.revealed && poll.mine !== null && poll.mine === poll.correct && <p>✅ Sahi!</p>}
      {children}
    </article>
  );
}

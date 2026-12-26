import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { roomLabel } from "./rooms.js";
import { PollCard } from "./RoomPolls.jsx";
import "./Extras.css";

const EMPTY = ["", "", "", ""];

// Dashboard: ask the room a question, watch the votes, then reveal.
export default function PollAdmin({ room, onExpired }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(EMPTY);
  const [correct, setCorrect] = useState("");
  const [polls, setPolls] = useState([]);
  const [message, setMessage] = useState("");

  function load() {
    return adminFetch(`/admin/rooms/${room}/polls`).then((res) => {
      if (res.expired) return onExpired?.();
      if (res.ok) setPolls(typeof res.data === "string" ? JSON.parse(res.data) : res.data);
    });
  }
  useEffect(() => { load(); }, [room]); // eslint-disable-line react-hooks/exhaustive-deps

  async function send(path, options_) {
    const res = await adminFetch(path, options_);
    if (res.expired) { onExpired?.(); return false; }
    setMessage(typeof res.data === "string" ? res.data : res.ok ? "Done." : "Could not save. Try again.");
    await load();
    return res.ok;
  }

  async function post(event) {
    event.preventDefault();
    const ok = await send("/admin/polls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: room, question, options, correct: correct === "" ? null : Number(correct) }),
    });
    if (ok) { setQuestion(""); setOptions(EMPTY); setCorrect(""); }
  }

  return (
    <div className="pg-form">
      <h2>Polls in {roomLabel(room)}</h2>
      <form onSubmit={post}>
        <label>Question<textarea rows={2} maxLength={300} value={question} onChange={(e) => setQuestion(e.target.value)} required /></label>
        {options.map((value, i) => (
          <label key={i}>Option {i + 1}{i > 1 ? " (optional)" : ""}
            <input maxLength={120} value={value} required={i < 2}
              onChange={(e) => setOptions(options.map((o, j) => (j === i ? e.target.value : o)))} />
          </label>
        ))}
        <label>Correct answer
          <select value={correct} onChange={(e) => setCorrect(e.target.value)}>
            <option value="">No right answer (opinion poll)</option>
            {options.map((_, i) => <option key={i} value={i}>Option {i + 1}</option>)}
          </select>
        </label>
        <button type="submit">Ask the room</button>
      </form>
      {message && <p role="status">{message}</p>}
      <button type="button" onClick={load}>Refresh votes</button>
      {polls.map((p) => (
        <PollCard key={p.id} poll={p}>
          {!p.revealed && <button type="button" onClick={() => send(`/admin/polls/${p.id}/reveal`, { method: "POST" })}>Reveal answer</button>}
          <button type="button" onClick={() => window.confirm("Remove this poll?") && send(`/admin/polls/${p.id}`, { method: "DELETE" })}>Remove</button>
        </PollCard>
      ))}
    </div>
  );
}

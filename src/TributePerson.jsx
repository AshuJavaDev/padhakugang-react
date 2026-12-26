import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "./config";
import { GROUPS } from "./tributeGroups.js";
import "./TributeSection.css";

const BASE = `${API_URL}/api/tribute`;

// One person's own page, with a link that can be shared.
export default function TributePerson() {
  const { id } = useParams();
  const [person, setPerson] = useState(null);
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState("loading");
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [reported, setReported] = useState([]);

  useEffect(() => {
    let live = true;
    fetch(`${BASE}/companions/${encodeURIComponent(id)}`)
      .then((r) => { if (!r.ok) throw new Error(r.status === 404 ? "missing" : "error"); return r.json(); })
      .then((data) => { if (live) { setPerson(data.companion); setMessages(data.messages); setState("ready"); } })
      .catch((e) => { if (live) setState(e.message === "missing" ? "missing" : "error"); });
    return () => { live = false; };
  }, [id]);

  async function post(event) {
    event.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    setNote("");
    try {
      const r = await fetch(`${BASE}/companions/${person.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorName: name, message: text }),
      });
      if (!r.ok) throw new Error(await r.text());
      const saved = await r.json();
      setMessages((list) => [saved, ...list]);
      setText("");
    } catch (e) {
      setNote(e.message || "Your message could not be posted. Please try again.");
    }
    setBusy(false);
  }

  async function report(messageId) {
    const r = await fetch(`${BASE}/messages/${messageId}/report`, { method: "POST" }).catch(() => null);
    if (r?.ok) setReported((list) => [...list, messageId]);
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `Remembering ${person.name}`, url });
      else { await navigator.clipboard.writeText(url); setNote("Link copied."); }
    } catch { /* the visitor closed the share sheet */ }
  }

  if (state !== "ready") {
    return (
      <main className="pg-tribute">
        <p role="status">{state === "loading" ? "Loading…" : state === "missing" ? "This page was not found." : "Could not load this page right now."}</p>
        <Link to="/tribute">← Back to Tribute</Link>
      </main>
    );
  }

  return (
    <main className="pg-tribute">
      <p><Link to="/tribute">← Back to Tribute</Link></p>
      <article className="pg-tribute-card pg-tribute-person">
        {person.photoUrl && <img src={person.photoUrl} alt={person.name} />}
        <span className="pg-tribute-badge">{GROUPS[person.category]}</span>
        <h1>{person.name}</h1>
        {person.note && <p>{person.note}</p>}
        {person.story && <p className="pg-tribute-story">{person.story}</p>}
        <button type="button" className="pg-tribute-primary" onClick={share}>Share this page</button>
      </article>

      <section className="pg-tribute-section" aria-labelledby="person-messages">
        <h2 id="person-messages">Messages for {person.name}</h2>
        {person.commentsOpen ? (
          <form className="pg-tribute-form pg-tribute-card" onSubmit={post}>
            <div className="pg-tribute-field">
              <label htmlFor="tp-name">Your name <span>(optional)</span></label>
              <input id="tp-name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="pg-tribute-field">
              <label htmlFor="tp-message">Message ({text.length}/300)</label>
              <textarea id="tp-message" rows={4} maxLength={300} value={text} onChange={(e) => setText(e.target.value)} />
            </div>
            <button type="submit" className="pg-tribute-primary" disabled={!text.trim() || busy}>
              {busy ? "Posting…" : "Post message"}
            </button>
          </form>
        ) : (
          <p className="pg-tribute-closed">New messages are closed for this page.</p>
        )}
        {note && <p role="status">{note}</p>}
        <div className="pg-tribute-messages">
          {messages.map((m) => (
            <article key={m.id} className="pg-tribute-message-card">
              <div className="pg-tribute-message-meta">
                <strong>{m.authorName}</strong>
                {m.postedAt && <time>{new Date(m.postedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</time>}
              </div>
              <p>{m.message}</p>
              <button type="button" className="pg-tribute-report" disabled={reported.includes(m.id)} onClick={() => report(m.id)}>
                {reported.includes(m.id) ? "Reported" : "🚩 Report"}
              </button>
            </article>
          ))}
        </div>
        <p className="pg-tribute-closed">Feeling low? Tele-MANAS is free, day and night: <a href="tel:14416">14416</a>.</p>
      </section>
    </main>
  );
}

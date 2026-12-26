import { useEffect, useState } from "react";
import { API_URL } from "./config.js";
import WhatsAppSave from "./WhatsAppSave.jsx";
import "./Extras.css";

const TYPES = { NEED_ROOM: "Needs a room", ROOM_FREE: "Room available", NEED_ROOMMATE: "Needs a roommate" };
const FOR = { ANY: "Anyone", FEMALE: "Women", MALE: "Men" };
const EMPTY = { type: "NEED_ROOM", forWhom: "ANY", city: "", area: "", budget: "", name: "", details: "", adult: false };

async function send(path, body) {
  try {
    const res = await fetch(API_URL + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
    });
    const text = await res.text();
    let data = text;
    try { data = JSON.parse(text); } catch { /* plain words */ }
    return { ok: res.ok, data };
  } catch {
    return { ok: false, data: "Could not reach PadhakuGang. Please try again." };
  }
}

const words = (data) => (typeof data === "string" && data ? data : "That did not work. Please try again.");

function loadPosts() {
  return fetch(`${API_URL}/api/board`).then((res) => (res.ok ? res.json() : [])).catch(() => []);
}

function Replies({ postId, onReply }) {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", text: "", adult: false });
  const [note, setNote] = useState("");
  const read = () => fetch(`${API_URL}/api/board/${postId}/comments`).then((r) => (r.ok ? r.json() : [])).then(setList).catch(() => {});

  useEffect(() => { read(); }, [postId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function reply(event) {
    event.preventDefault();
    const res = await send(`/api/board/${postId}/comments`, form);
    if (!res.ok) return setNote(words(res.data));
    setNote("");
    setForm({ ...form, text: "" });
    read();
    onReply();
  }

  return (
    <div>
      <ul className="pg-list">
        {list.map((c) => (<li key={c.id}><span><strong>{c.name}:</strong> {c.text}</span></li>))}
      </ul>
      <form className="pg-form" onSubmit={reply}>
        <label>Your name<input maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
        <label>Reply (everyone can read it)<input maxLength={300} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} required /></label>
        <label className="pg-check"><input type="checkbox" checked={form.adult} onChange={(e) => setForm({ ...form, adult: e.target.checked })} /><span>I am 18 or older.</span></label>
        <button type="submit" disabled={!form.adult}>Reply</button>
        {note && <p role="alert">{note}</p>}
      </form>
    </div>
  );
}

export default function RoomBoard() {
  const [posts, setPosts] = useState([]);
  const [city, setCity] = useState("");
  const [open, setOpen] = useState(null);
  const [writing, setWriting] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [code, setCode] = useState("");
  const [removeCode, setRemoveCode] = useState("");
  const [note, setNote] = useState("");

  const refresh = () => loadPosts().then(setPosts);
  useEffect(() => { loadPosts().then(setPosts); }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function post(event) {
    event.preventDefault();
    const res = await send("/api/board", form);
    if (!res.ok) return setNote(words(res.data));
    setNote("");
    setCode(res.data.code);
    setWriting(false);
    setForm(EMPTY);
    refresh();
  }

  async function remove(event) {
    event.preventDefault();
    const res = await send("/api/board/close", { code: removeCode });
    setNote(words(res.data));
    if (res.ok) { setRemoveCode(""); setCode(""); refresh(); }
  }

  async function report(id) {
    const res = await send(`/api/board/${id}/report`);
    setNote(words(res.data));
  }

  const shown = posts.filter((p) => !city.trim() || p.city.toLowerCase().includes(city.trim().toLowerCase()));

  return (
    <main className="pg-board">
      <h1>Room board</h1>
      <p>Looking for a room or a roommate near your coaching or college? Post here. For people 18 or older.</p>
      <p className="pg-warn">Never pay any money before you have seen the room and met the owner. Do not post phone numbers.</p>

      {code && (
        <div className="pg-form" role="status">
          <p>Your post is live. Keep this code to remove it later: <strong>{code}</strong></p>
          <WhatsAppSave code={code} what="Room board" path="/board" />
        </div>
      )}

      {writing ? (
        <form className="pg-form" onSubmit={post}>
          <label>What is it?<select value={form.type} onChange={set("type")}>{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label>For<select value={form.forWhom} onChange={set("forWhom")}>{Object.entries(FOR).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label>Your name<input maxLength={40} value={form.name} onChange={set("name")} required /></label>
          <label>City<input maxLength={60} value={form.city} onChange={set("city")} required /></label>
          <label>Area (not the full address)<input maxLength={80} value={form.area} onChange={set("area")} /></label>
          <label>Rent in ₹ per month (optional)<input inputMode="numeric" maxLength={6} value={form.budget} onChange={set("budget")} /></label>
          <label>Details<textarea maxLength={500} rows={4} value={form.details} onChange={set("details")} required /></label>
          <label className="pg-check"><input type="checkbox" checked={form.adult} onChange={(e) => setForm({ ...form, adult: e.target.checked })} /><span>I am 18 or older. Everyone can read my post.</span></label>
          <button type="submit" disabled={!form.adult}>Post</button>
          <button type="button" onClick={() => setWriting(false)}>Cancel</button>
        </form>
      ) : (
        <button type="button" onClick={() => setWriting(true)}>+ Write a post</button>
      )}
      {note && <p role="alert">{note}</p>}

      <div className="pg-form"><label>Search by city<input value={city} onChange={(e) => setCity(e.target.value)} /></label></div>
      {shown.length === 0 && <p>No posts yet{city.trim() ? " for this city" : ""}.</p>}
      {shown.map((p) => (
        <article key={p.id} className="pg-post">
          <h3>{TYPES[p.type]} · {p.city}{p.area ? `, ${p.area}` : ""}</h3>
          <small>{p.name} · for {FOR[p.forWhom]}{p.budget ? ` · ₹${p.budget.toLocaleString("en-IN")} a month` : ""} · {new Date(p.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</small>
          <p>{p.details}</p>
          <button type="button" onClick={() => setOpen(open === p.id ? null : p.id)}>💬 Replies ({p.comments})</button>
          <button type="button" onClick={() => report(p.id)}>🚩 Report</button>
          {open === p.id && <Replies postId={p.id} onReply={refresh} />}
        </article>
      ))}

      <form className="pg-form" onSubmit={remove}>
        <label>Remove my post: enter its code<input value={removeCode} placeholder="RB-XXXXXX" onChange={(e) => setRemoveCode(e.target.value)} /></label>
        <button type="submit" disabled={!removeCode.trim()}>Remove</button>
      </form>
    </main>
  );
}

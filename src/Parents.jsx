import React, { useState } from "react";
import { API_URL } from "./config.js";
import "./Extras.css";

// For a parent or guardian: they type their own number and agree themselves.
export default function Parents() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [consent, setConsent] = useState(false);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setNote("");
    try {
      const res = await fetch(`${API_URL}/api/parents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, name, city, consent }),
      });
      const text = await res.text();
      if (res.ok) setDone(true);
      else setNote(text || "Could not save. Please try again.");
    } catch {
      setNote("Could not reach PadhakuGang. Please try again.");
    }
    setBusy(false);
  }

  return (
    <main className="pg-parents pg-form">
      <h1>For parents · अभिभावकों के लिए</h1>
      <p>PadhakuGang is a free study room for students. If you are a parent or guardian, you may leave your own WhatsApp number with us. It is optional.</p>
      <p>PadhakuGang एक मुफ़्त स्टडी रूम है। अगर आप अभिभावक हैं, तो चाहें तो अपना WhatsApp नंबर दे सकते हैं।</p>
      {done ? (
        <p role="status"><strong>Saved. Thank you.</strong></p>
      ) : (
        <form onSubmit={save}>
          <label>Your WhatsApp number<input type="tel" inputMode="tel" maxLength={16} value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
          <label>Your name (optional)<input maxLength={40} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>City (optional)<input maxLength={100} value={city} onChange={(e) => setCity(e.target.value)} /></label>
          <label className="pg-check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>I am a parent or guardian, 18 or older. PadhakuGang may store my number.</span>
          </label>
          <button type="submit" disabled={busy || !consent || !phone.trim()}>Save</button>
          {note && <p role="alert">{note}</p>}
        </form>
      )}
      <p>{React.createElement("a", { href: "/privacy", target: "_blank", rel: "noreferrer" }, "Privacy Policy")}</p>
    </main>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ROOMS } from "./rooms";
import { API_URL } from "./config";
import "./Home.css";
import Announcements from "./Announcements.jsx";
import { PAGE_PACER_URL, MENTOR_FORM_URL } from "./config.js";

const WORLDS = [
  { id: "SCHOOL", title: "School", icon: "📚" },
  { id: "SENIOR", title: "Class 11–12 & NEET/JEE", icon: "🎯" },
  { id: "COMPETITIVE", title: "Competitive exams", icon: "🏛️" },
];

const FEATURES = [
  { icon: "💬", title: "Live study rooms", description: "Meet students preparing for your exam." },
  { icon: "🙋", title: "Ask a Mentor", description: "Send a question and check your answer with your code." },
  { icon: "📁", title: "Notes & files", description: "Share notes, search files and find ⭐ important files." },
  { icon: "🔒", title: "Private messages", description: "Chat one-to-one with Privacy Mode." },
];

function Home() {
  const [liveCount, setLiveCount] = useState(null);
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/announcements`)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => setNews(Array.isArray(list) ? list : []))
      .catch(() => {});   // no backend → simply no announcements
  }, []);

  useEffect(() => {
    let active = true;
    let controller = null;

    async function loadParticipants() {
      if (controller) controller.abort();
      const currentController = new AbortController();
      controller = currentController;

      try {
        const res = await fetch(`${API_URL}/api/rooms/live-count`, { signal: currentController.signal });
        if (res.ok) {
          const { count } = await res.json();
          if (active) setLiveCount(Number(count) || 0);
          return;
        }
      } catch {
        // fall through to the old way (backend without live-count)
      }

      const responses = await Promise.allSettled(
        ROOMS.map(async (room) => {
          const response = await fetch(
            `${API_URL}/api/rooms/${room.id}/participants`,
            { signal: currentController.signal }
          );
          if (!response.ok) throw new Error("Could not load participants");
          const participants = await response.json();
          if (!Array.isArray(participants)) throw new Error("Invalid participant list");
          return participants.length;
        })
      );

      if (!active || currentController.signal.aborted) return;
      const count = responses.reduce(
        (total, result) => total + (result.status === "fulfilled" ? result.value : 0),
        0
      );
      setLiveCount(count);
    }

    loadParticipants();
    const intervalId = window.setInterval(loadParticipants, 60_000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      if (controller) controller.abort();
    };
  }, []);

  return (
    <main className="pg-home">
      <Announcements items={news} />
      <section className="pg-home-hero" aria-labelledby="pg-home-title">
        <span className="pg-home-eyebrow">100% Free · All exams</span>
        <h1 id="pg-home-title">PadhakuGang</h1>
        <p className="pg-home-tagline">Study. Connect. Grow.</p>
        <p className="pg-home-hero-copy">
          Study together live with students preparing for the same exam.
        </p>
        <p className="pg-home-hindi" lang="hi">पढ़ाई साथ में, सफ़र आसान।</p>
        <Link className="pg-home-primary" to="/studyroom">Join a Study Room <span aria-hidden="true">→</span></Link>
      </section>

      <section className="pg-home-live" aria-live="polite" aria-label="Live room participation">
        <span className="pg-home-live-icon" aria-hidden="true">🟢</span>
        <p>
          {liveCount > 0
            ? <><strong>{liveCount}</strong> students studying right now</>
            : "Rooms are open — be the first one in today!"}
        </p>
      </section>

      <section className="pg-home-section" aria-labelledby="pg-home-how">
        <div className="pg-home-section-heading">
          <h2 id="pg-home-how">How it works</h2>
          <p>Just come in and start studying. शुरू करें?</p>
        </div>
        <div className="pg-home-steps">
          <article className="pg-home-card pg-home-step">
            <span className="pg-home-step-number">1</span>
            <h3>Pick your exam room</h3>
            <p>Find the room for your class or exam.</p>
          </article>
          <article className="pg-home-card pg-home-step">
            <span className="pg-home-step-number">2</span>
            <h3>Say hi & study together</h3>
            <p>Chat with fellow students and share notes.</p>
          </article>
          <article className="pg-home-card pg-home-step">
            <span className="pg-home-step-number">3</span>
            <h3>Ask mentors</h3>
            <p>Ask a question, get a code like Q-XXXXXX, and check your answer later.</p>
            <Link className="pg-home-text-link" to="/check">🔑 Check your code</Link>
          </article>
        </div>
      </section>

      <section className="pg-home-section" aria-labelledby="pg-home-rooms">
        <div className="pg-home-section-heading">
          <h2 id="pg-home-rooms">Find your room</h2>
          <p>Your exam, your people.</p>
        </div>
        <div className="pg-home-worlds">
          {WORLDS.map((world) => (
            <article className="pg-home-card pg-home-world" key={world.id}>
              <h3><span aria-hidden="true">{world.icon}</span> {world.title}</h3>
              <ul>
                {ROOMS.filter((room) => room.world === world.id).map((room) => (
                  <li key={room.id}>{room.label}</li>
                ))}
              </ul>
              {world.id === "SCHOOL" && (
                <p className="pg-home-school-note">🛡️ School students only see school rooms — for safety.</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="pg-home-section" aria-labelledby="pg-home-features">
        <div className="pg-home-section-heading">
          <h2 id="pg-home-features">What you get</h2>
          <p>Little things that make studying together easier.</p>
        </div>
        <div className="pg-home-features">
          {FEATURES.map((feature) => (
            <article className="pg-home-card pg-home-feature" key={feature.title}>
              <span className="pg-home-feature-icon" aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
          <article className="pg-home-card pg-home-feature">
            <span className="pg-home-feature-icon" aria-hidden="true">🕯️</span>
            <h3>Tribute</h3>
            <p>Will not forget our companions.</p>
            <Link className="pg-home-text-link" to="/tribute">Visit Tribute</Link>
          </article>
          <article className="pg-home-card pg-home-feature">
            <span className="pg-home-feature-icon" aria-hidden="true">🤝</span>
            <h3>Study Partner</h3>
            <p>Find someone preparing for your exam to study with.</p>
            <Link className="pg-home-text-link" to="/study-partner">Find a partner</Link>
          </article>
          <article className="pg-home-card pg-home-feature">
            <span className="pg-home-feature-icon" aria-hidden="true">📖</span>
            <h3>Page Pacer</h3>
            <p>Read your PDF against a timer, part by part. Your file stays on your device.</p>
            <a className="pg-home-text-link" href={PAGE_PACER_URL} target="_blank" rel="noopener noreferrer">Open Page Pacer ↗</a>
          </article>
          {MENTOR_FORM_URL && (
            <article className="pg-home-card pg-home-feature">
              <span className="pg-home-feature-icon" aria-hidden="true">🎓</span>
              <h3>Become a mentor</h3>
              <p>Cleared an exam, teaching, or a professional? Help students in a room.</p>
              <a className="pg-home-text-link" href={MENTOR_FORM_URL} target="_blank" rel="noopener noreferrer">Fill the form ↗</a>
            </article>
          )}
        </div>
      </section>

      <aside className="pg-home-safety" aria-label="Room safety">
        <span aria-hidden="true">🛡️</span>
        <p>Every room has a 🚩 report button and mentors. Please be kind and keep the space safe. <Link to="/terms">Read the Terms</Link>.</p>
      </aside>
    </main>
  );
}

export default Home;

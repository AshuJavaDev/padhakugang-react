import { useEffect, useRef, useState } from "react";
import { CHECK_EVERY, ANSWER_TIME, addTime, dayKey, pretty, streak } from "./studyTime.js";
import "./Extras.css";

const KEY = "pg_study_time_v1";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.days) return saved;
  } catch { /* storage blocked or damaged → start fresh */ }
  return { days: {}, last: 0 };
}
function save(value) {
  try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* ignore */ }
}

// Counts while the student is in a room. Losing the internet does not stop it: studying goes on.
export default function StudyTimer() {
  const [data, setData] = useState(load);
  const [asking, setAsking] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [now, setNow] = useState(Date.now);
  const from = useRef(0);        // counted up to here
  const confirmed = useRef(0);   // last time the student said "yes, I'm here"

  useEffect(() => {
    if (stopped) return;
    from.current = Date.now();
    confirmed.current = Date.now();

    function tick() {
      const t = Date.now();
      // a sleeping laptop or a closed lid never earns more than the question's own waiting time
      const limit = confirmed.current + CHECK_EVERY + ANSWER_TIME;
      const next = addTime(load(), from.current, Math.min(t, limit));
      save(next);
      from.current = t;
      setData(next);
      setNow(t);
      if (t >= limit) { setAsking(false); setStopped(true); }
      else if (t - confirmed.current >= CHECK_EVERY) setAsking(true);
    }

    const timer = setInterval(tick, 15_000);
    window.addEventListener("pagehide", tick);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pagehide", tick);
      tick();
    };
  }, [stopped]);

  function stillHere() {
    confirmed.current = Date.now();
    setAsking(false);
  }

  const days = streak(data.days, now);
  return (
    <div className="pg-timer" role="group" aria-label="Your study time">
      <span>⏱️ Aaj ka padhai time: <strong>{pretty(data.days[dayKey(now)] || 0)}</strong></span>
      {days > 0 && <span>🔥 {days} day{days > 1 ? "s" : ""} in a row</span>}
      {asking && (
        <span className="pg-timer-ask" role="alert">
          Still studying? <button type="button" onClick={stillHere}>✋ Yes</button>
        </span>
      )}
      {stopped && (
        <span className="pg-timer-ask">
          Timer paused. <button type="button" onClick={() => setStopped(false)}>I'm back</button>
        </span>
      )}
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { ROOM_RULES } from "./content/roomTexts";
import "./RoomRulesBox.css";

const RULES_KEY = "pg_room_rules_v1";

export function hasAcceptedRules() {
  try {
    return window.localStorage.getItem(RULES_KEY) === "1";
  } catch {
    return false;
  }
}

export default function RoomRulesBox({ onAccept }) {
  const [accepted, setAccepted] = useState(hasAcceptedRules);
  const [language, setLanguage] = useState("en");

  if (accepted) return null;

  function acceptRules() {
    try {
      window.localStorage.setItem(RULES_KEY, "1");
    } catch {
      // Storage unavailable: keep showing the box on future visits.
    }
    // When storage is blocked, do not mark rules accepted across visits.
    // Hide for this mount so the user can continue without a broken UI.
    setAccepted(true);
    if (typeof onAccept === "function") onAccept();
  }

  return (
    <section className="pg-rules" aria-label="Room rules">
      <div className="pg-rules__header">
        <h2 className="pg-rules__title">{language === "en" ? "Room rules" : "रूम के नियम"}</h2>
        <div className="pg-rules__languages" role="group" aria-label="Rules language">
          <button type="button" className={language === "en" ? "pg-rules__lang pg-rules__lang--active" : "pg-rules__lang"} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>English</button>
          <button type="button" className={language === "hi" ? "pg-rules__lang pg-rules__lang--active" : "pg-rules__lang"} onClick={() => setLanguage("hi")} aria-pressed={language === "hi"}>हिन्दी</button>
        </div>
      </div>
      <ol className="pg-rules__list">
        {ROOM_RULES[language].map((rule, i) => <li key={i}>{rule}</li>)}
      </ol>
      <div className="pg-rules__footer">
        <Link className="pg-rules__terms" to="/terms">Read full Terms</Link>
        <button type="button" className="pg-rules__accept" onClick={acceptRules}>I'll follow these rules</button>
      </div>
    </section>
  );
}

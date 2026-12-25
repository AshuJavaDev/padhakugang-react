import { useState } from "react";
import { ROOM_TEXTS } from "./content/roomTexts";
import "./RoomWelcome.css";

const STORAGE_PREFIX = "pg_welcome_hidden_";

function isWelcomeHidden(roomId) {
  try {
    return window.localStorage.getItem(STORAGE_PREFIX + roomId) === "1";
  } catch {
    return false;
  }
}

// Mount it with key={roomId}, so each room starts with its own hidden / shown state.
export default function RoomWelcome({ roomId }) {
  const [hidden, setHidden] = useState(() => isWelcomeHidden(roomId));
  const room = ROOM_TEXTS[roomId];
  if (!room || hidden) return null;

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + roomId, "1");
    } catch {
      // storage blocked → hidden only until the next visit
    }
    setHidden(true);
  }

  return (
    <section className="pg-welcome" aria-label="Room welcome">
      <div className="pg-welcome__top">
        <h2 className="pg-welcome__title">{room.welcomeTitle}</h2>
        <button
          type="button"
          className="pg-welcome__close"
          onClick={dismiss}
          aria-label="Hide room welcome"
          title="Hide welcome"
        >
          ✕
        </button>
      </div>
      {room.welcomeLines.map((line) => (
        <p className="pg-welcome__line" key={line}>{line}</p>
      ))}
      <div className="pg-welcome__prompts" aria-label="Conversation starters">
        {room.starterPrompts.map((prompt) => (
          <span className="pg-welcome__chip" key={prompt}>{prompt}</span>
        ))}
      </div>
    </section>
  );
}

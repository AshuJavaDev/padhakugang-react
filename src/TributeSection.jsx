import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "./config";
import { GROUPS } from "./tributeGroups.js";
import "./TributeSection.css";

const API_BASE = `${API_URL}/api/tribute`;

function TributeSection() {
  const [messages, setMessages] = useState([]);
  const [authorName, setAuthorName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [rememberedCount, setRememberedCount] = useState(0);
  const [companions, setCompanions] = useState([]);
  const [page, setPage] = useState(0);
  const [group, setGroup] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const [messagesLoading, setMessagesLoading] = useState(true);
  const [messagesError, setMessagesError] = useState("");
  const [companionsLoading, setCompanionsLoading] = useState(true);
  const [companionsError, setCompanionsError] = useState("");
  const [countLoading, setCountLoading] = useState(true);
  const [countError, setCountError] = useState("");
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState("");
  const [rememberLoading, setRememberLoading] = useState(false);
  const [rememberError, setRememberError] = useState("");

  useEffect(() => {
    fetchMessages();
    fetchCount();
  }, []);

  useEffect(() => {
    fetchCompanions(page);
  }, [page, group]);

  const fetchMessages = () => {
    setMessagesLoading(true);
    setMessagesError("");

    fetch(`${API_BASE}/messages`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load messages");
        return res.json();
      })
      .then(setMessages)
      .catch((err) => {
        console.error("Failed to load tribute messages:", err);
        setMessagesError("Could not load messages right now. Please try again later.");
      })
      .finally(() => setMessagesLoading(false));
  };

  const fetchCount = () => {
    setCountLoading(true);
    setCountError("");

    fetch(`${API_BASE}/remember/count`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load remember count");
        return res.json();
      })
      .then((data) => setRememberedCount(data.count))
      .catch((err) => {
        console.error("Failed to load remember count:", err);
        setCountError("Could not load the count right now.");
      })
      .finally(() => setCountLoading(false));
  };

  const fetchCompanions = (pageNum) => {
    setCompanionsLoading(true);
    setCompanionsError("");

    fetch(`${API_BASE}/companions?page=${pageNum}${group ? `&category=${group}` : ""}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load companions");
        return res.json();
      })
      .then((data) => {
        setCompanions(data.content);
        setTotalPages(data.totalPages || 1);
      })
      .catch((err) => {
        console.error("Failed to load companions:", err);
        setCompanionsError("Could not load companions right now. Please try again later.");
      })
      .finally(() => setCompanionsLoading(false));
  };

  const handlePostMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim() || postLoading) return;

    setPostLoading(true);
    setPostError("");

    fetch(`${API_BASE}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authorName, message: messageText }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to post message");
        return res.json();
      })
      .then((saved) => {
        setMessages((prev) => [saved, ...prev]);
        setMessageText("");
        setAuthorName("");
      })
      .catch((err) => {
        console.error("Failed to post tribute message:", err);
        setPostError("Your message could not be posted. Please try again.");
      })
      .finally(() => setPostLoading(false));
  };

  const handleRemember = () => {
    if (rememberLoading) return;

    setRememberLoading(true);
    setRememberError("");

    fetch(`${API_BASE}/remember`, { method: "POST" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update remember count");
        return res.json();
      })
      .then((data) => setRememberedCount(data.count))
      .catch((err) => {
        console.error("Failed to update remember count:", err);
        setRememberError("Could not update the count. Please try again.");
      })
      .finally(() => setRememberLoading(false));
  };

  const handleNext = () => {
    if (page + 1 < totalPages) setPage(page + 1);
  };

  const handlePrevious = () => {
    if (page > 0) setPage(page - 1);
  };

  const formatMessageDate = (msg) => {
    const rawDate = msg.postedAt ?? msg.createdAt ?? msg.createdDate ?? msg.date;
    if (!rawDate) return "";

    const parsedDate = new Date(rawDate);
    if (Number.isNaN(parsedDate.getTime())) return String(rawDate);

    return parsedDate.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="pg-tribute">
      <header className="pg-tribute-header">
        <span className="pg-tribute-eyebrow">In memory</span>
        <h1>We will not forget our companions</h1>
        <p>
          A quiet space to remember them, share a few words, and let their memory stay with us.
        </p>
      </header>

      <section className="pg-tribute-section" aria-labelledby="companions-heading">
        <div className="pg-tribute-section-heading">
          <h2 id="companions-heading">Our companions</h2>
          <p>Remember the people who remain part of our journey.</p>
        </div>

        <div className="pg-tribute-tabs" role="group" aria-label="Show">
          {[["", "All"], ["STUDENT", "Students"], ["MENTOR", "Teachers & Mentors"], ["FAMILY", "Parents & Family"]].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={group === key} onClick={() => { setGroup(key); setPage(0); }}>
              {label}
            </button>
          ))}
        </div>

        <div className="pg-tribute-card">
          {companionsLoading ? (
            <p className="pg-tribute-status" role="status">Loading companions...</p>
          ) : companionsError ? (
            <p className="pg-tribute-status pg-tribute-status-error" role="alert">
              {companionsError}
            </p>
          ) : companions.length === 0 ? (
            <div className="pg-tribute-empty">
              <div className="pg-tribute-empty-icon" aria-hidden="true">♡</div>
              <p>No companions added yet.</p>
            </div>
          ) : (
            <div className="pg-tribute-companion-grid">
              {companions.map((c) => (
                <article key={c.id} className="pg-tribute-companion-card">
                  {c.photoUrl
                    ? <img src={c.photoUrl} alt={c.name} onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} />
                    : <span className="pg-tribute-initial" aria-hidden="true">{(c.name || '').trim().charAt(0)}</span>}
                  <div className="pg-tribute-companion-copy">
                    <h3>{c.name}</h3>
                    <span className="pg-tribute-badge">{GROUPS[c.category]}</span>
                    <p>{c.note}</p>
                    <Link className="pg-tribute-read" to={`/tribute/${c.id}`}>Read more →</Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="pg-tribute-pagination" aria-label="Companion pages">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={page === 0 || companionsLoading}
            >
              Previous
            </button>
            <span>Page {page + 1} of {totalPages}</span>
            <button
              type="button"
              onClick={handleNext}
              disabled={page + 1 >= totalPages || companionsLoading}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <section className="pg-tribute-remember" aria-labelledby="remember-heading">
        <div>
          <h2 id="remember-heading">Thinking of them?</h2>
          <p>Tap the button below every time you think of them.</p>
        </div>

        <button
          type="button"
          className="pg-tribute-primary"
          onClick={handleRemember}
          disabled={rememberLoading}
        >
          {rememberLoading ? "Updating..." : "Miss you"}
        </button>

        {countLoading ? (
          <p className="pg-tribute-count" role="status">Loading count...</p>
        ) : countError ? (
          <p className="pg-tribute-inline-error" role="alert">{countError}</p>
        ) : (
          <p className="pg-tribute-count">
            <strong>{rememberedCount}</strong> people miss you
          </p>
        )}

        {rememberError && (
          <p className="pg-tribute-inline-error" role="alert">{rememberError}</p>
        )}
      </section>

      <section className="pg-tribute-section" aria-labelledby="message-form-heading">
        <div className="pg-tribute-section-heading">
          <h2 id="message-form-heading">Leave a message</h2>
          <p>Share a short message in their memory.</p>
        </div>

        <form onSubmit={handlePostMessage} className="pg-tribute-form pg-tribute-card">
          <div className="pg-tribute-field">
            <label htmlFor="tribute-author">Your name <span>(optional)</span></label>
            <input
              id="tribute-author"
              type="text"
              placeholder="Your name"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
            />
          </div>

          <div className="pg-tribute-field">
            <div className="pg-tribute-label-row">
              <label htmlFor="tribute-message">Message</label>
              <span className="pg-tribute-counter" aria-live="polite">
                {messageText.length}/300
              </span>
            </div>
            <textarea
              id="tribute-message"
              placeholder="Leave a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              maxLength={300}
              rows={5}
            />
          </div>

          {postError && (
            <p className="pg-tribute-inline-error" role="alert">{postError}</p>
          )}

          <button
            type="submit"
            className="pg-tribute-primary pg-tribute-submit"
            disabled={!messageText.trim() || postLoading}
          >
            {postLoading ? "Posting..." : "Post message"}
          </button>
        </form>
      </section>

      <section className="pg-tribute-section" aria-labelledby="messages-heading">
        <div className="pg-tribute-section-heading">
          <h2 id="messages-heading">Messages</h2>
          <p>Words shared in remembrance.</p>
        </div>

        {messagesLoading ? (
          <div className="pg-tribute-card">
            <p className="pg-tribute-status" role="status">Loading messages...</p>
          </div>
        ) : messagesError ? (
          <div className="pg-tribute-card">
            <p className="pg-tribute-status pg-tribute-status-error" role="alert">
              {messagesError}
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="pg-tribute-card pg-tribute-empty">
            <div className="pg-tribute-empty-icon" aria-hidden="true">✦</div>
            <p>No messages yet. You can leave the first one above.</p>
          </div>
        ) : (
          <div className="pg-tribute-messages">
            {messages.map((msg) => {
              const displayDate = formatMessageDate(msg);

              return (
                <article key={msg.id} className="pg-tribute-message-card">
                  <div className="pg-tribute-message-meta">
                    <strong>{msg.authorName || "Anonymous"}</strong>
                    {displayDate && <time>{displayDate}</time>}
                  </div>
                  <p>{msg.message}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default TributeSection;

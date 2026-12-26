import { useCallback, useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import "./Extras.css";

// Super admin only: reported posts come first.
export default function BoardAdmin({ onExpired }) {
  const [posts, setPosts] = useState([]);
  const [replies, setReplies] = useState({});
  const [note, setNote] = useState("");

  const load = useCallback(
    () => adminFetch("/admin/board").then((res) => {
      if (res.expired) return onExpired?.();
      if (res.ok) setPosts(res.data);
      else setNote("Could not load the board.");
    }),
    [onExpired]
  );
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function act(path, method, ask) {
    if (ask && !window.confirm(ask)) return;
    const res = await adminFetch(path, { method });
    if (res.expired) return onExpired?.();
    setNote(String(res.data));
    setReplies({});
    load();
  }

  async function readReplies(id) {
    const res = await adminFetch(`/admin/board/${id}/comments`);
    if (res.ok) setReplies({ ...replies, [id]: res.data });
  }

  return (
    <div>
      {note && <p role="status">{note}</p>}
      {posts.length === 0 && <p>No posts on the board.</p>}
      {posts.map((p) => (
        <article key={p.id} className="pg-post">
          <h3>{p.city}{p.area ? `, ${p.area}` : ""} · {p.name}</h3>
          <small>{p.reportCount} reports{p.hidden ? " · HIDDEN from students" : ""}</small>
          <p>{p.details}</p>
          <button type="button" onClick={() => readReplies(p.id)}>Show replies</button>
          {(p.hidden || p.reportCount > 0) && <button type="button" onClick={() => act(`/admin/board/${p.id}/show`, "POST")}>Keep it (clear reports)</button>}
          <button type="button" onClick={() => act(`/admin/board/${p.id}`, "DELETE", "Delete this post and its replies?")}>Delete post</button>
          {replies[p.id] && (
            <ul className="pg-list">
              {replies[p.id].map((c) => (
                <li key={c.id}>
                  <span><strong>{c.name}:</strong> {c.text}</span>
                  <button type="button" onClick={() => act(`/admin/board/comments/${c.id}`, "DELETE", "Delete this reply?")}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

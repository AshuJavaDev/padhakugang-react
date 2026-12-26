import "./Extras.css";

// Pinned notices. `items` come from the server, newest first.
export default function Announcements({ items }) {
  if (!items.length) return null;
  return (
    <section className="pg-announce" aria-label="Announcements">
      {items.map((a) => (
        <p key={a.id}>
          <span aria-hidden="true">📣 </span>
          {a.text}{" "}
          {a.link && <a href={a.link} target="_blank" rel="noopener noreferrer">Open link</a>}
          <small>by {a.postedByName}</small>
        </p>
      ))}
    </section>
  );
}

import { useEffect, useState } from "react";
import { adminFetch } from "./adminAuth.js";
import { STAGES, roomLabel } from "./rooms.js";
import "./Extras.css";

const stageLabel = (id) => STAGES.find((s) => s.id === id)?.label || id;
const GROUPS = [
  ["stage", "Class / stage", stageLabel],
  ["room", "Exam room", roomLabel],
  ["city", "City", (v) => v],
  ["college", "School / college", (v) => v],
  ["exam", "Exam typed", (v) => v],
];

// Super admin only: who uses the rooms, as totals. No names or numbers.
export default function StatsTab({ onExpired }) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    adminFetch(`/admin/stats?days=${days}`).then((res) => {
      if (res.expired) return onExpired?.();
      if (res.ok) { setData(res.data); setNote(""); }
      else setNote("Could not load the counts.");
    });
  }, [days]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="pg-form">
      <label>Show
        <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={1}>Today</option>
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={3650}>Everything</option>
        </select>
      </label>
      {note && <p role="alert">{note}</p>}
      {data && <p><strong>{data.total}</strong> visits (one device counts once a day in each room).</p>}
      {data && GROUPS.map(([key, title, label]) => data[key]?.length > 0 && (
        <section key={key}>
          <h3>{title}</h3>
          <ul className="pg-list">
            {data[key].map((row) => (
              <li key={row.name}>
                <span>{label(row.name)}</span>
                <small>{row.count} · {Math.round((row.count * 100) / data.total)}%</small>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

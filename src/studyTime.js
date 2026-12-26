// "Aaj ka padhai time": the sums behind the study timer. Saved on this device only.
export const CHECK_EVERY = 50 * 60_000;   // ask "Still studying?" after this long
export const ANSWER_TIME = 3 * 60_000;    // no answer within this → the timer stops
export const STREAK_MINIMUM = 10 * 60;    // seconds in a day for it to count towards the streak

export function dayKey(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function startOfNextDay(ms) {
  const d = new Date(ms);
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

// Add the time between two moments to the right day(s). Time already counted (by another tab) is skipped.
export function addTime(saved, from, to) {
  const days = { ...saved.days };
  let start = Math.max(from, saved.last || 0);
  if (to <= start) return { days, last: saved.last || 0 };
  while (start < to) {
    const end = Math.min(to, startOfNextDay(start));
    const key = dayKey(start);
    days[key] = (days[key] || 0) + (end - start) / 1000;
    start = end;
  }
  return { days, last: to };
}

// Days in a row with enough study, ending today (or yesterday, if today has not got there yet).
export function streak(days, now) {
  const d = new Date(now);
  d.setHours(12, 0, 0, 0);
  if ((days[dayKey(d)] || 0) < STREAK_MINIMUM) d.setDate(d.getDate() - 1);
  let count = 0;
  while ((days[dayKey(d)] || 0) >= STREAK_MINIMUM) {
    count += 1;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export function pretty(seconds) {
  const minutes = Math.floor(seconds / 60);
  const h = Math.floor(minutes / 60);
  return h ? `${h} h ${minutes % 60} min` : `${minutes} min`;
}

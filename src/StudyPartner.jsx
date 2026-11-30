import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ROOMS, STAGES } from "./rooms";
import { saveCode } from "./savedCodes";
import { SUBJECTS_BY_ROOM } from "./spSubjects";
import * as api from "./spApi";
import "./StudyPartner.css";

const SLOTS = { EARLY: "5–8 am", MORNING: "8–11 am", MIDDAY: "11 am–2 pm", AFTERNOON: "2–5 pm", EVENING: "5–8 pm", NIGHT: "8–11 pm", LATE: "11 pm+" };
const LABELS = { GREAT: "Great match", GOOD: "Good match", SOME: "Some things in common", CLOSEST: "Closest available" };
const STYLE = { SILENT: "Alone first", DISCUSSION: "Discuss together", ACCOUNTABILITY: "Stay accountable", FLEXIBLE: "Mix of both" };
const TEMPER = { CALM: "Mostly calm", STRESSED_SOMETIMES: "Get stressed sometimes", SHORT_TEMPERED: "Lose temper quickly at times", DEPENDS: "Depends on the day" };
const ROUTINE = ["Morning", "Afternoon", "Evening", "Night", "Varies"];
const GENDERS = { FEMALE: "Woman", MALE: "Man", OTHER: "Another gender" };
const PREFERENCES = { ANY: "No preference", SAME: "Same gender", OPPOSITE: "Different gender" };
const REASONS = { SPAM: "Spam", ABUSE: "Abuse", FAKE: "Fake profile", UNSAFE: "Unsafe behaviour", OTHER: "Other" };
const initial = { name: "", roomId: "", stage: "", gender: "", genderPref: "ANY", timeSlots: [], level: "", subjectsNow: [], weakSubjects: [], strongSubjects: [], studyStyle: "", temper: "", routine: "", weakText: "", strongText: "", about: "", contactType: "GMAIL", contactValue: "", confirmAccurate: false };
const isMobile = (value) => /^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));
const cleanCode = (value) => value.trim().toUpperCase();
function ErrorText({ message }) { return message ? <p className="sp-error" role="alert">{message}</p> : null; }
function Safety({ school = false }) { return <aside className="sp-safety"><strong>Keep contact safe</strong><p>Use a Gmail address or Telegram username, not your mobile number.</p><p>On Telegram, set phone-number visibility to “Nobody”.</p>{school && <p><strong>School students:</strong> share only a Gmail address or Telegram username. Do not share your phone number, home address or school details.</p>}</aside>; }
function Contact({ item, onReport }) { return <div className="sp-contact"><strong>{item.mode === "MUTUAL" ? "You both said yes!" : "Contact shared"}</strong><p>{item.mode === "MUTUAL" ? "You chose each other. You can now see each other's contact details." : "You can now see this partner's contact."}</p><p className="sp-wrap">Contact: <strong>{item.contactValue}</strong> ({item.contactType === "GMAIL" ? "Gmail" : "Telegram"})</p><button type="button" className="sp-secondary" onClick={() => navigator.clipboard?.writeText(item.contactValue || "")}>Copy contact</button><Safety />{onReport && <button type="button" className="sp-link-button" onClick={onReport}>🚩 Report</button>}</div>; }
function Chips({ items, selected, onToggle }) { return <div className="sp-chips">{items.map(([id, label]) => <button type="button" key={id} className={`sp-chip ${selected.includes(id) ? "sp-on" : ""}`} aria-pressed={selected.includes(id)} onClick={() => onToggle(id)}>{label}</button>)}</div>; }
function makeSlip(code) {
  const canvas = document.createElement("canvas"); canvas.width = 600; canvas.height = 370;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f9f5ff"; ctx.fillRect(0, 0, 600, 370);
  ctx.strokeStyle = "#8900ff"; ctx.lineWidth = 7; ctx.strokeRect(12, 12, 576, 346);
  ctx.textAlign = "center"; ctx.fillStyle = "#8900ff"; ctx.font = "bold 37px Arial"; ctx.fillText("PadhakuGang", 300, 80);
  ctx.fillStyle = "#25243a"; ctx.font = "26px Arial"; ctx.fillText("Study Partner", 300, 132);
  ctx.font = "bold 52px monospace"; ctx.fillText(code, 300, 210);
  ctx.fillStyle = "#5e6072"; ctx.font = "18px Arial";
  ctx.fillText(new Date().toLocaleString("en-IN"), 300, 261);
  ctx.fillText("Check at padhakugang.com/check", 300, 315);
  const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = `${code}-study-partner.png`; a.click();
}
function Field({ id, label, error, children, hint }) { return <div className="sp-field"><label htmlFor={id}>{label}</label>{hint && <small>{hint}</small>}{children}<ErrorText message={error} /></div>; }
function validate(data) {
  const err = {};
  const mandatory = ["name", "roomId", "stage", "gender", "level", "studyStyle", "temper", "routine", "contactValue"];
  mandatory.forEach((key) => { if (!String(data[key] || "").trim()) err[key] = "Please complete this field."; });
  if (data.name.trim().length > 60) err.name = "Please use 60 characters or fewer.";
  const room = ROOMS.find((r) => r.id === data.roomId);
  if (data.roomId && !room) err.roomId = "Please choose a room.";
  if (room && !room.allowedStages.includes(data.stage)) err.stage = "Choose a stage for this room.";
  if (!data.timeSlots.length) err.timeSlots = "Choose at least one free time slot.";
  if (!data.subjectsNow.length) err.subjectsNow = "Choose at least one subject.";
  if (data.weakSubjects.some((x) => data.strongSubjects.includes(x))) err.weakSubjects = "Weak and strong subjects cannot overlap.";
  for (const key of ["weakText", "strongText"]) if (data[key].length > 200) err[key] = "Use 200 characters or fewer.";
  if (data.about.length > 160) err.about = "Use 160 characters or fewer.";
  if (!data.confirmAccurate) err.confirmAccurate = "Please confirm your details are accurate.";
  return err;
}

export default function StudyPartner() {
  const [params] = useSearchParams(); const navigate = useNavigate();
  const urlCode = cleanCode(params.get("code") || "");
  const [view, setView] = useState("intro");
  const [form, setForm] = useState(initial); const [errors, setErrors] = useState({});
  const [lookup, setLookup] = useState(""); const [code, setCode] = useState(""); const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  const [report, setReport] = useState(null); const [reportReason, setReportReason] = useState("SPAM"); const [reportNote, setReportNote] = useState("");
  const [confirm, setConfirm] = useState(null); const [mobileConfirmed, setMobileConfirmed] = useState(false);
  const room = ROOMS.find((r) => r.id === form.roomId);
  const set = (key, value) => { setForm((old) => ({ ...old, [key]: value, ...(key === "roomId" ? { stage: "", subjectsNow: [], weakSubjects: [], strongSubjects: [] } : {}) })); setErrors((old) => ({ ...old, [key]: "" })); if (key === "contactValue") setMobileConfirmed(false); };
  const toggle = (key, id) => set(key, form[key].includes(id) ? form[key].filter((x) => x !== id) : [...form[key], id]);
  async function load(nextCode) {
    setBusy(true); setMessage(""); setStatus(null); setView("status");
    try { const result = await api.getRequest(nextCode); setStatus(result); setCode(nextCode); }
    catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  useEffect(() => { if (urlCode) { load(urlCode); } else { setStatus(null); setView("intro"); setMessage(""); } }, [urlCode]);
  async function submit(e) {
    e.preventDefault(); const issues = validate(form); setErrors(issues);
    if (Object.keys(issues).length) { document.querySelector(".sp-error")?.scrollIntoView({ block: "center" }); return; }
    if (isMobile(form.contactValue) && !mobileConfirmed) { setConfirm({ type: "mobile" }); return; }
    await create();
  }
  async function create() {
    setBusy(true); setMessage("");
    try { const { code: newCode } = await api.createRequest({ ...form, name: form.name.trim(), contactValue: form.contactValue.trim(), confirmAccurate: true }); saveCode(newCode, "Study Partner"); setCode(newCode); setView("created"); setConfirm(null); }
    catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  function openCode(input) { const cleaned = cleanCode(input); if (!/^SP-\d{6}$/.test(cleaned)) { setMessage("We couldn't find that code. Check and try again."); return; } setMessage(""); navigate(`/study-partner?code=${encodeURIComponent(cleaned)}`); if (urlCode === cleaned) load(cleaned); }
  async function mutate(action) { setBusy(true); setMessage(""); try { await action(); await load(code); } catch (e) { setMessage(e.message); setBusy(false); } }
  function requestPartner(person) { setConfirm({ type: "select", person }); }
  async function sendReport(e) { e.preventDefault(); setBusy(true); setMessage(""); try { await api.reportPartner(code, report.candidateId, reportReason, reportNote); setReport(null); setReportNote(""); setMessage("Report sent. Thank you."); } catch (err) { setMessage(err.message); } finally { setBusy(false); } }
  const openReport = (person) => { setReport(person); setReportReason("SPAM"); setReportNote(""); setMessage(""); };
  return <main className="sp-page">
    <header className="sp-head"><Link to="/" className="sp-home">PadhakuGang</Link><h1>Study Partner</h1><p>Find someone preparing for your exam.</p></header>
    {view === "intro" && <><section className="sp-card"><h2>Need a study partner?</h2><p>Tell us how you study. See a shortlist, then choose whom to request.</p><p>Matches stay within your exam and your student group.</p><ol className="sp-steps"><li>Share your study details.</li><li>Review your partner shortlist.</li><li>Choose whom to request and check your code later.</li></ol><p>Contact is shared according to your pair's privacy mode. For students under 18, both people must say yes.</p><button type="button" onClick={() => { setView("form"); setMessage(""); }}>Start</button></section><section className="sp-card"><h2>Already have a code?</h2><form onSubmit={(e) => { e.preventDefault(); openCode(lookup); }}><Field id="sp-lookup" label="Enter request code"><input id="sp-lookup" value={lookup} onChange={(e) => setLookup(e.target.value)} placeholder="SP-XXXXXX" autoCapitalize="characters" /></Field><button type="submit">Check status</button></form><ErrorText message={message} /></section></>}
    {view === "form" && <section className="sp-card"><h2>Tell us about your studies</h2><form onSubmit={submit} noValidate>
      <Field id="sp-room" label="Your exam room" error={errors.roomId}><select id="sp-room" value={form.roomId} onChange={(e) => set("roomId", e.target.value)}><option value="">Choose room</option>{ROOMS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select></Field>
      <Field id="sp-stage" label="You are" error={errors.stage}><select id="sp-stage" value={form.stage} disabled={!room} onChange={(e) => set("stage", e.target.value)}><option value="">Choose your stage</option>{STAGES.filter((s) => room?.allowedStages.includes(s.id)).map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></Field>
      <Field id="sp-name" label="Your first name" error={errors.name}><input id="sp-name" maxLength={60} value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
      <Field id="sp-gender" label="Your gender" hint="Private. Used only for Study Partner." error={errors.gender}><select id="sp-gender" value={form.gender} onChange={(e) => set("gender", e.target.value)}><option value="">Choose</option>{Object.entries(GENDERS).map(([v, label]) => <option value={v} key={v}>{label}</option>)}</select></Field>
      <Field id="sp-gender-pref" label="Partner gender preference" hint="Optional. A match appears only if both preferences allow it."><select id="sp-gender-pref" value={form.genderPref} onChange={(e) => set("genderPref", e.target.value)}>{Object.entries(PREFERENCES).map(([v, label]) => <option value={v} key={v}>{label}</option>)}</select></Field>
      <fieldset className="sp-field"><legend>Your free time slots</legend><small>Choose the times you can study together.</small><Chips items={Object.entries(SLOTS)} selected={form.timeSlots} onToggle={(id) => toggle("timeSlots", id)} /><ErrorText message={errors.timeSlots} /></fieldset>
      <Field id="sp-level" label="Your level" error={errors.level}><select id="sp-level" value={form.level} onChange={(e) => set("level", e.target.value)}><option value="">Choose level</option>{["BEGINNER", "INTERMEDIATE", "ADVANCED"].map((x) => <option key={x} value={x}>{x.charAt(0) + x.slice(1).toLowerCase()}</option>)}</select></Field>
      {[["subjectsNow", "Which subjects?", "Choose the subjects you want to study together."], ["weakSubjects", "Where do you need help?", "Choose your weak subjects."], ["strongSubjects", "What are you good at?", "Choose your strong subjects."]].map(([key, label, hint]) => <fieldset className="sp-field" key={key}><legend>{label}</legend><small>{hint}</small>{room ? <Chips items={(SUBJECTS_BY_ROOM[room.id] || []).map((s) => [s, s])} selected={form[key]} onToggle={(id) => { if (key === "weakSubjects" && form.strongSubjects.includes(id) && !form.weakSubjects.includes(id)) { setErrors((old) => ({ ...old, weakSubjects: "Weak and strong subjects cannot overlap." })); return; } if (key === "strongSubjects" && form.weakSubjects.includes(id) && !form.strongSubjects.includes(id)) { setErrors((old) => ({ ...old, strongSubjects: "Weak and strong subjects cannot overlap." })); return; } toggle(key, id); }} /> : <small>Choose your room first.</small>}<ErrorText message={errors[key]} /></fieldset>)}
      <Field id="sp-style" label="How do you study best?" error={errors.studyStyle}><select id="sp-style" value={form.studyStyle} onChange={(e) => set("studyStyle", e.target.value)}><option value="">Choose style</option>{Object.entries(STYLE).map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field>
      <Field id="sp-temper" label="How do you usually feel while studying?" error={errors.temper}><select id="sp-temper" value={form.temper} onChange={(e) => set("temper", e.target.value)}><option value="">Choose one</option>{Object.entries(TEMPER).map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field>
      <Field id="sp-routine" label="When do you usually study?" error={errors.routine}><select id="sp-routine" value={form.routine} onChange={(e) => set("routine", e.target.value)}><option value="">Choose routine</option>{ROUTINE.map((v) => <option key={v} value={v}>{v}</option>)}</select></Field>
      {[["weakText", "More about where you need help", 200], ["strongText", "More about your strengths", 200], ["about", "About your study goals", 160]].map(([key, label, limit]) => <Field key={key} id={`sp-${key}`} label={`${label} (optional)`} error={errors[key]}><textarea id={`sp-${key}`} maxLength={limit} value={form[key]} onChange={(e) => set(key, e.target.value)} rows={3} /><small>{form[key].length}/{limit}</small></Field>)}
      <Safety school={room?.world === "SCHOOL"} />
      <Field id="sp-contact-type" label="Contact type"><select id="sp-contact-type" value={form.contactType} onChange={(e) => set("contactType", e.target.value)}><option value="GMAIL">Gmail</option><option value="TELEGRAM">Telegram</option></select></Field>
      <Field id="sp-contact-value" label="Gmail address or Telegram username" error={errors.contactValue}><input id="sp-contact-value" value={form.contactValue} onChange={(e) => set("contactValue", e.target.value)} placeholder={form.contactType === "GMAIL" ? "name@gmail.com" : "@username"} autoComplete="off" /></Field>
      <div className="sp-check"><input type="checkbox" id="sp-accurate" checked={form.confirmAccurate} onChange={(e) => set("confirmAccurate", e.target.checked)} /><label htmlFor="sp-accurate">I confirm these details are accurate.</label></div><ErrorText message={errors.confirmAccurate} />
      <ErrorText message={message} /><div className="sp-actions"><button type="submit" disabled={busy}>{busy ? "Sending..." : "See partners"}</button><button type="button" className="sp-secondary" onClick={() => setView("intro")}>Back</button></div>
    </form></section>}
    {view === "created" && <section className="sp-card sp-center"><h2>Your request code</h2><p>Save this code to check your request status later.</p><div className="sp-big-code">{code}</div><div className="sp-actions sp-justify-center"><button type="button" className="sp-secondary" onClick={() => navigator.clipboard?.writeText(code)}>Copy</button><button type="button" className="sp-secondary" onClick={() => makeSlip(code)}>Download slip</button></div><button type="button" onClick={() => openCode(code)}>See my shortlist</button></section>}
    {view === "status" && <><section className="sp-card"><div className="sp-row"><div><h2>Your partner shortlist</h2><p>Review the list. You decide whom to request.</p><p className="sp-code-small">Request code: {code || urlCode}</p></div><button type="button" className="sp-secondary" onClick={() => load(code || urlCode)} disabled={busy}>Refresh</button></div><ErrorText message={message} />{busy && <p role="status">Loading...</p>}{status && <><p><strong>Remaining picks:</strong> {status.selectionsLeft}</p>{status.status === "LEFT" && <p className="sp-notice">You have left the pool.</p>}{status.status === "FULL" && <p className="sp-notice">Your request is full. You can still review its status.</p>}{status.selectionsLeft === 0 && <p className="sp-notice">You've used all your picks for this request.</p>}{!status.shortlist?.length && <p>No partner found yet — check back soon.</p>}{status.shortlist?.map((c) => <article key={c.candidateId} className="sp-person"><div className="sp-row"><div><h3>{c.name}</h3><small>{c.stageLabel}</small></div><span className="sp-badge">{LABELS[c.label] || c.label}</span></div><strong>Why shown</strong><ul>{c.reasons?.map((r, i) => <li key={i}>{r}</li>)}</ul><div className="sp-chips">{c.timeSlots?.map((slot) => <span key={slot} className="sp-static-chip">{SLOTS[slot] || slot}</span>)}</div><p><strong>Study style:</strong> {STYLE[c.studyStyle] || c.studyStyle} · <strong>Partner style:</strong> {TEMPER[c.temper] || c.temper}</p><p><strong>Level:</strong> {c.level} · <strong>Routine:</strong> {c.routine}</p>{c.weakText && <p><strong>Needs help:</strong> {c.weakText}</p>}{c.strongText && <p><strong>Good at:</strong> {c.strongText}</p>}{c.about && <p>{c.about}</p>}<div className="sp-actions"><button type="button" disabled={busy || c.iSelected || status.selectionsLeft === 0 || status.status !== "ACTIVE"} onClick={() => requestPartner(c)}>{c.iSelected ? "Selected ✓" : "Request partner"}</button><button type="button" className="sp-secondary" onClick={() => openReport(c)}>🚩 Report</button></div></article>)}</>}</section>
    {status && <section className="sp-card"><h2>People who chose you</h2>{!status.selectedMe?.length && <p>No requests to show yet.</p>}{status.selectedMe?.map((c) => <article className="sp-person" key={c.candidateId}><h3>{c.name}</h3><p>{c.stageLabel}</p>{c.reasons?.length > 0 && <p>Why shown: {c.reasons.join(" · ")}</p>}{c.state === "NEEDS_YOUR_YES" && <div className="sp-actions"><button disabled={busy || status.status !== "ACTIVE"} onClick={() => mutate(() => api.acceptPartner(code, c.candidateId))}>Yes</button><button className="sp-secondary" disabled={busy || status.status !== "ACTIVE"} onClick={() => mutate(() => api.declinePartner(code, c.candidateId))}>Not now</button></div>}{c.state === "CONTACT_SHOWN" && <Contact item={c} onReport={() => openReport(c)} />}{c.state === "YOU_DECLINED" && <p>You chose not now.</p>}<button type="button" className="sp-link-button" onClick={() => openReport(c)}>🚩 Report</button></article>)}</section>}
    {status && <section className="sp-card"><h2>Your picks</h2>{!status.mySelections?.length && <p>No requests to show yet.</p>}{status.mySelections?.map((c) => <article className="sp-person" key={c.candidateId}><h3>{c.name}</h3>{c.state === "WAITING_FOR_THEM" && <><strong>Request sent</strong><p>Waiting to see if you both choose each other. No contact has been shared.</p></>}{c.state === "CONTACT_SHOWN" && <Contact item={c} onReport={() => openReport(c)} />}{c.state === "DECLINED" && <p>This request was declined.</p>}<button type="button" className="sp-link-button" onClick={() => openReport(c)}>🚩 Report</button></article>)}</section>}
    {status?.status === "ACTIVE" && <section className="sp-card"><h2>Leave Study Partner</h2><p>You will no longer appear in the pool.</p><button type="button" className="sp-danger" onClick={() => setConfirm({ type: "leave" })} disabled={busy}>Leave pool</button></section>}</>}
    {confirm && <div className="sp-overlay"><section className="sp-dialog" role="dialog" aria-modal="true" aria-labelledby="sp-confirm-title"><h2 id="sp-confirm-title">{confirm.type === "mobile" ? "Keep contact safe" : confirm.type === "leave" ? "Leave Study Partner?" : "Send a request?"}</h2><p>{confirm.type === "mobile" ? "This looks like a mobile number. Are you sure?" : confirm.type === "leave" ? "Leave Study Partner? You will no longer appear in the pool." : `Send a request to ${confirm.person.name}? ${confirm.person.mode === "MUTUAL" ? "Contact stays private unless you both choose each other." : "Contact will be shown right away for this pair."}`}</p><div className="sp-actions"><button type="button" disabled={busy} onClick={() => { if (confirm.type === "mobile") { setMobileConfirmed(true); create(); } else if (confirm.type === "leave") { setConfirm(null); mutate(() => api.leavePool(code)); } else { const id = confirm.person.candidateId; setConfirm(null); mutate(() => api.selectPartner(code, id)); } }}>{confirm.type === "mobile" ? "Yes, continue" : confirm.type === "leave" ? "Leave pool" : "Send request"}</button><button type="button" className="sp-secondary" onClick={() => setConfirm(null)}>{confirm.type === "mobile" ? "Edit contact" : "Cancel"}</button></div><ErrorText message={message} /></section></div>}
    {report && <div className="sp-overlay"><section role="dialog" aria-modal="true" aria-labelledby="sp-report-title" className="sp-dialog"><h2 id="sp-report-title">Report {report.name}</h2><form onSubmit={sendReport}><Field id="sp-report-reason" label="Reason"><select id="sp-report-reason" value={reportReason} onChange={(e) => setReportReason(e.target.value)}>{Object.entries(REASONS).map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field><Field id="sp-report-note" label="Note (optional)"><textarea id="sp-report-note" rows={4} maxLength={300} value={reportNote} onChange={(e) => setReportNote(e.target.value)} /><small>{reportNote.length}/300</small></Field><ErrorText message={message} /><div className="sp-actions"><button type="submit" disabled={busy}>{busy ? "Sending..." : "Send report"}</button><button type="button" className="sp-secondary" onClick={() => setReport(null)}>Cancel</button></div></form></section></div>}
  </main>;
}

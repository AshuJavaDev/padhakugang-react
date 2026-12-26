// Memory-only demo; resetting the page resets created requests.
const wait = () => new Promise((resolve) => setTimeout(resolve, 300));
const records = new Map();
let nextCode = 123456;
const candidates = [
  { candidateId: "c1", name: "Aarav", stageLabel: "College student", label: "GREAT", reasons: ["Same exam", "Free at similar times", "Study styles fit"], timeSlots: ["EVENING", "NIGHT"], level: "INTERMEDIATE", studyStyle: "DISCUSSION", temper: "CALM", routine: "Evening", weakText: "Polity revision", strongText: "History", about: "Likes daily revision.", mode: "INSTANT" },
  { candidateId: "c2", name: "Siya", stageLabel: "Class 12", ageLabel: "Under 18", label: "GOOD", reasons: ["Same exam", "Both like regular revision"], timeSlots: ["MORNING", "EVENING"], level: "BEGINNER", studyStyle: "ACCOUNTABILITY", temper: "DEPENDS", routine: "Morning", weakText: "Numericals", strongText: "Biology", about: "Looking for a kind study buddy.", mode: "MUTUAL" },
  { candidateId: "c3", name: "Kabir", stageLabel: "Graduate / Working / Other aspirant", label: "GREAT", reasons: ["Same exam", "Shared study hours"], timeSlots: ["EARLY", "NIGHT"], level: "ADVANCED", studyStyle: "SILENT", temper: "CALM", routine: "Early mornings", weakText: "Current affairs", strongText: "Maths", about: "Preparing with a weekly plan.", mode: "INSTANT" },
  { candidateId: "c4", name: "Anaya", stageLabel: "Class 11", ageLabel: "Under 18", label: "SOME", reasons: ["Same exam", "Some common free time"], timeSlots: ["AFTERNOON"], level: "BEGINNER", studyStyle: "FLEXIBLE", temper: "STRESSED_SOMETIMES", routine: "Afternoon", weakText: "Physics", strongText: "Chemistry", about: "Building consistency.", mode: "MUTUAL" },
  { candidateId: "c5", name: "Rohan", stageLabel: "College student", label: "GOOD", reasons: ["Same exam", "Similar learning level"], timeSlots: ["MIDDAY", "EVENING"], level: "INTERMEDIATE", studyStyle: "DISCUSSION", temper: "CALM", routine: "Varies", weakText: "Economy", strongText: "Reasoning", about: "Likes solving questions.", mode: "INSTANT" },
  { candidateId: "c6", name: "Meera", stageLabel: "Class 12", ageLabel: "Under 18", label: "GOOD", reasons: ["Same exam", "Shared evening hours"], timeSlots: ["EVENING"], level: "INTERMEDIATE", studyStyle: "DISCUSSION", temper: "CALM", routine: "Evening", weakText: "Organic Chemistry", strongText: "Botany", about: "Happy to exchange notes.", mode: "MUTUAL" },
  { candidateId: "c7", name: "Ishaan", stageLabel: "Graduate / Working / Other aspirant", label: "SOME", reasons: ["Same exam"], timeSlots: ["LATE"], level: "ADVANCED", studyStyle: "ACCOUNTABILITY", temper: "SHORT_TEMPERED", routine: "Night", weakText: "English", strongText: "Quant", about: "Likes focused sessions.", mode: "INSTANT" },
  { candidateId: "c8", name: "Tara", stageLabel: "Class 11", ageLabel: "Under 18", label: "CLOSEST", reasons: ["Same exam", "Closest available schedule"], timeSlots: ["MORNING"], level: "BEGINNER", studyStyle: "FLEXIBLE", temper: "DEPENDS", routine: "Morning", weakText: "Maths", strongText: "English", about: "Likes simple study plans.", mode: "MUTUAL" },
];
function fail(message) { throw new Error(message); }
function record(code) { const r = records.get(code); if (!r) fail("We couldn't find that code. Check and try again."); return r; }
function clone(v) { return JSON.parse(JSON.stringify(v)); }
function find(r, id) { const c = r.shortlist.find((item) => item.candidateId === id); if (!c) fail("Partner not found."); return c; }
function reveal(candidate) { return { state: "CONTACT_SHOWN", contactType: "TELEGRAM", contactValue: `@${candidate.name.toLowerCase()}_study` }; }
export async function createRequest(body) {
  await wait();
  if (!body?.confirmAccurate || !body?.roomId || !body?.name) fail("Please complete this field.");
  const code = `SP-${String(nextCode++).padStart(6, "0")}`;
  records.set(code, {
    code, status: "ACTIVE", roomId: body.roomId, name: body.name, selectionsLeft: 3,
    shortlist: candidates.map((c) => ({ ...clone(c), iSelected: false })), mySelections: [],
    selectedMe: [{ candidateId: "c6", name: "Meera", stageLabel: "Class 12", ageLabel: "Under 18", mode: "MUTUAL", state: "NEEDS_YOUR_YES", reasons: ["Same exam", "Shared study interests"] }], reports: [],
  });
  return { code };
}
export async function getRequest(code) { await wait(); const publicData = clone(record(code)); delete publicData.reports; return publicData; }
export async function selectPartner(code, candidateId) {
  await wait(); const r = record(code);
  if (r.status !== "ACTIVE" || r.selectionsLeft <= 0) fail("You've used all your picks for this request.");
  const c = find(r, candidateId);
  if (c.iSelected) fail("Already selected.");
  c.iSelected = true; r.selectionsLeft--;
  const alreadyChoseMe = r.selectedMe.some((item) => item.candidateId === candidateId && item.state === "NEEDS_YOUR_YES");
  const details = c.mode === "INSTANT" || alreadyChoseMe ? reveal(c) : { state: "WAITING_FOR_THEM" };
  if (alreadyChoseMe) Object.assign(r.selectedMe.find((item) => item.candidateId === candidateId), details);
  r.mySelections.push({ candidateId, name: c.name, mode: c.mode, ...details });
  return { ...details, selectionsLeft: r.selectionsLeft };
}
export async function acceptPartner(code, candidateId) {
  await wait(); const r = record(code);
  if (r.status !== "ACTIVE") fail("This request is no longer active.");
  const item = r.selectedMe.find((c) => c.candidateId === candidateId && c.state === "NEEDS_YOUR_YES");
  if (!item) fail("Request not found.");
  Object.assign(item, reveal(item));
  return clone(reveal(item));
}
export async function declinePartner(code, candidateId) {
  await wait(); const r = record(code);
  if (r.status !== "ACTIVE") fail("This request is no longer active.");
  const item = r.selectedMe.find((c) => c.candidateId === candidateId && c.state === "NEEDS_YOUR_YES");
  if (!item) fail("Request not found.");
  item.state = "YOU_DECLINED";
  return {};
}
export async function leavePool(code) { await wait(); record(code).status = "LEFT"; return { status: "LEFT" }; }
export async function reportPartner(code, candidateId, reason, note) {
  await wait(); const r = record(code);
  if (![...r.shortlist, ...r.selectedMe, ...r.mySelections].some((c) => c.candidateId === candidateId)) fail("Partner not found.");
  if (!["SPAM", "ABUSE", "FAKE", "UNSAFE", "OTHER"].includes(reason)) fail("Choose a reason.");
  if ((note || "").length > 300) fail("Note is too long.");
  r.reports.push({ candidateId, reason, note });
  for (const key of ["shortlist", "selectedMe", "mySelections"]) r[key] = r[key].filter((c) => c.candidateId !== candidateId);
  return {};
}

// Where the backend lives. ONE place for the whole frontend (deploy step).
// Laptop: nothing to set → http://localhost:8080
// Server build: set VITE_API_URL in .env.production (e.g. https://api.padhakugang.com) before `npm run build`.
export const API_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8080").replace(/\/$/, "");

// Page Pacer (timed reading of a PDF) is its own page; it opens in a new tab so a student stays in the room.
export const PAGE_PACER_URL = "https://ashujavadev.github.io/tools-lab/page-pacer/";

// Google Forms (in the padhakuganghq account). Shown on the About page.
export const MENTOR_FORM_URL = "https://forms.gle/DhXSYy6wf7xff3jG8";
export const FEEDBACK_FORM_URL = "https://forms.gle/8ZnE9jZsmso3Li857";

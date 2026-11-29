# CLAUDE.md — padhakugang-react (PadhakuGang frontend)

React 19 + Vite 8 + react-router-dom 7, plain CSS (no UI library). Live at padhakugang.com, backend at api.padhakugang.com. THIS REPO IS PUBLIC ON GITHUB.

## Who I work with
- Ashu: self-taught developer, learning while building. Explain new concepts in plain everyday language first, then the code. Hinglish is fine.
- Label every code block FULL FILE REPLACE or PARTIAL EDIT; after editing, say in one or two lines what changed.

## Hard rules
- PUBLIC repo: never add secrets, private emails, server details, test credentials or any matching/ranking formula or weights. The frontend only shows labels and reasons from the API.
- Links: internal links use react-router <Link>; external/tel:/mailto: links are written as React.createElement("a", {...}) (Ashu's chat editor strips literal <a href> tags when copying).
- Backend address only through src/config.js (API_URL from VITE_API_URL).
- Room ids in src/rooms.js must stay in sync with the backend RoomCatalog.java.
- Mobile first: test at 360 px width, buttons ≥ 40 px, no sideways scroll.
- No new npm packages without asking. No dangerouslySetInnerHTML.
- Do NOT commit, push or deploy unless Ashu asks.

## Run and deploy
- Local: `npm run dev` → http://localhost:5173/studyroom and /admin (backend on :8080 must be running).
- Build check: `npm run build`.
- Deploy (only when asked): `powershell -ExecutionPolicy Bypass -File .\deploy-frontend.ps1` (VPN off).
- Smoke test (local backend only, never the live site): `node smoke-test/smoke.mjs`.

## Work from ChatGPT
- Drafts from ChatGPT live in C:\Users\hp\Downloads\PadhakuGang\ChatGPT drafts\from-chatgpt. Review them against the real API and our rules before bringing anything into src/.

## Session handoff (memory lives in the claude.ai Padhakugang project chat, not here)
- At the END of every session (or when Ashu says "wrap up"), append a short entry to docs/session-log.md in this repo (it is git-ignored here because this repo is PUBLIC — never remove that ignore line): date + time, what changed (files, endpoints, tables), commits made (hash + message), tests run and results, anything deployed, open items / next step, and any real bug story (root cause + fix). Plain bullet points, no secrets.
- The claude.ai project chat reads this log (and git log) at its wrap-up and updates the long-term memory, state.md, master.md, system map, CV log and bug log. Don't try to write those here.

## Commit reminders (Ashu asked for this — keep it SIMPLE)
- When a piece of work is finished AND tested, say plainly: "✅ Good time to commit" (or "⏸ Don't commit yet — <one-line reason>").
- Then give the commands as separate copy-paste blocks, one per block, with a ready commit message:
  `git add -A`  →  `git commit -m "<message>"`  →  `git push`
- No quizzes, no long explanations — Ashu copy-pastes. Mention a problem only if there is one (e.g. a secret file in git status).
- Remind once at session end if tested work is still uncommitted. Never commit or push without his yes.

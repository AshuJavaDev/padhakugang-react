import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Our private notes to the lawyer ("[REVIEW] ...") stay in the source file but never reach the public site.
const dropReviewNotes = {
  name: 'drop-review-notes',
  enforce: 'pre',
  transform(code, id) {
    if (!id.replaceAll('\\', '/').includes('/content/infoPages')) return null
    const clean = code.replace(/^\s*\{ type: "paragraph", text: "\[REVIEW\].*\},?[ \t]*\r?$/gm, '')
    if (clean.includes('"[REVIEW]')) this.error('A [REVIEW] note is written in a new way and would be published.')
    return { code: clean, map: null }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [dropReviewNotes, react()],
  define: {
    global: 'window',
  },
})

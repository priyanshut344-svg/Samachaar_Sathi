# Samachaar Saathi (समाचार साथी)

1. `npm install`
2. Put your key in `.env.local` as `NEWSDATA_API_KEY=...` (already created; never commit it — `.gitignore` covers it).
3. `npm run dev` → http://localhost:3000

Deploying (e.g. Vercel): add `NEWSDATA_API_KEY` as an environment variable in the project settings.

API-credit saving: server responses are cached for 15 minutes, the browser reuses results for 10 minutes, and homepage sections load only when scrolled into view.
Change `LANGUAGES` in `lib/news.js` (e.g. `'en,hi'`) to include Hindi stories.

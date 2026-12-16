# Nakshatra Homes website

Static website for **nakshatrahomes.com** (premium 3 BHK residences). No build step.

| Path | What it is |
| --- | --- |
| `index.html` | Main page (inline CSS and JS) |
| `extra.css`, `hero.js` | Later design changes, mobile app-style UX, media hooks |
| `gallery.js` | Room-by-room gallery (26 interior photos) |
| `chat.js`, `chat.css` | Chatbot, lead capture, WhatsApp hand-off |
| `brochure.js` | Brochure PDF built in the browser |
| `admin.html` | Leads admin portal (`/admin`) |
| `privacy.html`, `terms.html`, `disclaimer.html` | Legal pages |
| `img/` | Site photos |
| `apps-script/Code.gs` | Google Apps Script backend that saves leads to the Google Sheet (set the admin password before deploying it) |

Large media (HD hero photos, hero reel, walkthrough film, clips) is served from the Vercel Blob store `nakshatra-media`.

## Deploy
Connected to the Vercel project `nakshatra-homes`. Every push to `main` deploys to production.

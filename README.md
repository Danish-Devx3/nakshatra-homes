# Nakshatra Homes

A responsive real-estate website for Nakshatra Homes, a premium residential project in Mandi on the Delhi-Gurugram Road.

**Live site:** https://nakshatrahomes.com/

## Features

- Responsive project presentation for desktop and mobile
- 360-degree virtual tour integration
- Photo galleries and interactive room-by-room imagery
- Project specifications, floor plan, amenities, and location details
- Home-loan EMI calculator
- Enquiry forms with phone and email validation
- Chatbot for price, plan, brochure, location, and site-visit enquiries
- PDF brochure generation directly in the browser
- Lead management through a private admin portal
- SEO metadata, structured project data, sitemap, and social sharing cards
- Cookie-free analytics hook that remains disabled until a GA4 measurement ID is configured

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- jsPDF for brochure downloads
- Google Apps Script as the lead API
- Google Sheets for lead storage
- Vercel for static hosting

No build step or framework runtime is required.

## Project Structure

```text
.
├── index.html          # Main project website
├── admin.html          # Lead-management portal
├── privacy.html        # Privacy policy
├── terms.html          # Terms of use
├── disclaimer.html     # Property disclaimer
├── site.css            # Main site styles
├── extra.css           # Additional component styles
├── chat.css            # Chatbot styles
├── site.js             # Page interactions and UI behavior
├── chat.js             # Lead capture and chatbot
├── gallery.js          # Gallery behavior
├── hero.js             # Hero and visual interactions
├── brochure.js         # Browser-generated PDF brochure
├── analytics.js        # Optional analytics event hook
├── img/                # Project images, videos, and social previews
├── sitemap.xml         # Search-engine sitemap
├── robots.txt          # Search crawler rules
└── vercel.json         # Vercel clean-URL configuration
```

## Local Development

Run the site from the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/.

The page can also be opened directly as an HTML file, but an HTTP server is recommended for consistent asset, iframe, and module behavior.

## Configuration

### Lead capture

The website submits leads to a Google Apps Script endpoint from `chat.js` and `admin.html`. Lead records are stored in the configured Google Sheet.

Before changing the integration:

1. Deploy or update the Google Apps Script web app.
2. Update `LEAD_API` in `chat.js` and `admin.html`.
3. Update `SHEET_URL` in `admin.html` if the destination sheet changes.
4. Use the script project's authentication and access controls that match the deployment's intended audience.

### Analytics

Analytics is disabled by default. To enable Google Analytics 4, set `GA4_ID` in `analytics.js` and update the analytics disclosure in `privacy.html`.

### Virtual tour

The 360-degree tour iframe URL and the full-screen tour link are configured in `index.html` and `chat.js`.

## Deployment

The repository is suitable for Vercel as a static project:

1. Import the repository in Vercel.
2. Use the repository root as the project directory.
3. Leave the framework preset and build command unset or set to a static configuration.
4. Deploy the `main` branch.

`vercel.json` enables clean URLs.

## Admin Portal

The lead-management interface is available at `/admin.html`. It supports:

- Search and filtering
- Lead status updates
- Internal notes
- CSV export
- Direct call and WhatsApp links
- Links to the configured lead spreadsheet

Keep the admin page and lead-sheet deployment access restricted. The admin credentials and the Google Apps Script integration must be managed outside this README.

# Northwind Consulting – React (JSX) + Firebase

UK PhD and visa-planning advisory site (React JSX + Firebase). Enquiries are saved to Firestore.

## Setup
1. Create a project at https://console.firebase.google.com and add a **Web app**.
2. Enable **Firestore Database**.
3. `cp .env.example .env` and fill in the web app config values.
4. Publish `firestore.rules` (Firebase console → Firestore → Rules, or `firebase deploy --only firestore:rules`).
5. `npm install && npm run dev`

## Optional
- Add docs to a `services` collection (`title`, `description`, `icon`, `order`) to control the Services section; defaults are shown otherwise.
- Deploy: `npm run build && firebase deploy --only hosting`.

## Structure
- `src/firebase.js` – Firebase init
- `src/pages` – Home
- `src/components` – Navbar, Hero, Services, About, Testimonials, ContactForm

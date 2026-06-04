# Learn with Lakhisha

Private one-on-one tutoring website (Next.js).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend (form → Google Sheet)

Submissions are saved as rows in a Google Sheet via Apps Script. **Setup:** see **[BACKEND.md](./BACKEND.md)**.

Quick start:

1. Create a sheet + deploy `google-apps-script/Code.gs` (steps in BACKEND.md).
2. Paste the web app URL into `.env.local` as `GOOGLE_SHEET_WEBHOOK_URL`.
3. Restart `npm run dev` and submit a test form.

## Build & production

```bash
npm run build
npm start
```

Deploy on [Vercel](https://vercel.com) and add `GOOGLE_SHEET_WEBHOOK_URL` (and optional `GOOGLE_SHEET_SECRET`) in Environment Variables.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server |
| `npm run dev:clean` | Delete `.next` cache, then dev |
| `npm run build` | Production build |
| `npm start` | Run production build |

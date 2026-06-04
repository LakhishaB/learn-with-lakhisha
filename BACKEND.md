# Backend setup (forms → Google Sheet)

Form submissions are saved as **new rows** in a Google Sheet. No Resend or email API required.

## 1. Create the Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) → **Blank spreadsheet**.
2. Name it e.g. `Learn with Lakhisha Inquiries`.
3. In **row 1**, add these headers:

   | A | B | C | D | E | F | G | H |
   |---|---|---|---|---|---|---|---|
   | Timestamp | Type | Name | Email | Phone | Grade | Subjects | Message |

## 2. Add the Apps Script

1. **Extensions** → **Apps Script**.
2. Delete any sample code and paste the contents of `google-apps-script/Code.gs` from this repo.
3. **Save** the project (name it e.g. `Form Webhook`).

## 3. Deploy as a web app

1. **Deploy** → **New deployment**.
2. Type: **Web app**.
3. **Execute as:** Me  
4. **Who has access:** Anyone  
5. Click **Deploy** → authorize with your Google account.
6. Copy the **Web app URL** (must end in `/exec`).

## 4. Configure `.env.local`

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
GOOGLE_SHEET_SECRET=
```

Paste your real deployment URL. Optionally set the same secret in `Code.gs` (`SHEET_SECRET`) and in `.env.local` to reduce spam.

## 5. Test locally

**Save `.env.local`** (`Cmd+S`), then verify the webhook:

```bash
npm run verify:sheets
```

You should see `✓ Google Sheet accepted the submission`. Check your spreadsheet for a new row.

Then start the site (restart if it was already running):

```bash
npm run dev
```

Submit a form on the site → another new row should appear. **Restart `npm run dev` after any change to `.env.local`.**

## 6. Deploy (Vercel)

Add the same variables in **Settings → Environment Variables**:

- `GOOGLE_SHEET_WEBHOOK_URL`
- `GOOGLE_SHEET_SECRET` (if used)

Redeploy after saving.

## API reference

- **Endpoint:** `POST /api/contact`
- **Body:** `type`, `name`, `email`, `message` (required); `phone`, `studentGrade`, `subjects` (optional)

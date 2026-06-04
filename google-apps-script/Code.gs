/**
 * Learn with Lakhisha — form submissions → Google Sheet
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "Learn with Lakhisha Inquiries")
 * 2. Row 1 headers: Timestamp | Type | Name | Email | Phone | Grade | Subjects | Message
 * 3. Extensions → Apps Script → paste this file → Save
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL (ends in /exec) into .env.local as GOOGLE_SHEET_WEBHOOK_URL
 * 6. Optional: set GOOGLE_SHEET_SECRET in .env.local and SHEET_SECRET below (same value)
 */

// Must match GOOGLE_SHEET_SECRET in .env.local (or leave both empty)
const SHEET_SECRET = "LakhishaForms2026-x7k9";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (SHEET_SECRET && data.secret !== SHEET_SECRET) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.type || "",
      data.name || "",
      data.email || "",
      data.phone || "",
      data.studentGrade || "",
      data.subjects || "",
      data.message || "",
    ]);

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ error: String(err) }, 500);
  }
}

function jsonResponse(obj, code) {
  const output = ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
  // Apps Script Web App doesn't set HTTP status codes; errors return JSON with error field
  return output;
}

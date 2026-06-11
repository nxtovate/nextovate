# Google Sheets Integration Setup

This project now sends every contact-form lead to Google Sheets using a Google Apps Script webhook.

## 1. Create your Google Sheet

Create a new Google Sheet and add this header row in row 1:

| Created At | Name | Phone | Email | Budget | Message | Status | Source | Lead ID |
|---|---|---|---|---|---|---|---|---|

Rename the sheet tab to:

```text
Leads
```

## 2. Open Apps Script

In Google Sheet:

```text
Extensions → Apps Script
```

Delete existing code and paste this:

```js
const SHEET_NAME = "Leads";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error(`Sheet tab '${SHEET_NAME}' not found`);
    }

    sheet.appendRow([
      data.createdAt || new Date().toISOString(),
      data.name || "",
      data.phone || "",
      data.email || "",
      data.budget || "",
      data.message || "",
      data.status || "New",
      data.source || "Portfolio Website",
      data.id || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 3. Deploy webhook

In Apps Script:

```text
Deploy → New deployment → Select type: Web app
```

Use these settings:

```text
Execute as: Me
Who has access: Anyone
```

Click **Deploy** and copy the Web App URL. It should look like:

```text
https://script.google.com/macros/s/xxxxxxxxxxxx/exec
```

## 4. Add URL to your project

Create a `.env.local` file in the project root:

```bash
GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

Restart your dev server:

```bash
npm run dev
```

## 5. Test

Submit the portfolio contact form. The lead will be saved in two places:

1. Local fallback file: `data/leads.json`
2. Your Google Sheet: `Leads` tab

## Important production note

On Vercel, local file storage is not permanent. Google Sheets will be your permanent lead storage. The local dashboard still shows local/demo leads, but every form submission will also go to Google Sheets when `GOOGLE_SHEETS_WEBHOOK_URL` is configured.

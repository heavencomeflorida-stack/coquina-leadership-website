# Google Sheet lead capture: setup (about 10 minutes)

Every contact message and finished assessment from coquinaleadership.com is saved
as a row in a Google Sheet (one tab each for Contact, Team Assessment and Leader
Assessment), and an email alert goes to info@coquinaleadership.com.

## Dan: create the sheet
1. Sign in to Google Drive with the Coquina Google Workspace account.
2. New → Google Sheets. Name it **Coquina Website Leads**.
3. Click **Extensions → Apps Script**.
4. Delete everything in the code box. Open `setup/google-sheet-script.gs` from this
   repository, copy all of it, and paste it in.
5. (Optional) Change `NOTIFY_EMAIL` near the top if alerts should go somewhere else.
6. Click the **Save** icon.
7. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `Coquina website`
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Click **Deploy**, then **Authorize access** and choose the Coquina account.
   Google warns "Google hasn't verified this app" because it's your own script:
   click **Advanced → Go to Coquina (unsafe)** → **Allow**.
9. Copy the **Web app URL** (it ends in `/exec`) and text it to Steve.

## Steve: connect the website
1. On GitHub, open `js/config.js` → pencil icon (Edit).
2. Paste the URL between the quotes: `SHEET_ENDPOINT: "https://script.google.com/macros/s/…/exec",`
3. Commit changes. Vercel updates the site in about a minute.

## Test
Send a message through the "Let's connect" form. Within a few seconds a row appears
on the **Contact** tab and an alert arrives by email. Then finish one assessment and
check its tab.

## If you edit the script later
Apps Script → **Deploy → Manage deployments** → pencil → Version: **New version** → Deploy.
The web app URL stays the same.

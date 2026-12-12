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

## Leader Assessment "With my team" (Coquina clients only)
- Private page: `https://www.coquinaleadership.com/leader-team` (not linked from the public site,
  hidden from search engines).
- **One code per client.** Reload the spreadsheet once after setup and a **Coquina** menu appears.
  Click **Coquina → New client code**, type the client's name, and copy the code it shows
  (like `COQ-7H3K-9PQ2`). Send the team leader the link and their code.
- Each code sets up **1 team** and works for **14 days**. It's tracked on the **Client Codes** tab:
  raise "Teams allowed" for a client with several teams, change "Expires", or set "Active" to
  **No** to switch a code off. A used-up code is useless if it's passed around.
- The leader sets up the team; everyone gets a private link by email. Each person rates
  themselves and every teammate. Once a person has rated themselves and 3+ peers have
  finished, they get their report by email; an updated one goes out when the whole team is done.
- Coquina gets a confidential copy (bcc to NOTIFY_EMAIL) only for people who opted in.
- Raw data: the **Teams**, **Members** and **Ratings** tabs of this sheet. Keep the sheet private.

## If you edit the script later
Apps Script → **Deploy → Manage deployments** → pencil → Version: **New version** → Deploy.
The web app URL stays the same.

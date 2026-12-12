/**
 * Coquina Leadership — website leads → Google Sheet
 *
 * Every "Let's connect" message and every finished Team or Leader Assessment
 * from coquinaleadership.com becomes a new row in this spreadsheet, on its own tab
 * (Contact, Team Assessment, Leader Assessment), and an email alert is sent.
 *
 * Setup: see setup/README-google-sheet.md in the website repository.
 */

// Who gets an email for each new lead. Separate several addresses with commas.
const NOTIFY_EMAIL = 'info@coquinaleadership.com';

// Tabs the website is allowed to write to.
const ALLOWED_TABS = ['Contact', 'Team Assessment', 'Leader Assessment'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const fields = data.fields || {};

    // Ignore spam bots that fill the hidden field.
    if (data.gotcha) return ok_();

    const tabName = ALLOWED_TABS.indexOf(data.type) >= 0 ? data.type : 'Contact';
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);

    // Header row: "Received" first, then every field name in the order the site sends them.
    let headers = sheet.getLastRow() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
      : [];
    if (headers.length === 0) {
      headers = ['Received'];
      sheet.getRange(1, 1).setValue('Received');
    }
    Object.keys(fields).forEach(function (key) {
      if (headers.indexOf(key) < 0) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key);
      }
    });
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold').setBackground('#0E4A52').setFontColor('#F6EFDF');
    sheet.setFrozenRows(1);

    const row = headers.map(function (h) {
      if (h === 'Received') return new Date();
      return clean_(fields[h]);
    });
    sheet.appendRow(row);

    // Email alert
    if (NOTIFY_EMAIL) {
      const lines = Object.keys(fields).map(function (k) { return k + ': ' + clean_(fields[k]); });
      const email = clean_(fields.Email);
      const message = {
        to: NOTIFY_EMAIL,
        subject: clean_(data.subject) || ('New ' + tabName + ' from coquinaleadership.com'),
        body: lines.join('\n') + '\n\nSaved to the "' + tabName + '" tab of ' + ss.getUrl()
      };
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) message.replyTo = email;
      MailApp.sendEmail(message);
    }
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the web app link in a browser to check it's running.
function doGet() {
  return ContentService.createTextOutput('Coquina lead capture is running.');
}

function clean_(value) {
  if (value === undefined || value === null) return '';
  let s = String(value).slice(0, 5000);
  // Stop spreadsheet formulas being injected through the form.
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

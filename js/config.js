// ─────────────────────────────────────────────────────────────
// Coquina Leadership — site settings
// ─────────────────────────────────────────────────────────────
//
// SHEET_ENDPOINT: the Google Sheet "web app" link that saves every contact
// message and finished assessment as a row (and emails an alert).
// Dan sets up the sheet (see setup/README-google-sheet.md) and sends Steve the link.
// Paste it between the quotes, save, and commit.
//
// While SHEET_ENDPOINT is empty, the contact form opens the visitor's own
// email app with their message addressed to CONTACT_EMAIL, so no inquiry is lost.
//
window.COQUINA = {
  SHEET_ENDPOINT: "https://script.google.com/macros/s/AKfycbxsgBVO-C87CjDpsJLnQItyq8hsmWDJQ_nX_gcZF7InXnf1QNLv0RZxX5Q2Hlq_Ito3Ng/exec",
  CONTACT_EMAIL: "info@coquinaleadership.com"
};

// Coquina Leadership — shared helpers
(function () {
  // Hide optional brand images (logo, shell pattern) until their files are added.
  document.querySelectorAll("img[data-optional]").forEach(function (img) {
    function hide() { img.style.display = "none"; }
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

// Send a record to the Google Sheet, or report "none" so the caller can fall back to email.
// type is the sheet tab: "Contact", "Team Assessment" or "Leader Assessment".
window.coquinaSend = function (subject, fields, type, gotcha) {
  var cfg = window.COQUINA || {};
  if (cfg.SHEET_ENDPOINT) {
    return fetch(cfg.SHEET_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ type: type || "Contact", subject: subject, fields: fields, gotcha: gotcha || "" })
    }).then(function () { return "sent"; });
  }
  return Promise.resolve("none");
};

window.coquinaMailto = function (subject, fields) {
  var cfg = window.COQUINA || {};
  var lines = Object.keys(fields).map(function (k) { return k + ": " + fields[k]; });
  var href = "mailto:" + cfg.CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(lines.join("\n"));
  window.location.href = href;
};

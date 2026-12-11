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

// Send a record to the form service, or fall back to the visitor's email app.
// Returns a promise that resolves to "sent" or "mailto".
window.coquinaSend = function (subject, fields) {
  var cfg = window.COQUINA || {};
  if (cfg.FORM_ENDPOINT) {
    var body = Object.assign({ _subject: subject }, fields);
    return fetch(cfg.FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) throw new Error("send failed");
      return "sent";
    });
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

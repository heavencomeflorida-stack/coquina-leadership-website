// Coquina Leader Assessment — "With my team" (for Coquina clients).
// Talks to the Google Sheet web app set in js/config.js (SHEET_ENDPOINT).
(function () {
  var LAYERS = [
    { name: "Grounded Leaders", tag: "The bedrock", qs: [
      "Leads from security, without needing the spotlight or the last word.",
      "Gives the team the credit for its achievements.",
      "Doesn’t compete with peers for position or recognition.",
      "Puts people ahead of outcomes, trusting that results will follow.",
      "Builds confidence in others through high belief and encouragement.",
      "Stays steady under pressure, so their mood doesn’t set the temperature of the room.",
      "Hands over real ownership instead of keeping every decision running through them.",
      "Is actively developing people who could one day lead alongside or beyond them.",
      "Seeks out feedback and coaching, and is visibly growing because of it.",
      "Holds to their values when a shortcut would be easier or more popular."] },
    { name: "Trust", tag: "What holds us together", qs: [
      "Admits mistakes and weaknesses openly.",
      "Asks for help when they need it.",
      "Assumes the best about others’ intentions.",
      "Takes a genuine interest in people beyond their role.",
      "Is the same person in private as in public."] },
    { name: "Healthy Conflict", tag: "The pressure that bonds", qs: [
      "Shares their real view, even when it is unpopular.",
      "Raises disagreement in the room, not afterward.",
      "Challenges ideas without attacking people.",
      "Genuinely welcomes others disagreeing with them.",
      "Addresses tension early rather than avoiding it."] },
    { name: "Vision", tag: "Where we’re headed", qs: [
      "Can clearly explain where the organization is going.",
      "Keeps their own team focused on the shared priorities.",
      "Makes decisions that line up with the vision.",
      "Helps others see how their work connects to the bigger picture.",
      "Fully backs team decisions, even ones they argued against."] },
    { name: "Collaboration", tag: "Many shells, one stone", qs: [
      "Shares information freely with other areas.",
      "Puts the team’s goals ahead of their own area’s.",
      "Invites input from other areas before deciding.",
      "Offers time and talent to help peers succeed.",
      "Builds bridges across departments."] },
    { name: "Accountability", tag: "Peers who raise the bar", qs: [
      "Respectfully calls out peers when standards slip.",
      "Follows through on commitments.",
      "Holds their own team to a high standard.",
      "Receives feedback with ownership, not excuses.",
      "Addresses underperformance with care rather than tolerating it."] },
    { name: "Outcomes", tag: "Getting it done", qs: [
      "Measures success by team results, not personal wins.",
      "Delivers on goals on time and to a high standard.",
      "Keeps attention on the few things that matter most.",
      "Learns from setbacks and adjusts quickly.",
      "Celebrates other people’s wins."] }
  ];
  var OFFS = [], TOTAL = 0;
  LAYERS.forEach(function (l) { OFFS.push(TOTAL); TOTAL += l.qs.length; });

  var cfg = window.COQUINA || {};
  var $ = function (id) { return document.getElementById(id); };
  var screens = ["s-welcome", "s-setup", "s-intro", "s-rate", "s-done", "s-msg"];
  function show(id, step) {
    screens.forEach(function (s) { $(s).hidden = s !== id; });
    document.querySelectorAll(".lt-steps li").forEach(function (li) {
      var n = +li.dataset.step;
      li.className = n < step ? "done" : n === step ? "now" : "";
    });
    window.scrollTo(0, 0);
  }
  function message(title, text) { $("m-title").textContent = title; $("m-text").textContent = text; show("s-msg", 0); }
  function err(id, text) { var e = $(id); e.textContent = text || ""; e.hidden = !text; }

  function api(body) {
    if (!cfg.SHEET_ENDPOINT) return Promise.reject(new Error("off"));
    return fetch(cfg.SHEET_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); });
  }
  var OFF = "The team version switches on once our Google Sheet is connected. Please check back soon, or email info@coquinaleadership.com.";
  var NET = "We couldn’t reach our server. Please check your connection and try again.";

  // ───────── 1 · welcome ─────────
  function welcome() {
    show("s-welcome", 1);
    var check = function () { $("w-begin").disabled = !($("w-agree").checked && $("w-code").value.trim()); };
    ["w-agree", "w-code"].forEach(function (id) { $(id).addEventListener("input", check); $(id).addEventListener("change", check); });
    $("w-begin").addEventListener("click", function () {
      if (!cfg.SHEET_ENDPOINT) return err("w-err", OFF);
      err("w-err", ""); setup();
    });
  }

  // ───────── 2 · setup ─────────
  var team = [];
  function setup() {
    show("s-setup", 2);
    if (!team.length) for (var i = 0; i < 6; i++) team.push({ name: "", email: "" });
    renderRows();
  }
  function renderRows() {
    $("t-n").textContent = team.length;
    $("t-minus").disabled = team.length <= 4;
    $("t-plus").disabled = team.length >= 15;
    $("t-rows").innerHTML = '<div class="lt-row head"><span></span><span>Name</span><span>Email for their private link</span></div>' +
      team.map(function (p, i) {
        return '<div class="lt-row"><span class="n">' + (i + 1) + '</span>' +
          '<input class="input" data-i="' + i + '" data-f="name" aria-label="Name ' + (i + 1) + '" placeholder="' + (i ? "Name" : "Your name") + '">' +
          '<input class="input" data-i="' + i + '" data-f="email" type="email" aria-label="Email ' + (i + 1) + '" placeholder="' + (i ? "Email" : "Your email") + '">' +
          (i ? "" : '<em class="you">You</em>') + '</div>';
      }).join("");
    $("t-rows").querySelectorAll("input").forEach(function (inp) {
      inp.value = team[inp.dataset.i][inp.dataset.f];
      inp.addEventListener("input", function () { team[inp.dataset.i][inp.dataset.f] = inp.value; });
    });
  }
  $("t-minus").addEventListener("click", function () { if (team.length > 4) { team.pop(); renderRows(); } });
  $("t-plus").addEventListener("click", function () { if (team.length < 15) { team.push({ name: "", email: "" }); renderRows(); } });
  $("t-back").addEventListener("click", function () { show("s-welcome", 1); });
  $("t-send").addEventListener("click", function () {
    var bad = team.some(function (p) { return !p.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim()); });
    if (bad) return err("t-err", "Please add a name and a valid email for every person.");
    var emails = team.map(function (p) { return p.email.trim().toLowerCase(); });
    if (emails.some(function (e, i) { return emails.indexOf(e) !== i; })) return err("t-err", "Each person needs their own email address.");
    err("t-err", "");
    var btn = $("t-send"); btn.disabled = true; btn.textContent = "Sending…";
    api({ action: "createTeam", code: $("w-code").value.trim(), agreed: true, share: $("w-share").checked,
      organization: $("t-org").value.trim(), members: team.map(function (p) { return { name: p.name.trim(), email: p.email.trim() }; }) })
      .then(function (r) {
        if (!r.ok) { err("t-err", r.error); btn.disabled = false; btn.textContent = "Send invitations →"; return; }
        location.href = location.pathname + "?t=" + encodeURIComponent(r.token) + "&new=1";
      })
      .catch(function () { err("t-err", NET); btn.disabled = false; btn.textContent = "Send invitations →"; });
  });

  // ───────── invited / returning person ─────────
  var token = new URLSearchParams(location.search).get("t");
  var me, members = [], cols = [], ans = {}, layer = 0, phoneQ = 0, KEY;

  function load() {
    message("One moment…", "Loading your team.");
    if (!cfg.SHEET_ENDPOINT) return message("Not switched on yet", OFF);
    api({ action: "team", token: token }).then(function (r) {
      if (!r.ok) return message("This link isn’t working", r.error);
      me = r.me; members = r.members;
      if (me.submitted) return done(null, r.done, r.total);
      KEY = "coq-team-" + token;
      try { ans = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { ans = {}; }
      members.forEach(function (m) { if (!Array.isArray(ans[m.id]) || ans[m.id].length !== TOTAL) ans[m.id] = new Array(TOTAL).fill(null); });
      // Me first, then teammates shuffled in an order that's fixed for this person.
      var seed = 0; for (var i = 0; i < token.length; i++) seed = (seed * 31 + token.charCodeAt(i)) >>> 0;
      var rand = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      var others = members.filter(function (m) { return m.id !== me.id; });
      for (var j = others.length - 1; j > 0; j--) { var k = Math.floor(rand() * (j + 1)); var t = others[j]; others[j] = others[k]; others[k] = t; }
      cols = [{ id: me.id, name: "Me" }].concat(others.map(function (m) { return { id: m.id, name: m.name.split(" ")[0] }; }));
      if (me.isLeader) return startRating();
      $("i-name").textContent = me.name.split(" ")[0];
      $("i-kicker").textContent = "Leader Assessment · " + r.total + " people";
      $("i-text").textContent = (r.leader ? r.leader + " has invited you" : "You’re invited") + " to rate yourself and your " + (r.total - 1) +
        " teammates on 40 short statements across the seven layers of the Coquina Model.";
      if (me.agreed) { $("i-agree").checked = true; $("i-agree-row").hidden = true; }
      var chk = function () { $("i-start").disabled = !$("i-agree").checked; };
      $("i-agree").addEventListener("change", chk); chk();
      $("i-start").addEventListener("click", startRating);
      show("s-intro", 2);
    }).catch(function () { message("We couldn’t load your team", NET); });
  }

  // ───────── 3 · rating ─────────
  var phone = window.matchMedia("(max-width: 760px)");
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} }
  function filled(q) { return cols.every(function (c) { return ans[c.id][q] !== null; }); }
  function layerDone(li) { var n = 0; for (var q = OFFS[li]; q < OFFS[li] + LAYERS[li].qs.length; q++) if (filled(q)) n++; return n; }
  function allDone() { for (var q = 0; q < TOTAL; q++) if (!filled(q)) return false; return true; }

  function startRating() {
    show("s-rate", 3);
    $("r-with").textContent = "Taking it with your team (" + members.length + ")";
    var first = 0; for (var q = 0; q < TOTAL; q++) if (!filled(q)) { first = q; break; }
    for (var li = 0; li < LAYERS.length; li++) if (first < OFFS[li] + LAYERS[li].qs.length) { layer = li; break; }
    phoneQ = first;
    render();
  }
  phone.addEventListener("change", function () { if (!$("s-rate").hidden) render(); });

  function render() {
    closePop();
    $("r-layers").innerHTML = LAYERS.map(function (l, i) {
      var d = layerDone(i), n = l.qs.length;
      return '<li><button type="button" data-l="' + i + '" class="' + (i === layer ? "now " : "") + (d === n ? "full" : "") + '">' +
        '<span class="num">0' + (i + 1) + '</span><span class="nm">' + l.name + '</span><span class="ct">' + d + "/" + n + "</span></button></li>";
    }).join("");
    $("r-layers").querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { layer = +b.dataset.l; phoneQ = OFFS[layer]; render(); });
    });
    if (phone.matches) { $("r-grid").hidden = true; $("r-phone").hidden = false; renderPhone(); }
    else { $("r-phone").hidden = true; $("r-grid").hidden = false; renderGrid(); }
    var lastLayer = layer === LAYERS.length - 1, lastQ = phoneQ === TOTAL - 1;
    var atEnd = phone.matches ? lastQ : lastLayer;
    $("r-back").disabled = phone.matches ? phoneQ === 0 : layer === 0;
    $("r-next").textContent = atEnd ? "Submit my answers" : phone.matches ? "Next statement →" : "Next: 0" + (layer + 2) + " " + LAYERS[layer + 1].name + " →";
    $("r-next").disabled = atEnd && !allDone();
  }

  function cellText(v) { return v === null ? "–" : v === 0 ? "✕" : String(v); }

  function renderGrid() {
    var l = LAYERS[layer];
    $("r-kicker").textContent = "Statement " + (OFFS[layer] + 1) + "–" + (OFFS[layer] + l.qs.length) + " of " + TOTAL;
    $("r-title").innerHTML = '<span class="ln">0' + (layer + 1) + '</span> ' + l.name + ' <em>' + l.tag + ' · This leader…</em>';
    var h = '<table class="grid"><thead><tr><th class="st">This leader…</th>' +
      cols.map(function (c) { return '<th>' + esc(c.name) + "</th>"; }).join("") + "</tr></thead><tbody>";
    l.qs.forEach(function (s, i) {
      var q = OFFS[layer] + i;
      h += '<tr><th class="st" scope="row"><span class="qn">' + (q + 1) + "</span>" + s + "</th>" +
        cols.map(function (c, ci) {
          var v = ans[c.id][q];
          return '<td><button type="button" class="cell' + (v === null ? "" : v === 0 ? " ns" : " on") + '" data-q="' + q + '" data-c="' + ci + '" aria-label="' +
            esc(c.name) + ", statement " + (q + 1) + ": " + (v === null ? "not rated" : v === 0 ? "haven’t seen this" : v + " of 5") + '">' + cellText(v) + "</button></td>";
        }).join("") + "</tr>";
    });
    $("r-grid").innerHTML = h + "</tbody></table>";
    $("r-grid").querySelectorAll(".cell").forEach(function (b) {
      b.addEventListener("click", function (e) { e.stopPropagation(); openPop(b); });
      b.addEventListener("keydown", function (e) {
        var k = e.key.toLowerCase();
        if ((k >= "1" && k <= "5") || k === "x" || k === "0") { e.preventDefault(); setCell(+b.dataset.q, +b.dataset.c, k === "x" || k === "0" ? 0 : +k, true); }
      });
    });
  }

  function setCell(q, ci, v, advance) {
    var c = cols[ci];
    if (v === 0 && c.id === me.id) return;   // you always rate yourself
    ans[c.id][q] = v; save(); render();
    var nq = q, nc = ci + 1;
    if (nc >= cols.length) { nc = 0; nq = q + 1; }
    var next = $("r-grid").querySelector('.cell[data-q="' + (advance ? nq : q) + '"][data-c="' + (advance ? nc : ci) + '"]');
    if (next) next.focus();
  }

  var popFor = null;
  function openPop(btn) {
    var q = +btn.dataset.q, ci = +btn.dataset.c, isMe = cols[ci].id === me.id;
    var pop = $("pop");
    pop.innerHTML = '<span class="who">' + esc(cols[ci].name) + "</span>" +
      [1, 2, 3, 4, 5].map(function (v) { return '<button type="button" data-v="' + v + '">' + v + "</button>"; }).join("") +
      (isMe ? "" : '<button type="button" data-v="0" class="x">✕ I haven’t seen this</button>');
    var r = btn.getBoundingClientRect();
    pop.hidden = false;
    var w = pop.offsetWidth;
    pop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + window.scrollX + "px";
    pop.style.top = r.bottom + 6 + window.scrollY + "px";
    popFor = btn;
    pop.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function (e) { e.stopPropagation(); setCell(q, ci, +b.dataset.v, true); });
    });
    pop.querySelector("button").focus();
  }
  function closePop() { $("pop").hidden = true; popFor = null; }
  document.addEventListener("click", function (e) { if (!$("pop").hidden && !$("pop").contains(e.target)) closePop(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popFor) { var b = popFor; closePop(); b.focus(); } });

  function renderPhone() {
    var q = phoneQ, li = 0;
    for (var i = 0; i < LAYERS.length; i++) if (q >= OFFS[i]) li = i;
    layer = li;
    var l = LAYERS[li];
    $("r-kicker").textContent = (q + 1) + " / " + TOTAL + " · 0" + (li + 1) + " " + l.name;
    $("r-title").textContent = "This leader " + l.qs[q - OFFS[li]].charAt(0).toLowerCase() + l.qs[q - OFFS[li]].slice(1);
    $("r-phone").innerHTML = '<p class="scale">1 Rarely · 3 Sometimes · 5 Consistently</p>' + cols.map(function (c, ci) {
      var v = ans[c.id][q], isMe = c.id === me.id;
      return '<div class="prow"><span class="pn">' + esc(c.name) + '</span><div class="pbtns">' +
        [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-c="' + ci + '" data-v="' + n + '" aria-pressed="' + (v === n) + '" aria-label="' + esc(c.name) + ": " + n + '">' + n + "</button>"; }).join("") +
        (isMe ? '<span class="xs"></span>' : '<button type="button" class="x" data-c="' + ci + '" data-v="0" aria-pressed="' + (v === 0) + '" aria-label="' + esc(c.name) + ': haven’t seen this">✕</button>') +
        "</div></div>";
    }).join("");
    $("r-phone").querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { ans[cols[+b.dataset.c].id][q] = +b.dataset.v; save(); render(); });
    });
  }

  $("r-back").addEventListener("click", function () {
    if (phone.matches) { if (phoneQ > 0) phoneQ--; } else if (layer > 0) { layer--; phoneQ = OFFS[layer]; }
    render(); window.scrollTo(0, 0);
  });
  $("r-next").addEventListener("click", function () {
    var atEnd = phone.matches ? phoneQ === TOTAL - 1 : layer === LAYERS.length - 1;
    if (!atEnd) {
      if (phone.matches) phoneQ++; else { layer++; phoneQ = OFFS[layer]; }
      render(); window.scrollTo(0, 0); return;
    }
    if (!allDone()) return err("r-err", "Please rate every statement for every person. Unfinished layers show fewer than all ticks on the left.");
    err("r-err", "");
    var btn = $("r-next"); btn.disabled = true; btn.textContent = "Submitting…";
    var share = $("i-share") ? $("i-share").checked : false;
    api({ action: "submitRatings", token: token, agreed: true, share: me.isLeader ? undefined : share, ratings: ans })
      .then(function (r) {
        if (!r.ok) { err("r-err", r.error); btn.disabled = false; btn.textContent = "Submit my answers"; return; }
        try { localStorage.removeItem(KEY); } catch (e) {}
        done(ans[me.id], r.done, r.total);
      })
      .catch(function () { err("r-err", NET); btn.disabled = false; btn.textContent = "Submit my answers"; });
  });

  // ───────── 4 · done ─────────
  function done(self, n, total) {
    show("s-done", 4);
    $("d-text").textContent = n + " of " + total + " people on your team have finished.";
    $("d-next").textContent = "Your report, with how your teammates see you combined, arrives by email once you and at least 3 teammates have finished. If more teammates finish afterwards, you’ll get an updated report when the whole team is done.";
    if (!self) { $("d-list").innerHTML = '<p class="txt">You’ve already submitted your answers. Your report will come by email.</p>'; return; }
    $("d-list").innerHTML = '<h3 class="lt-sub">How you rated yourself</h3>' + LAYERS.map(function (l, i) {
      var v = self.slice(OFFS[i], OFFS[i] + l.qs.length), avg = Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length * 10) / 10;
      var color = avg >= 4 ? "#2F6B4F" : avg >= 3 ? "#0E4A52" : "#C9925A";
      return '<div class="score-row"><div class="score-top"><span class="layer">' + l.name + '</span><span class="val"><strong>' + avg.toFixed(1) + " / 5</strong></span></div>" +
        '<div class="bar"><div style="width:' + avg * 20 + "%;background:" + color + '"></div></div></div>';
    }).reverse().join("");
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  if (token) load(); else welcome();
})();

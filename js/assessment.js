// Coquina Leadership — assessment engine shared by the Team and Leader assessments.
// Each page defines window.ASSESSMENT before loading this file.
(function () {
  var A = window.ASSESSMENT;
  var OFFS = []; var TOTAL = 0;
  A.layers.forEach(function (l) { OFFS.push(TOTAL); TOTAL += l.qs.length; });
  var AVG = A.scoring === "average";
  var state = { step: "gate", page: 0, role: A.roles ? A.roles[0].key : null, answers: {}, words: {} };
  var $ = function (id) { return document.getElementById(id); };

  var steps = { gate: $("step-gate"), quiz: $("step-quiz"), words: $("step-words"), results: $("step-results") };
  function show(step) {
    state.step = step;
    Object.keys(steps).forEach(function (k) { if (steps[k]) steps[k].hidden = k !== step; });
    window.scrollTo(0, 0);
    if (step === "quiz") renderQuiz();
    if (step === "words") renderWords();
    if (step === "results") renderResults();
  }

  // ---------- Gate ----------
  var nameEl = $("a-name"), emailEl = $("a-email"), orgEl = $("a-org"), startBtn = $("a-start");
  function gateReady() { return /.+@.+\..+/.test(emailEl.value); }
  [nameEl, emailEl, orgEl].forEach(function (el) { el.addEventListener("input", function () { startBtn.disabled = !gateReady(); }); });
  document.querySelectorAll("[data-role]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.role = b.getAttribute("data-role");
      document.querySelectorAll("[data-role]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    });
  });
  startBtn.addEventListener("click", function () { if (gateReady()) { state.page = 0; show("quiz"); } });

  // ---------- Quiz ----------
  var answered = function () { return Object.keys(state.answers).length; };
  function renderQuiz() {
    var p = state.page, layer = A.layers[p];
    $("q-kicker").textContent = "Layer " + (p + 1) + " of " + A.layers.length + " · " + answered() + " of " + TOTAL + " answered";
    $("q-title").innerHTML = "";
    $("q-title").appendChild(document.createTextNode(layer.name + " "));
    var em = document.createElement("em"); em.textContent = layer.tagline; $("q-title").appendChild(em);
    $("q-progress").style.width = Math.round(answered() / TOTAL * 100) + "%";
    var list = $("q-list"); list.innerHTML = "";
    layer.qs.forEach(function (text, i) {
      var n = OFFS[p] + i + 1;
      var fs = document.createElement("fieldset"); fs.className = "q";
      var lg = document.createElement("legend");
      lg.innerHTML = '<span class="n"></span><span class="s"></span>';
      lg.querySelector(".n").textContent = n;
      lg.querySelector(".s").textContent = text;
      fs.appendChild(lg);
      var sc = document.createElement("div"); sc.className = "scale";
      sc.innerHTML = '<span class="end">Rarely</span>';
      [1, 2, 3, 4, 5].forEach(function (v) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "dot"; b.textContent = v;
        b.setAttribute("aria-label", "Statement " + n + ": " + v + " of 5");
        b.setAttribute("aria-pressed", state.answers[n] === v ? "true" : "false");
        b.addEventListener("click", function () { state.answers[n] = v; renderQuiz(); });
        sc.appendChild(b);
      });
      var end = document.createElement("span"); end.className = "end"; end.textContent = "Consistently"; sc.appendChild(end);
      fs.appendChild(sc);
      list.appendChild(fs);
    });
    var pageDone = layer.qs.every(function (_, i) { return state.answers[OFFS[p] + i + 1]; });
    var last = p === A.layers.length - 1;
    $("q-back").disabled = p === 0;
    $("q-next").hidden = last;
    $("q-next").disabled = !pageDone;
    $("q-finish").hidden = !last;
    $("q-finish").disabled = answered() < TOTAL;
  }
  $("q-back").addEventListener("click", function () { if (state.page > 0) { state.page--; renderQuiz(); window.scrollTo(0, 0); } });
  $("q-next").addEventListener("click", function () { state.page++; renderQuiz(); window.scrollTo(0, 0); });
  $("q-finish").addEventListener("click", function () { show(A.prompts ? "words" : "results"); });

  // ---------- Own words (optional) ----------
  function renderWords() {
    var list = $("w-list"); if (!list) return; list.innerHTML = "";
    A.prompts.forEach(function (q, i) {
      var id = "w" + i;
      var box = document.createElement("div"); box.className = "prompt";
      var lb = document.createElement("label"); lb.setAttribute("for", id); lb.textContent = q;
      var ta = document.createElement("textarea"); ta.className = "input"; ta.id = id; ta.rows = 3; ta.value = state.words[q] || "";
      ta.addEventListener("input", function () { state.words[q] = ta.value; });
      box.appendChild(lb); box.appendChild(ta); list.appendChild(box);
    });
  }
  if ($("w-back")) $("w-back").addEventListener("click", function () { state.page = A.layers.length - 1; show("quiz"); });
  if ($("w-done")) $("w-done").addEventListener("click", function () { show("results"); });

  // ---------- Results ----------
  // Bands work on the layer average (1–5): 4.0+ Solid stone, 3.0–3.9 Holding, below 3.0 a crack.
  // For a 5-statement layer that is the same as totals of 20–25, 15–19 and 14 or under.
  function band(avg) { return avg >= 4 ? "Solid stone" : avg >= 3 ? "Holding" : "A crack in the foundation"; }
  function label(r) { return AVG ? r.avg.toFixed(1) + " / 5" : r.sum + " / " + (r.n * 5); }
  function renderResults() {
    var scores = A.layers.map(function (l, li) {
      var sum = 0; for (var i = 1; i <= l.qs.length; i++) sum += state.answers[OFFS[li] + i] || 0;
      return { name: l.name, sum: sum, n: l.qs.length, avg: Math.round(sum / l.qs.length * 10) / 10 };
    });
    var first = nameEl.value.trim();
    $("r-greeting").textContent = first ? "Thanks, " + first + "." : "Thank you.";
    var list = $("r-list"); list.innerHTML = "";
    scores.slice().reverse().forEach(function (r) {
      var color = r.avg >= 4 ? "#2F6B4F" : r.avg >= 3 ? "#0E4A52" : "#C9925A";
      var row = document.createElement("div"); row.className = "score-row";
      row.innerHTML = '<div class="score-top"><span class="layer"></span><span class="val"><strong></strong> · <span class="b"></span></span></div><div class="bar"><div></div></div>';
      row.querySelector(".layer").textContent = r.name;
      row.querySelector("strong").textContent = label(r);
      row.querySelector(".b").textContent = band(r.avg);
      var fill = row.querySelector(".bar > div"); fill.style.width = (r.avg * 20) + "%"; fill.style.background = color;
      list.appendChild(row);
    });
    var strongest = scores[0], growth = scores[0];
    scores.forEach(function (r) { if (r.avg > strongest.avg) strongest = r; if (r.avg < growth.avg) growth = r; });
    renderGuide(scores);
    $("r-strong").textContent = strongest.name + " · " + label(strongest);
    $("r-grow").textContent = growth.name + " · " + label(growth);

    // Send a copy of the results to Coquina (only once a form service is set up).
    var fields = {
      Name: first || "(not given)",
      Email: emailEl.value.trim(),
      Organization: orgEl.value.trim() || "(not given)"
    };
    if (A.roles) fields.Role = (A.roles.filter(function (r) { return r.key === state.role; })[0] || {}).label || "";
    scores.forEach(function (r) { fields[r.name] = label(r) + " (" + band(r.avg) + ")"; });
    Object.keys(state.words).forEach(function (q) { if (state.words[q].trim()) fields[q] = state.words[q].trim(); });
    var shareBox = $("a-share");
    if (!state.sent && (!shareBox || shareBox.checked)) {
      state.sent = true;
      coquinaSend(A.title + " results: " + (first || emailEl.value.trim()), fields, A.title).catch(function () {});
    }
  }
  // "When to bring in a guide": flags the signs the person's own scores show.
  function renderGuide(scores) {
    var box = $("r-guide"); if (!box || !A.guide) return;
    var G = A.guide, flagged = 0;
    var named = G.items.filter(function (x) { return x.layer; }).map(function (x) { return x.layer; });
    var html = G.items.map(function (it) {
      var hit = false;
      if (it.below !== undefined) {
        hit = it.layer
          ? scores.some(function (r) { return r.name === it.layer && r.avg < it.below; })
          : scores.some(function (r) { return r.avg < it.below && named.indexOf(r.name) < 0; });
      }
      if (hit) flagged++;
      return '<li class="' + (hit ? "hit" : "") + '"><span class="g-txt"></span>' + (hit ? '<span class="g-flag">Your scores show this</span>' : "") + "</li>";
    }).join("");
    box.innerHTML = '<div class="g-head"><h2 id="g-title"></h2><p class="g-intro"></p></div><ul class="g-list">' + html +
      '</ul><div class="g-foot"><p class="g-close"></p><a class="btn btn-teal" href="index.html#connect">Start a conversation</a></div>';
    box.querySelector("#g-title").textContent = G.title;
    box.querySelector(".g-intro").textContent = flagged
      ? G.intro + " Your scores already show " + (flagged === 1 ? "one of them." : flagged + " of them.")
      : G.intro;
    box.querySelectorAll(".g-txt").forEach(function (el, i) { el.textContent = G.items[i].t; });
    box.querySelector(".g-close").textContent = G.close;
    box.hidden = false;
  }

  $("r-retake").addEventListener("click", function () { state.answers = {}; state.words = {}; state.sent = false; state.page = 0; show("quiz"); });
  if ($("r-print")) $("r-print").addEventListener("click", function () { window.print(); });
  var copyBtn = $("r-copy");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var url = location.href.split("#")[0];
    var done = function () { $("r-copied").hidden = false; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); });
    else window.prompt("Copy this link:", url);
  });

  show("gate");
})();

// Shared pieces for the Team and Leader Assessments (Dan's design).
window.DAN = (function () {
  var C = {
    teal: "#0E4A52", harbor: "#0A393F", cream: "#F6EFDF", paper: "#FAF5EC", stone: "#D2BC92",
    sand: "#EEE1C9", gold: "#E9D3B4", sun: "#D4AE6A", copper: "#C9925A", copperT: "#8A5A2B",
    ink: "#1F2A2E", muted: "#56656A", line: "#E6DCCB", green: "#2F6B4F", mint: "#E4F1EA"
  };
  var SERIF = "Lora, Georgia, serif";
  var S = {
    eyebrow: "font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: " + C.copperT,
    eyebrow16: "font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: " + C.copperT,
    h2: "margin: 0; font-family: " + SERIF + "; font-size: 30px; line-height: 36px; font-weight: 500; color: " + C.teal,
    num: "font-family: Inter, sans-serif; font-size: 13px; font-weight: 600; color: " + C.copperT + "; margin-right: 10px",
    em: "font-style: italic; color: " + C.copperT,
    body: "margin: 0; font-size: 16px; line-height: 26px; color: " + C.ink,
    lead: "margin: 0; font-family: " + SERIF + "; font-size: 19px; line-height: 30px; color: " + C.ink,
    small: "margin: 0; font-size: 13px; line-height: 20px; color: " + C.muted,
    section: "display: flex; flex-direction: column; gap: 16px; border-top: 1px solid " + C.line + "; padding-top: 36px",
    input: "font: inherit; font-size: 16px; padding: 14px 16px; border-radius: 8px; border: 1px solid " + C.stone + "; background: " + C.paper + "; color: " + C.ink + "; box-sizing: border-box; width: 100%",
    label: "font-size: 14px; font-weight: 600; color: " + C.ink,
    btnTeal: "font: inherit; font-size: 16px; font-weight: 600; padding: 16px 28px; border-radius: 999px; border: none; background: " + C.teal + "; color: " + C.cream + "; cursor: pointer; min-height: 52px",
    btnBack: "font: inherit; font-size: 16px; font-weight: 600; padding: 15px 26px; border-radius: 999px; border: 2px solid " + C.stone + "; background: " + C.paper + "; color: " + C.teal + "; cursor: pointer; min-height: 52px",
    link: "font: inherit; font-size: 14px; font-weight: 600; padding: 10px 0; border: none; background: none; color: " + C.teal + "; text-decoration: underline; cursor: pointer; min-height: 44px",
    dotOn: "font: inherit; font-size: 16px; font-weight: 600; width: 52px; height: 52px; border-radius: 999px; border: 2px solid " + C.teal + "; background: " + C.teal + "; color: " + C.cream + "; cursor: pointer",
    dotOff: "font: inherit; font-size: 16px; font-weight: 600; width: 52px; height: 52px; border-radius: 999px; border: 2px solid " + C.stone + "; background: " + C.paper + "; color: " + C.teal + "; cursor: pointer"
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var CHECK = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex: none; margin-top: 2px"><circle cx="10" cy="10" r="10" fill="#2F6B4F"></circle><path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="#F6EFDF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  var DL = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 8.5L10 13l4.5-4.5M4 16h12" fill="none" stroke="#F6EFDF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

  function checks(list) {
    return '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px; position: relative">' +
      list.map(function (t) { return '<li style="display: flex; gap: 12px; align-items: flex-start; font-size: 15px; line-height: 23px; color: ' + C.cream + '">' + CHECK + "<span>" + t + "</span></li>"; }).join("") + "</ul>";
  }

  function gateIntro(o) {
    return '<section class="dn-card" style="flex: 1 1 460px; background: ' + C.teal + '; border-radius: 10px; padding: 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px; position: relative; overflow: hidden">' +
      '<img src="images/logo-light.svg" alt="" aria-hidden="true" style="position: absolute; right: -50px; bottom: -40px; width: 320px; opacity: 0.18; display: block">' +
      '<div style="font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: ' + C.gold + '">' + o.kicker + "</div>" +
      '<h1 style="margin: 0; font-family: ' + SERIF + '; font-size: 46px; line-height: 54px; font-weight: 500; color: ' + C.cream + '">The Coquina <em style="font-style: italic; color: ' + C.gold + '">' + o.name + "</em></h1>" +
      '<p style="margin: 0; font-family: ' + SERIF + '; font-size: 18px; line-height: 29px; color: ' + C.cream + '">' + o.intro + "</p>" + checks(o.checks) + (o.after || "") + "</section>";
  }

  function field(id, label, type, ac, val, extra) {
    return '<div style="display: flex; flex-direction: column; gap: 8px; ' + (extra || "") + '"><label for="' + id + '" style="' + S.label + '">' + label + '</label>' +
      '<input id="' + id + '" type="' + type + '" autocomplete="' + ac + '" value="' + esc(val) + '" style="' + S.input + '"></div>';
  }

  function prep(o) {
    var card = function (n, t, d) {
      return '<div style="background: ' + C.cream + '; border-radius: 14px; padding: 28px 30px; display: flex; gap: 18px; align-items: flex-start">' +
        '<span style="flex: none; width: 36px; height: 36px; border-radius: 999px; background: ' + C.gold + '; color: ' + C.harbor + '; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center">' + n + "</span>" +
        '<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-family: ' + SERIF + '; font-size: 21px; line-height: 27px; color: ' + C.teal + '">' + t + '</span><span style="font-size: 15px; line-height: 23px; color: ' + C.muted + '">' + d + "</span></div></div>";
    };
    var scale = [[1, "Rarely", C.cream], [2, "", C.cream], [3, "Sometimes", C.sand], [4, "", C.cream], [5, "Consistently", C.teal]].map(function (x) {
      var dark = x[0] === 5;
      return '<div style="background: ' + x[2] + '; border-radius: 12px; height: 92px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px"><span style="font-family: ' + SERIF + '; font-size: 32px; line-height: 34px; color: ' + (dark ? C.cream : C.teal) + '">' + x[0] + "</span>" +
        (x[1] ? '<span style="font-size: 13px; font-weight: 600; color: ' + (dark ? C.gold : C.copperT) + '">' + x[1] + "</span>" : "") + "</div>";
    }).join("");
    return '<main class="dn-prep" style="max-width: 920px; margin: 0 auto; padding: 88px 32px 112px; box-sizing: border-box; display: flex; flex-direction: column; gap: 56px">' +
      '<div style="display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center"><div style="' + S.eyebrow + '">Before you begin</div>' +
      '<h1 style="margin: 0; font-family: ' + SERIF + '; font-size: 48px; line-height: 56px; font-weight: 400; color: ' + C.teal + '">Take a moment <em style="' + S.em + '">to settle in.</em></h1>' +
      '<p style="margin: 0; max-width: 620px; font-family: ' + SERIF + '; font-size: 19px; line-height: 30px; color: ' + C.ink + '">' + o.lead + "</p></div>" +
      '<div class="dn-grid2">' + o.cards.map(function (c, i) { return card(i + 1, c[0], c[1]); }).join("") + "</div>" +
      '<div style="display: flex; flex-direction: column; gap: 18px"><h2 style="margin: 0; font-family: ' + SERIF + '; font-size: 26px; line-height: 32px; font-weight: 500; color: ' + C.teal + '">How to <em style="' + S.em + '">rate</em></h2>' +
      '<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px">' + scale + "</div></div>" +
      '<div class="dn-grid2"><div style="background: ' + C.teal + '; border-radius: 14px; padding: 26px 30px; display: flex; flex-direction: column; gap: 8px"><span style="font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: ' + C.gold + '">What you’ll receive</span><span style="font-size: 15px; line-height: 24px; color: ' + C.cream + '">' + o.receive + "</span></div>" +
      '<div style="background: ' + C.sand + '; border-radius: 14px; padding: 26px 30px; display: flex; flex-direction: column; gap: 8px"><span style="' + S.eyebrow16 + '">' + o.box2[0] + '</span><span style="font-size: 15px; line-height: 24px; color: ' + C.ink + '">' + o.box2[1] + "</span></div></div>" +
      '<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; text-align: center"><p style="margin: 0; font-family: ' + SERIF + '; font-style: italic; font-size: 21px; line-height: 32px; color: ' + C.copperT + '">' + o.quote + "</p>" +
      '<button type="button" data-act="begin" style="font: inherit; font-size: 18px; font-weight: 600; padding: 20px 44px; border-radius: 999px; border: none; background: ' + C.teal + '; color: ' + C.cream + '; cursor: pointer; min-height: 60px; box-shadow: 0 6px 18px rgba(14,74,82,0.25)">Begin the assessment</button>' +
      '<button type="button" data-act="toGate" style="' + S.link + '">Back</button></div></main>';
  }

  function quiz(o) {
    var items = o.items.map(function (it) {
      return '<fieldset style="margin: 0; background: ' + C.cream + '; border: none; border-radius: 10px; padding: 22px 26px; display: flex; flex-direction: column; gap: 14px">' +
        '<legend style="float: left; width: 100%; padding: 0; display: flex; gap: 12px; align-items: baseline"><span style="flex: none; font-size: 13px; font-weight: 600; color: ' + C.copperT + '">' + it.n + '</span><span style="font-family: ' + SERIF + '; font-size: 19px; line-height: 27px; color: ' + C.ink + '">' + it.text + "</span></legend>" +
        '<div class="dn-scale" style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px"><span class="end" style="font-size: 13px; color: ' + C.muted + '; width: 64px">Rarely</span>' +
        [1, 2, 3, 4, 5].map(function (v) { var on = it.v === v; return '<button type="button" data-n="' + it.n + '" data-v="' + v + '" aria-label="Statement ' + it.n + ": " + v + ' of 5" aria-pressed="' + on + '" style="' + (on ? S.dotOn : S.dotOff) + '">' + v + "</button>"; }).join("") +
        '<span class="end" style="font-size: 13px; color: ' + C.muted + '">Consistently</span></div></fieldset>';
    }).join("");
    return '<main style="max-width: 860px; margin: 0 auto; padding: 56px 32px 96px; box-sizing: border-box; display: flex; flex-direction: column; gap: 24px">' +
      '<div style="display: flex; flex-direction: column; gap: 10px"><div style="' + S.eyebrow + '">Layer ' + o.pageNo + " of " + o.pages + " · " + o.answered + " of " + o.total + " answered</div>" +
      '<h1 style="margin: 0; font-family: ' + SERIF + '; font-size: 40px; line-height: 48px; font-weight: 500; color: ' + C.teal + '">' + o.name + ' <em style="font-style: italic; font-size: 26px; color: ' + C.copperT + '">' + o.tagline + "</em></h1>" +
      (o.intro ? '<p style="margin: 0; font-family: ' + SERIF + '; font-style: italic; font-size: 18px; line-height: 28px; color: ' + C.copperT + '">' + o.intro + "</p>" : "") +
      '<div style="height: 8px; border-radius: 999px; background: ' + C.sand + '; overflow: hidden"><div style="height: 100%; border-radius: 999px; background: ' + C.copper + "; width: " + Math.round(o.answered / o.total * 100) + '%"></div></div>' +
      '<p style="margin: 0; font-size: 14px; line-height: 21px; color: ' + C.muted + '">' + o.scaleNote + " 1 = Rarely · 3 = Sometimes · 5 = Consistently</p></div>" + items +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 8px"><button type="button" data-act="back" style="' + S.btnBack + '">Back</button>' +
      (o.last ? '<button type="button" data-act="finish" ' + (o.answered < o.total ? "disabled" : "") + ' style="' + S.btnTeal + '">' + o.finishLabel + "</button>"
              : '<button type="button" data-act="next" ' + (o.pageDone ? "" : "disabled") + ' style="' + S.btnTeal + '">Next layer</button>') + "</div></main>";
  }

  // ---- Report brand (from the Coquina sample reports) ----
  var T = { cream: "#F6EFDF", card: "#FFFFFF", sand: "#DFCDAA", sandLine: "#C9B086", sandLight: "#EADBBC",
    band1: "#F0E2CF", band2: "#E2D4B5", band3: "#D6E3E0", gold: "#D4AE6A", goldText: "#8A6B34", goldItalic: "#A0793D",
    dash: "#B8955A", teal: "#0E4A52", harbor: "#0A3A40", ink: "#1F2A2C", muted: "#56656A", soft: "#C9D6D3" };
  var CORM = "Lora, Georgia, serif";
  var LBL = "font-family: Inter, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: " + T.goldText;
  var LBL_D = "font-family: Inter, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: " + T.gold;
  var R = {
    body: "margin: 0; font-size: 16px; line-height: 26px; color: " + T.ink,
    lead: "margin: 0; font-family: " + CORM + "; font-size: 19px; line-height: 30px; font-weight: 400; color: " + T.ink,
    small: "margin: 0; font-size: 13px; line-height: 20px; color: " + T.muted,
    section: "display: flex; flex-direction: column; gap: 16px; border-top: 1px solid " + T.sand + "; padding-top: 36px",
    card: "background: " + T.card + "; border: 1px solid " + T.sand + "; border-radius: 8px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px",
    cardTeal: "background: " + T.teal + "; border-radius: 8px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px",
    cardDash: "background: #FFFFFF; border: 1.5px dashed " + T.dash + "; border-radius: 8px; padding: 21px 23px; display: flex; flex-direction: column; gap: 8px",
    cardSand: "background: " + T.sandLight + "; border: 1px solid " + T.sandLine + "; border-radius: 8px; padding: 22px 24px; display: flex; flex-direction: column; gap: 8px"
  };

  function reportWrap(band, inner) {
    return '<div class="dn-report" style="background: ' + T.cream + '">' + band +
      '<main class="report" style="max-width: 960px; margin: 0 auto; padding: 48px 32px 96px; box-sizing: border-box; display: flex; flex-direction: column; gap: 40px">' + inner + "</main></div>";
  }

  function reportHead(o) {
    return '<div class="dn-band" style="background: ' + T.teal + '; border-top: 1px solid rgba(212,174,106,0.28)"><div style="max-width: 960px; margin: 0 auto; padding: 40px 32px 34px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px">' +
      '<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px"><span style="' + LBL_D + '">' + o.left + '</span><span style="' + LBL_D + '; color: ' + T.soft + '">' + o.right + "</span></div>" +
      '<h1 style="margin: 0; font-family: ' + CORM + '; font-size: 50px; line-height: 58px; font-weight: 400; color: ' + T.cream + '">' + o.title + ' <em style="font-style: italic; font-weight: 400; color: ' + T.gold + '">Report</em></h1>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 14px 56px; border-top: 1px solid rgba(212,174,106,0.3); padding-top: 16px">' +
      o.meta.map(function (m) { return '<div style="display: flex; flex-direction: column; gap: 4px"><span style="' + LBL_D + '; font-size: 10px">' + m[0] + '</span><span style="font-size: 16px; color: ' + T.cream + '">' + esc(m[1]) + "</span></div>"; }).join("") + "</div>" + (o.extra || "") + "</div></div>";
  }

  function note(html) {
    return '<div class="no-print" style="background: ' + T.card + '; border: 1px solid ' + T.sand + '; border-left: 3px solid ' + T.teal + '; border-radius: 6px; padding: 15px 20px; font-size: 15px; line-height: 23px; color: ' + T.ink + '">' + html + "</div>";
  }

  function flags(list) {
    return list.map(function (f) {
      return '<div style="background: ' + T.card + '; border: 1px solid ' + T.sandLine + '; border-left: 3px solid ' + T.gold + '; border-radius: 6px; padding: 16px 20px; display: flex; flex-direction: column; gap: 6px"><span style="' + LBL + '">' + f.title + '</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.ink + '">' + f.text + "</p></div>";
    }).join("");
  }

  function sectionTitle(n, plain, em) {
    return '<h2 style="margin: 0; font-family: ' + CORM + '; font-size: 29px; line-height: 36px; font-weight: 500; color: ' + T.teal + '"><span style="font-family: Inter, sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: ' + T.goldText + '; margin-right: 12px; vertical-align: 0.35em">' + n + "</span>" + plain + (em ? ' <em style="font-style: italic; color: ' + T.goldItalic + '">' + em + "</em>" : "") + "</h2>";
  }

  function step(n, title, paras, extra) {
    return '<div class="dn-keep" style="display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 14px"><span style="font-family: ' + CORM + '; font-weight: 400; font-size: 30px; line-height: 32px; color: ' + T.goldItalic + '">' + n + "</span>" +
      '<div style="display: flex; flex-direction: column; gap: 8px"><h3 style="margin: 0; font-family: ' + CORM + '; font-size: 21px; line-height: 28px; font-weight: 500; color: ' + T.teal + '">' + title + "</h3>" +
      paras.map(function (p) { return '<p style="' + R.body + '">' + p + "</p>"; }).join("") + (extra || "") + "</div></div>";
  }

  function coquinaBlocks(o, scores) {
    var named = o.guide.items.filter(function (x) { return x.layer; }).map(function (x) { return x.layer; });
    var flagged = 0;
    var items = o.guide.items.map(function (it) {
      var hit = false;
      if (it.below !== undefined) hit = it.layer
        ? scores.some(function (r) { return r.name === it.layer && r.avg < it.below; })
        : scores.some(function (r) { return r.avg < it.below && named.indexOf(r.name) < 0; });
      if (hit) flagged++;
      return '<li class="' + (hit ? "hit" : "") + '"><span>' + it.t + "</span>" + (hit ? '<span class="g-flag">Your scores show this</span>' : "") + "</li>";
    }).join("");
    var NUM = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];
    var shows = flagged ? '<p class="g-intro g-shows">' + (NUM[flagged] || flagged) + (flagged === 1 ? " of these shows up in your results, marked below." : " of these show up in your results, marked below.") + "</p>" : "";
    return '<section class="guide-box" aria-labelledby="g-title"><div class="g-head"><h2 id="g-title">When to bring in a coach</h2><p class="g-intro">' + o.guide.intro + "</p>" + shows + "</div>" +
      '<ul class="g-list">' + items + '</ul><div class="g-foot"><p class="g-close">' + o.guide.close + '</p><a class="btn btn-teal" href="index.html#connect" target="_blank" rel="noopener">Let’s talk it through</a></div></section>';
  }

  function teaser(t) {
    return '<div class="team-teaser" style="margin-top: 4px"><strong>' + t[0] + '</strong><p>' + t[1] + '</p><a href="index.html#connect" target="_blank" rel="noopener">Ask us about it →</a></div>';
  }

  function invitation(o) {
    return '<section style="background: ' + T.teal + '; border-radius: 10px; padding: 34px 38px; display: flex; flex-wrap: wrap; gap: 22px 36px; align-items: center">' +
      '<div style="flex: 1 1 480px; display: flex; flex-direction: column; gap: 10px"><span style="' + LBL_D + '">An open invitation</span>' +
      '<span style="font-family: ' + CORM + '; font-size: 32px; line-height: 38px; font-weight: 600; color: ' + T.cream + '">' + o.title + '</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.soft + '">' + o.text + "</p></div>" +
      '<div style="display: flex; flex-direction: column; align-items: center; gap: 10px"><a href="index.html#connect" target="_blank" rel="noopener" style="background: ' + T.gold + "; color: " + T.harbor + '; text-decoration: none; font-size: 17px; font-weight: 600; padding: 18px 30px; border-radius: 6px">' + o.button + '</a><span style="' + LBL_D + '; font-size: 10px">coquinaleadership.com</span></div></section>';
  }

  function finale(noteHtml) {
    return '<div class="dn-finale" style="display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center">' +
      '<button type="button" class="no-print" data-act="pdf" style="font: inherit; font-size: 17px; font-weight: 600; padding: 18px 36px; border-radius: 6px; border: none; background: ' + T.teal + "; color: " + T.cream + '; cursor: pointer; min-height: 56px; display: inline-flex; align-items: center; gap: 12px">' + DL + "Download my report (PDF)</button>" +
      (noteHtml || "") + '<button type="button" class="no-print" data-act="retake" style="' + S.link + '">Retake the assessment</button></div>';
  }

  function dateStr() {
    var now = new Date(), M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], d = now.getDate();
    var suf = (d % 10 === 1 && d !== 11) ? "st" : (d % 10 === 2 && d !== 12) ? "nd" : (d % 10 === 3 && d !== 13) ? "rd" : "th";
    return M[now.getMonth()] + " " + d + suf + ", " + now.getFullYear();
  }

  var RESULTS_URL = "https://script.google.com/macros/s/AKfycbwruOjqxkijj73-slCZi-iTjDHrVXJfIbeb9kPcMxjiTF0lwXQnUNIZIMrfcnPmijjFxA/exec";
  function sendToCoquina(payload) {
    if (window.COQUINA && window.COQUINA.NO_SEND) return; // design-file preview: never send
    var url = (window.COQUINA && window.COQUINA.RESULTS_URL) || RESULTS_URL;
    if (!url) return;
    try { fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).catch(function () {}); } catch (e) {}
  }

  return { C: C, S: S, SERIF: SERIF, esc: esc, gateIntro: gateIntro, field: field, prep: prep, quiz: quiz, reportHead: reportHead, flags: flags, T: T, CORM: CORM, LBL: LBL, LBL_D: LBL_D, R: R, reportWrap: reportWrap, note: note,
    sectionTitle: sectionTitle, step: step, coquinaBlocks: coquinaBlocks, invitation: invitation, teaser: teaser, finale: finale, dateStr: dateStr, sendToCoquina: sendToCoquina };
})();

// Coquina Team Assessment — Dan's version, rendered for the live site.
(function () {
  var D = window.DAN, C = D.C, S = D.S, SERIF = D.SERIF, esc = D.esc;
  var LAYERS = [
    { name: "Trust", tagline: "What holds us together", qs: [
      "Team members readily admit mistakes and weaknesses to one another.",
      "People ask for help without worrying about how it makes them look.",
      "We assume the best about one another’s intentions.",
      "We know what matters to each person on the team beyond their job.",
      "When someone falls short, we help them rise up rather than keep score."] },
    { name: "Healthy Conflict", tagline: "The pressure that bonds", qs: [
      "Our meetings include honest, passionate debate about what matters.",
      "Feedback is given directly to the person, not talked about to others.",
      "We challenge ideas without attacking people.",
      "Team members feel safe disagreeing with the leader.",
      "Hard conversations happen early, before problems grow."] },
    { name: "Vision", tagline: "Where we’re headed", qs: [
      "Everyone can state where we are going in one or two sentences.",
      "If asked, every team member would name the same top three priorities.",
      "We work on what achieves the vision, not just whatever feels urgent.",
      "People understand how their own work connects to the bigger picture.",
      "We leave meetings clear on what was decided and who owns it."] },
    { name: "Collaboration", tagline: "Many shells, one stone", qs: [
      "Information flows freely across departments and roles.",
      "Team members put the team’s goals ahead of their own.",
      "We share credit for wins rather than compete for it.",
      "People willingly lend time and talent to help a teammate succeed.",
      "When someone needs help, others step in without being asked."] },
    { name: "Accountability", tagline: "Peers who raise the bar", qs: [
      "When standards slip, the team respectfully calls it out.",
      "We follow through on the commitments we make to one another.",
      "Everyone is held to the same standard, including the leader.",
      "The standard with which we do things is understood by the team.",
      "People receive feedback with ownership, not excuses."] },
    { name: "Outcomes", tagline: "Getting it done", qs: [
      "We care more about a team win than about personal recognition.",
      "We regularly review progress against agreed outcomes.",
      "Projects get finished on time and to a high standard.",
      "We choose what’s best for the long term, even when it costs us now.",
      "We pause to celebrate wins together."] }
  ];
  var TG = [
    { short: "People feel safe being honest about mistakes and needs.",
      meaning: "Your team feels safe. People can admit a mistake, ask for help and say what they think without bracing for the cost. That safety is what every other layer is built on.",
      build: "Use it to go one layer up, to Healthy Conflict. A team with real trust is ready for honest debate, so the next step is to make disagreement normal, not rare.",
      low: "You see a team where people hold back. Mistakes get hidden, help goes unasked for and good intentions aren’t always assumed.",
      cost: "Without trust, conflict turns personal or goes underground and people protect themselves instead of the team. Every layer above it carries the weight.",
      erodes: "Mistakes handled harshly in public, leaders who never admit their own and people who only know each other by their job titles.",
      move1: "Go first. Ask the leader to name one recent mistake in a team meeting and what they learned from it. It gives everyone else permission to do the same.",
      move2: "Make time to know each other beyond the work. A ten-minute round at the start of a meeting - one thing from outside work that has shaped you - goes further than you’d expect.",
      qs: ["What would make it easier to admit a mistake on this team?", "When did you last ask a teammate for help, and how did it go?", "What’s one thing about you that would help the team work with you?"] },
    { short: "Disagreement is open, direct and about ideas.",
      meaning: "Your team argues well. Ideas get tested, feedback goes straight to the person and disagreement doesn’t damage relationships. That pressure is what makes decisions stronger.",
      build: "Use it to go one layer up, to Vision. A team that can disagree well can commit to a clear direction, so make sure every debate ends in a decision everyone backs.",
      low: "You see a team that avoids hard conversations. Disagreement stays quiet in the room and comes out afterwards, or problems grow before anyone names them.",
      cost: "When conflict is avoided, decisions are made on half the information and commitment is thin. People agree in the meeting and do their own thing after it.",
      erodes: "Artificial harmony, feedback that travels sideways instead of directly and a leader who signals, even quietly, that disagreement isn’t welcome.",
      move1: "Name it as a norm. Agree as a team that debate about ideas is expected and that the leader wants to be challenged. Then thank the first person who does it.",
      move2: "Before a decision, ask each person for one concern out loud. Silence isn’t agreement, so make it easy to say the hard thing early.",
      qs: ["What’s a conversation this team needs to have but keeps avoiding?", "How do we usually find out someone disagrees - in the room or afterwards?", "What would help you say the hard thing earlier?"] },
    { short: "This team knows where it’s going and why.",
      meaning: "Your team is clear on where it’s headed. People can name the priorities, see how their own work connects and leave meetings knowing what was decided. That clarity lets people move without waiting to be told.",
      build: "Use it to go one layer up, to Collaboration. When everyone shares the same picture, it’s easier to share information, lend a hand and put team goals first.",
      low: "You see a team that isn’t sure where it’s headed. Priorities differ from person to person, and the urgent crowds out the important.",
      cost: "Without a shared direction, effort scatters. Good people work hard on different things, and collaboration feels like a distraction rather than the job.",
      erodes: "Priorities that change without explanation, too many “top” priorities and meetings that end without clear decisions or owners.",
      move1: "Write it down together. As a team, agree where you’re headed in one or two sentences and name your top three priorities. Then check that everyone would say the same thing.",
      move2: "End every meeting with two minutes on what was decided and who owns it. It’s a small habit with a big gain in clarity.",
      qs: ["If we each wrote down our top three priorities, how many would match?", "What urgent work is crowding out the important?", "How does your own work connect to where we’re going?"] },
    { short: "People share, help and put the team first.",
      meaning: "Your team works as one. Information moves freely, credit is shared and people step in to help without being asked. Many shells, one stone.",
      build: "Use it to go one layer up, to Accountability. A team that trusts each other’s help is ready to hold one another to a high standard as peers.",
      low: "You see a group of individuals more than a team. Information gets held, credit is competed for and people mostly stay in their own lane.",
      cost: "When people work in silos, the team only ever performs as well as its separate parts. Problems fall into the gaps between roles.",
      erodes: "Goals and rewards that are only individual, competition for credit and a team too busy to notice when someone is struggling.",
      move1: "Set one shared goal that no one can reach alone, and talk about progress on it together every week.",
      move2: "Make the ask visible. Start one meeting a week with a quick round: where do you need help, and where can you lend it?",
      qs: ["Where does information get stuck between us?", "When did someone on this team last help you without being asked?", "What’s one goal we can only reach together?"] },
    { short: "Peers hold each other to a high standard.",
      meaning: "Your team holds the bar high. Commitments are kept, the standard is clear and people respectfully call it out when things slip - with the leader too.",
      build: "Use it to go one layer up, to Outcomes. A team that holds itself to a standard is ready to focus hard on shared results.",
      low: "You see a team where standards slip without anyone saying so. Commitments drift, and holding people to account is left to the leader or to no one.",
      cost: "Without peer accountability, the strongest performers carry the rest, resentment builds quietly and results become a matter of luck.",
      erodes: "An unclear standard, different rules for different people and a team that waits for the leader to raise every concern.",
      move1: "Make the standard clear. Agree as a team what “good” looks like for your most important work, and write it down.",
      move2: "Review commitments out loud. End each meeting by naming who committed to what by when, and start the next one by checking in on them.",
      qs: ["What standard do we say we hold but don’t always keep?", "How do we respond when a teammate falls short?", "Is the standard the same for everyone, including the leader?"] },
    { short: "The team focuses on shared results and delivers.",
      meaning: "Your team delivers. Team wins matter more than personal recognition, progress is reviewed and projects get finished well. This is what every layer beneath it makes possible.",
      build: "Protect what’s beneath it. Results this strong rest on the layers below, so keep investing in trust and honest debate even when things are going well.",
      low: "You see a team that works hard but doesn’t always deliver together. Progress isn’t reviewed often, or personal goals pull against the team’s.",
      cost: "When outcomes slip, confidence drops and people start protecting their own results. Wins go uncelebrated and the team loses energy.",
      erodes: "Unclear measures of success, progress that’s never reviewed and wins that pass without anyone stopping to notice them.",
      move1: "Agree on the three or four results that matter most this quarter and put them where everyone can see them.",
      move2: "Review progress together on a set rhythm, and stop to celebrate when you win. It builds momentum for the next one.",
      qs: ["What would success look like for this team 90 days from now?", "Which of our recent wins did we stop to celebrate?", "Where do personal goals pull against the team’s?"] }
  ];
  var BLOCKS = {
    guide: { intro: "Many teams can work through this on their own. A coach helps most when:",
      items: [
        { t: "Trust scores 14 or under.", layer: "Trust", below: 3 },
        { t: "Any layer scores 14 or under.", below: 3 },
        { t: "People worry honest answers could cost them." },
        { t: "Conflict on the team has turned personal." },
        { t: "The leader wants to take part, not run the meeting." },
        { t: "Good intentions fade after the first conversation." }],
      close: "We run the assessment with your whole team, show you where you agree and where you don’t, and lead the conversation, so the leader can take part like everyone else." },
    teaser: ["Run it with Coquina", "Your whole team takes the assessment and we prepare your Team Report: your team’s combined picture, where people agree and where they split, strengths and fault lines, then we'll lead the debrief with you. Add the Leader Assessment and every leader also receives a personal Leader Report."],
    card: ["Go further", "Get the whole team’s picture",
      "When you run it with Coquina, everyone on your team takes the assessment and we prepare your Team Report: your combined scores, the spread, your bright spots and fault lines. We lead the debrief with you. Add the Leader Assessment and every leader also receives a personal Leader Report."]
  };

  var st = { step: "gate", page: 0, name: "", email: "", org: "", role: "leader", answers: {} };
  var app = document.getElementById("app");
  function set(p) { for (var k in p) st[k] = p[k]; render(); }
  var band = function (v) { return v >= 20 ? "Solid stone" : v >= 15 ? "Holding" : "A crack"; };

  function gate() {
    var on = "font: inherit; font-size: 15px; font-weight: 600; padding: 12px 18px; min-height: 44px; border-radius: 999px; border: 2px solid " + C.teal + "; background: " + C.teal + "; color: " + C.cream + "; cursor: pointer";
    var off = "font: inherit; font-size: 15px; font-weight: 600; padding: 12px 18px; min-height: 44px; border-radius: 999px; border: 2px solid " + C.stone + "; background: " + C.paper + "; color: " + C.teal + "; cursor: pointer";
    return '<main style="max-width: 1200px; margin: 0 auto; padding: 72px 32px 96px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px; align-items: stretch">' +
      D.gateIntro({ kicker: "About 10 minutes", name: "Team Assessment",
        intro: "Thirty short statements about how your team really works: how much you trust each other, how you handle disagreement, how clear your direction is and how well you deliver results. Answer on your own, based on how your team works today, not how you wish it did.",
        checks: ["Your score on each layer of the Coquina Model", "Your team’s strongest layer and what needs strengthening",
          "Want your whole team’s view? Get in touch and we’ll run it with your team, so you can see where you agree and where you split.",
          "Results are yours to keep, and a copy comes to us. We never sell or share your email."], after: D.teaser(BLOCKS.teaser) }) +
      '<section class="dn-card" aria-labelledby="start-heading" style="flex: 1 1 420px; background: ' + C.cream + '; border-radius: 10px; padding: 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px">' +
      '<h2 id="start-heading" style="margin: 0; font-family: ' + SERIF + '; font-size: 30px; line-height: 36px; font-weight: 500; color: ' + C.teal + '">Where should we send your results?</h2>' +
      D.field("f-name", "Name", "text", "given-name", st.name) + D.field("f-email", "Email", "email", "email", st.email) + D.field("f-org", "Organization", "text", "organization", st.org) +
      '<fieldset style="margin: 0; padding: 0; border: none; display: flex; flex-direction: column; gap: 8px"><legend style="font-size: 14px; font-weight: 600; color: ' + C.ink + '; padding: 0 0 8px">Your role on the team</legend>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" data-role="leader" aria-pressed="' + (st.role === "leader") + '" style="' + (st.role === "leader" ? on : off) + '">I lead this team</button>' +
      '<button type="button" data-role="member" aria-pressed="' + (st.role === "member") + '" style="' + (st.role === "member" ? on : off) + '">I’m on this team</button></div></fieldset>' +
      '<button type="button" data-act="start" ' + (/.+@.+\..+/.test(st.email) ? "" : "disabled") + ' style="' + S.btnTeal + '">Start the assessment</button>' +
      '</section></main>';
  }

  function prep() {
    return D.prep({ lead: "An honest look at how your team really works. The more honest you are, the more useful your results will be.",
      cards: [["Set aside 10 minutes", "Thirty short statements across six layers of the Coquina Team Model."],
        ["Find a quiet, focused space", "Somewhere you won’t be interrupted, so you can think honestly."],
        ["Rate how your team actually works", "Think about how your team works today, not how you wish it did."],
        ["Go with your first honest answer", "There are no wrong answers here, only honest, useful ones."]],
      receive: "Your Team Report: a score for each area, what’s working well, what needs attention, where to start and questions to take to your team.",
      box2: ["Want your whole team’s view?", "Get in touch and we’ll run it with your team, so you see where you agree and where you split."],
      quote: "Every layer stands on the one beneath it." });
  }

  function quiz() {
    var p = st.page, L = LAYERS[p];
    var items = L.qs.map(function (q, i) { var n = p * 5 + i + 1; return { n: n, text: q, v: st.answers[n] }; });
    return D.quiz({ pageNo: p + 1, pages: 6, answered: Object.keys(st.answers).length, total: 30, name: L.name, tagline: L.tagline,
      scaleNote: "How true is each statement of your team today?", items: items,
      pageDone: items.every(function (it) { return it.v; }), last: p === 5, finishLabel: "See my results" });
  }

  function compute() {
    var s = st;
    var scores = LAYERS.map(function (l, li) { var sum = 0; for (var i = 1; i <= 5; i++) sum += s.answers[li * 5 + i] || 0; return { li: li, name: l.name, sum: sum, avg: sum / 5 }; });
    var allQs = [];
    LAYERS.forEach(function (l, li) { l.qs.forEach(function (q, i) { var n = li * 5 + i + 1; allQs.push({ n: n, layer: l.name, text: q, v: s.answers[n] || 0 }); }); });
    var byHigh = scores.slice().sort(function (a, b) { return b.sum - a.sum || a.li - b.li; });
    var byLow = scores.slice().sort(function (a, b) { return a.sum - b.sum || a.li - b.li; });
    var mk = function (r) { var o = { li: r.li, num: r.li + 2, name: r.name, tagline: LAYERS[r.li].tagline, sum: r.sum }; for (var k in TG[r.li]) o[k] = TG[r.li][k]; return o; };
    var strong = mk(byHigh[0]), crack = mk(byLow[0]);
    var below = scores.filter(function (r) { return r.sum <= 14; }).length;
    var lowTie = byLow[1] && byLow[1].sum === byLow[0].sum;
    var crackLabel = crack.sum <= 14 ? "The crack" : "Start here";
    var crackShort = crack.sum <= 14
      ? (below === 1 ? "The only layer scoring 14 or under, so this is where to start." : "The lowest of " + below + " layers scoring 14 or under" + (lowTie ? ", and the one nearest the bedrock." : "."))
      : "Your lowest layer" + (lowTie ? " (tied), and the one nearest the bedrock" : "") + ". Nothing is cracked, but this is where your next gain is.";
    var buildIntro = lowTie ? crack.name + " and " + byLow[1].name + " are tied as your lowest layers. Every layer stands on the one beneath it, so start with " + crack.name + ", nearer the bedrock." : "Every layer stands on the one beneath it, so build from your lowest layer up.";
    var spreadL = null;
    scores.forEach(function (r) {
      var vals = allQs.filter(function (q) { return q.layer === r.name; }).map(function (q) { return q.v; });
      var d = Math.max.apply(null, vals) - Math.min.apply(null, vals);
      if (!spreadL || d > spreadL.d) spreadL = { name: r.name, min: Math.min.apply(null, vals), max: Math.max.apply(null, vals), d: d };
    });
    var topQs = allQs.slice().sort(function (a, b) { return b.v - a.v || a.n - b.n; }).slice(0, 3);
    var topNs = topQs.map(function (q) { return q.n; });
    var lowQs = allQs.filter(function (q) { return topNs.indexOf(q.n) < 0; }).sort(function (a, b) { return a.v - b.v || a.n - b.n; }).slice(0, 3);
    var allAvg = allQs.reduce(function (t, q) { return t + q.v; }, 0) / 30;
    var layerSpread = byHigh[0].sum - byLow[0].sum;
    var flags = [];
    if (allAvg >= 4.6) flags.push({ title: "A note on how you answered", text: "You rated your team very highly across the board. That may be exactly right. It’s also worth asking whether everyone on the team would see it the same way - running it with the whole team will tell you." });
    else if (allAvg <= 2.5) flags.push({ title: "A note on how you answered", text: "You rated your team low on most statements. That honesty is a real starting point. Don’t try to fix six layers at once - the report below shows where to begin." });
    if (layerSpread <= 2) flags.push({ title: "An even stone", text: "Your layers all scored within two points of each other. Start with the lowest, nearer the bedrock, but expect the whole stone to move together." });
    else {
      var nearTop = scores.filter(function (r) { return byHigh[0].sum - r.sum <= 1; }).length;
      if (nearTop === 2) flags.push({ title: "Close call at the top", text: byHigh[0].name + " and " + byHigh[1].name + " scored within one point of each other, so you have two strengths to build on." });
      else if (nearTop >= 3) flags.push({ title: "Several strengths", text: ["", "", "Two", "Three", "Four", "Five", "Six"][nearTop] + " of your layers scored within one point of your highest, so your team has several strengths to build on. We’ve highlighted " + byHigh[0].name + ", the one closest to the foundation." });
    }
    return { scores: scores, allQs: allQs, strong: strong, crack: crack, crackLabel: crackLabel, crackShort: crackShort, buildIntro: buildIntro,
      hasSpread: !!spreadL && spreadL.d >= 3, spread: spreadL, topQs: topQs, lowQs: lowQs, flags: flags, date: D.dateStr() };
  }

  function results() {
    var R = compute(), T = D.T, CORM = D.CORM, L = D.LBL, LD = D.LBL_D, RS = D.R;
    var widths = [100, 91, 82, 73, 64, 55, 46];
    var base = "box-sizing: border-box; min-height: 60px; border-radius: 6px; padding: 9px 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; text-align: center; ";
    var nameS = "font-family: Inter, sans-serif; font-size: 12.5px; line-height: 16px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: ";
    var stone = R.scores.slice().reverse().map(function (r) {
      var b = band(r.sum);
      var fill = b === "Solid stone" ? "background: " + T.teal + "; border: 1.5px solid " + T.teal : b === "Holding" ? "background: " + T.sand + "; border: 1.5px solid " + T.sandLine : "background: transparent; border: 1.5px dashed " + T.dash;
      var nc = b === "Solid stone" ? T.cream : T.teal, sc = b === "Solid stone" ? T.gold : b === "Holding" ? T.teal : T.goldText;
      var lbl = b === "A crack" ? "Crack in the bedrock" : b;
      return '<div style="' + base + "width: " + widths[r.li + 1] + "%; " + fill + '"><span style="' + nameS + nc + '">' + r.name +
        '</span><span style="font-size: 13px; line-height: 18px; color: ' + sc + '"><strong>' + r.sum + "</strong> · " + lbl + "</span></div>";
    }).join("") + '<div style="' + base + 'min-height: 48px; width: 100%; background: ' + T.sandLight + '; border: 1.5px solid ' + T.sandLight + '"><span style="' + nameS + T.muted + '">Grounded Leaders</span><span style="font-size: 12px; line-height: 16px; color: ' + T.muted + '">In the Leader Assessment</span></div>';
    var kv = function (label, html) { return '<div style="display: flex; flex-direction: column; gap: 5px"><span style="' + L + '">' + label + '</span><p style="margin: 0; font-size: 15.5px; line-height: 24px; color: ' + T.ink + '">' + html + "</p></div>"; };
    var qcard = function (q, low) {
      return '<div style="background: ' + (low ? "transparent" : T.card) + "; border: " + (low ? "1.5px dashed " + T.dash : "1px solid " + T.sand) + '; border-radius: 6px; padding: 14px 18px; display: grid; grid-template-columns: minmax(0, 1fr) 48px; column-gap: 12px; align-items: center">' +
        '<div style="display: flex; flex-direction: column; gap: 4px"><span style="' + L + '; font-size: 10px">Q' + q.n + " · " + q.layer + '</span><span style="font-size: 15px; line-height: 22px; color: ' + T.ink + '">' + q.text + "</span></div>" +
        '<span style="font-family: Inter, sans-serif; font-weight: 600; font-size: 24px; color: ' + (low ? T.goldText : T.teal) + '; text-align: right">' + q.v + "</span></div>";
    };
    var key = function (sw, t) { return '<span style="display: flex; align-items: center; gap: 10px"><span style="width: 22px; height: 14px; border-radius: 3px; box-sizing: border-box; ' + sw + '"></span>' + t + "</span>"; };
    var cr = R.crack, sg = R.strong;
    var head = D.reportHead({ left: "Coquina Leadership", right: "Your view of your team", title: "Team", meta: [["Name", st.name || "—"], ["Organization", st.org || "—"], ["Role", st.role === "member" ? "Team member" : "Team leader"], ["Date", R.date]] });
    var inner = D.note("A copy of your report is on its way to <strong>" + esc(st.email) + "</strong>.") +
      D.flags(R.flags) +
      '<section aria-label="The team stone" style="display: flex; flex-direction: column; gap: 22px">' + D.sectionTitle("01", "The Team", "Stone") +
      '<div style="display: flex; flex-wrap: wrap; gap: 32px 48px; align-items: center"><div aria-label="Your team stone, Trust at the base and Outcomes at the top" style="flex: 1 1 420px; display: flex; flex-direction: column; align-items: center; gap: 10px">' + stone + "</div>" +
      '<div style="flex: 1 1 320px; display: flex; flex-direction: column; gap: 20px">' +
      kv("Strongest layer", "<strong>" + sg.name + ", " + sg.sum + ".</strong> " + sg.short) + kv(R.crackLabel, "<strong>" + cr.name + ", " + cr.sum + ".</strong> " + R.crackShort) +
      (R.hasSpread ? kv("Mixed signals", "<strong>" + R.spread.name + ": statements from " + R.spread.min + " to " + R.spread.max + ".</strong> Some things here are working well and some aren’t. The statements below show which.") : "") +
      '<div style="border-top: 1px solid ' + T.sand + '; padding-top: 14px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: ' + T.ink + '"><span style="' + L + '">Key · Layer score out of 25</span>' +
      key("background: " + T.teal, "20–25 Solid stone") + key("background: " + T.sand + "; border: 1px solid " + T.sandLine, "15–19 Holding") + key("border: 1.5px dashed " + T.dash, "14 and under: Crack in the bedrock") + "</div></div></div>" +
      '<p style="' + RS.small + '">Layer 01, Grounded Leaders, is assessed person by person in the Leader Assessment. This one covers the team.</p></section>' +
      '<section aria-label="What’s working well and what needs attention" style="display: flex; flex-direction: column; gap: 18px; border-top: 1px solid ' + T.sand + '; padding-top: 36px">' + D.sectionTitle("02", "What’s working well", "&amp; what needs attention") +
      '<div style="display: flex; flex-wrap: wrap; gap: 24px"><div style="flex: 1 1 380px; display: flex; flex-direction: column; gap: 12px"><span style="' + L + '; color: ' + T.teal + '">Your highest-scoring statements</span>' + R.topQs.map(function (q) { return qcard(q, false); }).join("") + "</div>" +
      '<div style="flex: 1 1 380px; display: flex; flex-direction: column; gap: 12px"><span style="' + L + '">Your lowest-scoring statements</span>' + R.lowQs.map(function (q) { return qcard(q, true); }).join("") + "</div></div>" +
      '<p style="' + RS.small + '">Statement scores out of 5.</p></section>' +
      '<section aria-label="Your strongest layer" style="' + RS.section + '">' + D.sectionTitle("03", "Your strongest layer · " + sg.name, sg.sum + " / 25") +
      '<p style="' + RS.lead + '">' + sg.meaning + '</p><div style="' + RS.cardTeal + '"><span style="' + LD + '">Build on it</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">' + sg.build + "</p></div></section>" +
      '<section aria-label="Where to build first" style="' + RS.section + '">' + D.sectionTitle("04", "Where to", "build first") +
      '<div style="background: ' + T.teal + '; border-radius: 10px; padding: 30px 34px; display: flex; flex-wrap: wrap; gap: 18px 36px; align-items: flex-start"><div style="flex: 0 0 200px; display: flex; flex-direction: column; gap: 6px">' +
      '<span style="' + LD + '">Layer 0' + cr.num + '</span><span style="font-family: ' + CORM + '; font-size: 38px; line-height: 42px; font-weight: 600; color: ' + T.cream + '">' + cr.name + '</span><span style="font-family: ' + CORM + '; font-style: italic; font-weight: 600; font-size: 21px; color: ' + T.gold + '">' + cr.tagline + "</span></div>" +
      '<div style="flex: 1 1 420px; display: flex; flex-direction: column; gap: 12px"><p style="margin: 0; font-size: 16px; line-height: 26px; color: ' + T.cream + '">' + R.buildIntro + " " + cr.low + "</p>" +
      '<p style="margin: 0; font-size: 16px; line-height: 26px; color: ' + T.soft + '"><strong style="color: ' + T.cream + '">Why it matters.</strong> ' + cr.cost + "</p>" +
      '<p style="margin: 0; font-size: 16px; line-height: 26px; color: ' + T.soft + '"><strong style="color: ' + T.cream + '">What tends to erode it.</strong> ' + cr.erodes + "</p></div></div></section>" +
      '<section aria-label="Questions to take to your team" style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid ' + T.sand + '; padding-top: 36px"><div style="margin-bottom: 8px">' + D.sectionTitle("05", "Questions to take", "to your team") + "</div>" +
      cr.qs.map(function (t, i) { return '<div style="display: grid; grid-template-columns: 40px minmax(0, 1fr); column-gap: 10px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid ' + T.sand + '"><span style="font-size: 13px; font-weight: 600; color: ' + T.goldText + '">' + (i + 1) + '</span><span style="font-family: ' + CORM + '; font-style: italic; font-weight: 500; font-size: 23px; line-height: 31px; color: ' + T.ink + '">' + t + "</span></div>"; }).join("") + "</section>" +
      '<div class="dn-keep-end" style="display: flex; flex-direction: column; gap: 40px">' +
      '<section aria-label="Your next moves" style="display: flex; flex-direction: column; gap: 20px; border-top: 1px solid ' + T.sand + '; padding-top: 36px">' + D.sectionTitle("06", "What your team", "can do next") +
      D.step(1, "Start with " + cr.name, [cr.move1, cr.move2]) +
      D.step(2, "Talk about it together", ["Share this report with your team and give one meeting to the questions above. Agree on one change you’ll make together, and who will keep it on the agenda."]) +
      D.step(3, "See the whole team’s view", ["This report shows one view: yours. Running it with the whole team shows where you agree, where you split and how the leader’s view compares."]) + "</section>" +
      D.coquinaBlocks(BLOCKS, R.scores) + "</div>" +
      D.finale();
    return D.reportWrap(head, inner);
  }

  function render() {
    app.innerHTML = st.step === "gate" ? gate() : st.step === "prep" ? prep() : st.step === "quiz" ? quiz() : results();
    document.body.classList.toggle("dn-on-report", st.step === "results");
    window.scrollTo(0, 0);
  }

  app.addEventListener("input", function (e) {
    var id = e.target.id;
    if (id === "f-name") st.name = e.target.value;
    if (id === "f-org") st.org = e.target.value;
    if (id === "f-email") { st.email = e.target.value; var b = app.querySelector('[data-act="start"]'); if (b) b.disabled = !/.+@.+\..+/.test(st.email); }
  });
  app.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    if (b.dataset.role) return set({ role: b.dataset.role });
    if (b.dataset.n) { st.answers[+b.dataset.n] = +b.dataset.v; var y = window.scrollY; render(); window.scrollTo(0, y); return; }
    var a = b.dataset.act;
    if (a === "start") set({ step: "prep" });
    else if (a === "toGate") set({ step: "gate" });
    else if (a === "begin") set({ step: "quiz", page: 0 });
    else if (a === "back") set(st.page === 0 ? { step: "prep" } : { page: st.page - 1 });
    else if (a === "next") set({ page: st.page + 1 });
    else if (a === "finish") {
      var R = compute();
      D.sendToCoquina({ type: "team", name: st.name, email: st.email, org: st.org, role: st.role === "member" ? "Team member" : "Team leader", date: R.date,
        layers: R.scores.map(function (r) { return { name: r.name, score: r.sum + " / 25", band: band(r.sum) }; }),
        strongest: R.strong.name + " (" + R.strong.sum + " / 25)", focus: R.crack.name + " (" + R.crack.sum + " / 25)",
        answers: R.allQs.map(function (q) { return { n: q.n, layer: q.layer, statement: q.text, score: q.v }; }) });
      set({ step: "results" });
    }
    else if (a === "pdf") { try { window.print(); } catch (err) {} }
    else if (a === "retake") set({ step: "quiz", page: 0, answers: {} });
  });

  // For design previews: ?demo=prep|quiz-N|results jumps to a page with sample answers.
  var demo = new URLSearchParams(location.search).get("demo");
  if (demo) {
    var sample = [4, 5, 4, 3, 4, 3, 2, 3, 2, 3, 4, 3, 4, 4, 5, 4, 4, 3, 5, 4, 3, 2, 3, 3, 2, 4, 4, 3, 4, 5];
    st.name = "Jordan Ellis"; st.email = "jordan@example.com"; st.org = "Sample Organization";
    if (demo === "prep") st.step = "prep";
    else if (/^quiz-\d$/.test(demo)) { st.step = "quiz"; st.page = +demo.slice(5) - 1; }
    else if (demo === "results") { st.step = "results"; sample.forEach(function (v, i) { st.answers[i + 1] = v; }); }
  }
  render();
})();

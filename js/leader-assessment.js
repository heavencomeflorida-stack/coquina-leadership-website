// Coquina Leader Assessment — Dan's version, rendered for the live site.
(function () {
  var D = window.DAN, C = D.C, S = D.S, SERIF = D.SERIF, esc = D.esc;
  var LAYERS = [
    { name: "Grounded Leaders", tagline: "The foundation", intro: "The bedrock beneath the team. Leaders secure in who they are free their people to flourish.", qs: [
      "I lead from security, without needing the spotlight or the last word.",
      "I give the team the credit for its achievements.",
      "I don’t compete with peers for position or recognition.",
      "I put people ahead of outcomes, trusting that results will follow.",
      "I build confidence in others through high belief and encouragement.",
      "I stay steady under pressure, so my mood doesn’t set the room’s temperature.",
      "I hand over real ownership rather than keeping every decision with me.",
      "I’m developing people who could one day lead alongside or beyond me.",
      "I seek out feedback and coaching, and I’m growing because of it.",
      "I hold to my values when a shortcut would be easier or more popular."] },
    { name: "Trust", tagline: "What holds us together", qs: [
      "I admit my mistakes and weaknesses openly.",
      "I ask for help when I need it.",
      "I assume the best about others’ intentions.",
      "I take a genuine interest in people beyond their role.",
      "I’m the same person in private as in public."] },
    { name: "Healthy Conflict", tagline: "The pressure that bonds", qs: [
      "I share my real view, even when it is unpopular.",
      "I raise disagreement in the room, not afterward.",
      "I challenge ideas without attacking people.",
      "I genuinely welcome others disagreeing with me.",
      "I address tension early rather than avoiding it."] },
    { name: "Vision", tagline: "Where we’re headed", qs: [
      "I can clearly explain where the organization is going.",
      "I keep my own team focused on the shared priorities.",
      "I make decisions that line up with the vision.",
      "I help others see how their work connects to the bigger picture.",
      "I fully back team decisions, even ones I argued against."] },
    { name: "Collaboration", tagline: "Many shells, one stone", qs: [
      "I share information freely with other areas.",
      "I put the team’s goals ahead of my own area.",
      "I invite input from other areas before deciding.",
      "I offer my time and talent to help peers succeed.",
      "I build bridges across departments."] },
    { name: "Accountability", tagline: "Peers who raise the bar", qs: [
      "I respectfully call out peers when standards slip.",
      "I follow through on my commitments.",
      "I hold my own team to a high standard.",
      "I receive feedback with ownership, not excuses.",
      "I address underperformance with care rather than tolerating it."] },
    { name: "Outcomes", tagline: "Getting it done", qs: [
      "I measure success by team results, not personal wins.",
      "I deliver on goals on time and to a high standard.",
      "I keep attention on the few things that matter most.",
      "I learn from setbacks and adjust quickly.",
      "I celebrate other people’s wins."] }
  ];
  var starts = [], TOTAL = 0;
  LAYERS.forEach(function (l) { starts.push(TOTAL); TOTAL += l.qs.length; });

  var GUIDE = [
    { meaning: "You lead from a settled place. You don’t need the spotlight, the credit or the last word, so the people around you have room to grow. Your team can bring you bad news, disagree with you and take real ownership, because none of it threatens you.",
      gives: "Freedom. People take initiative because they aren’t managing your moods or competing for your approval, and your steadiness under pressure sets the temperature of the room.",
      watch: "Security can look like distance. Make sure your calm still reads as care, and keep seeking out feedback rather than assuming you no longer need it.",
      through: "Your security makes honest conversations easier. Name your growth edge out loud with your team and ask them to tell you when they see it. Few leaders can do that without getting defensive. You can.",
      low: "Some of your leadership may be coming from a need to be needed: holding on to decisions, carrying the credit or letting pressure show up in the room. That’s very human, and it’s also the layer that quietly limits every other one.",
      cost: "When a leader isn’t grounded, people start managing the leader instead of doing the work. They hold back ideas, wait for permission and stop bringing bad news early. Trust, honest conflict and ownership all struggle to grow above an unsteady foundation.",
      erodes: "Insecurity, performing and needing the credit.",
      leaderMove: "Lead from security, not from a need to be needed.",
      move1: "Pick one decision you would normally keep and hand it over fully this month, with the authority that goes with it. Then resist the urge to step back in.",
      move2: "When a win comes, name the people who made it happen before anyone asks. When pressure comes, pause before you walk into the room." },
    { meaning: "You go first. You admit mistakes, ask for help and assume the best about people, and you’re the same person in private as in public. That makes it safe for everyone around you to be honest too.",
      gives: "Speed and safety. People tell you the truth early, own their mistakes and stop spending energy protecting their image.",
      watch: "Trust can make you slow to address problems, because you’d rather believe the best. Assuming good intent doesn’t mean avoiding the hard conversation.",
      through: "Use the trust you’ve built. Tell your team what you’re working on and ask them to hold you to it. People will help a leader they trust grow.",
      low: "You may be protecting yourself more than you realize: keeping mistakes quiet, handling things alone or holding people at a distance. Your team will match whatever you model.",
      cost: "Without trust, people protect themselves. Meetings become polite, mistakes get hidden and the real conversations happen somewhere else. Healthy conflict can’t grow until people feel safe.",
      erodes: "Self-protection and image management.",
      leaderMove: "Be first to own a mistake, and have their back.",
      move1: "In your next team meeting, name one mistake you’ve made recently and what you learned from it. Say it plainly, without spin.",
      move2: "Ask for help with something real this month, and have one conversation with each person on your team about what matters to them beyond their job." },
    { meaning: "You say what you really think, raise disagreement in the room and challenge ideas without attacking people. You make it normal to argue for the best answer, which is how teams reach better decisions.",
      gives: "Better decisions and real buy-in. When people have been heard, they commit, even to decisions they argued against.",
      watch: "Make sure your directness creates room for others rather than filling it. Ask the quietest person what they think before you share your own view.",
      through: "Use your directness on yourself. Name your growth edge as openly as you’d name a problem in a plan, and invite people to challenge you on it.",
      low: "You may be keeping the peace at the cost of the truth: staying quiet in the room, softening what you really think or letting tension sit. It feels kind in the moment, and it costs the team later.",
      cost: "When conflict is avoided, decisions get made in hallways, problems grow quietly and people stop believing the meeting is where things are decided. Clarity and commitment can’t form above polite silence.",
      erodes: "Polite silence and hallway talk.",
      leaderMove: "Seek to understand first, then fight for ideas, never against people.",
      move1: "In your next three meetings, share your real view on one issue before the decision is made, even if it’s unpopular. Say it with respect, and say it in the room.",
      move2: "When you sense tension, name it within a week rather than waiting for it to pass. Start with a question: “What am I missing here?”" },
    { meaning: "You can explain where things are going, keep your team focused on what matters most and help people see how their work fits the bigger picture. The people around you know what to say yes and no to.",
      gives: "Focus and meaning. People waste less energy, decisions get easier and the work feels like it’s going somewhere.",
      watch: "Clarity in your head isn’t the same as clarity in theirs. Keep checking that your team could describe the direction in their own words.",
      through: "Use your clarity on your own growth. Write down in one sentence what better looks like for you in ninety days, and share it the way you’d share any direction.",
      low: "Your team may be busy without being clear: unsure of the top priorities, unsure how their work connects or watching decisions get revisited. Often the direction is clear to you and simply hasn’t been said enough.",
      cost: "Without a shared picture, people pull in different directions, priorities multiply and decisions fester. It’s hard to collaborate when people aren’t sure what they’re working toward.",
      erodes: "Drift, fuzzy priorities and decisions that fester.",
      leaderMove: "Name the future plainly and often, then decide and move.",
      move1: "Write the direction and your top three priorities on one page. Share it, then ask each person to say it back in their own words. Where their words differ is where to work.",
      move2: "Open every leadership meeting for the next month by linking one piece of work to where you’re headed. Once a decision is made, back it fully, even if you argued against it." },
    { meaning: "You think beyond your own department. You share information, invite input from other areas and help your peers succeed. You build bridges where others build walls.",
      gives: "A team that works as one stone rather than a pile of separate shells. Problems get solved across departments instead of bouncing between them.",
      watch: "Don’t let collaboration become consensus. Inviting everyone’s input is a strength; waiting for everyone to agree before acting isn’t.",
      through: "Use the bridges you’ve built. Ask a peer in another area to partner with you on your growth edge and check in with you each month.",
      low: "You may be leading your own area well while the wider team pays for it: information staying with you, decisions made without others or your area’s goals quietly coming first.",
      cost: "When leaders protect their own areas, silos form, credit gets competed for and the organization works harder for less. Accountability breaks down when everyone is only responsible for their own patch.",
      erodes: "Silos, turf and lone heroes.",
      leaderMove: "Pair people up, build bridges and share the credit.",
      move1: "Before your next big decision, ask a leader from another area for input, and tell them afterward what you did with it.",
      move2: "This month, offer real help to a peer who’s struggling, and share the credit for a win with another area out loud." },
    { meaning: "You follow through on your commitments, hold your team to a high standard and address problems with care rather than tolerating them. You receive feedback with ownership, not excuses.",
      gives: "A team that trusts its own standards. People know what’s expected, and they know it applies to everyone, including you.",
      watch: "High standards can slide into control. Make sure you’re holding people accountable for outcomes rather than taking the work back.",
      through: "Use your follow-through. Make your growth commitment the way you’d make any other commitment: specific, dated and shared with someone who’ll ask you about it.",
      low: "You may be tolerating more than you mean to: letting standards slip, avoiding the conversation about underperformance or quietly taking on work others should own.",
      cost: "When standards slip and nothing happens, your best people notice first. Resentment builds, the bar drops and results get harder to reach, and leaders end up carrying what their team should own.",
      erodes: "Micromanagement, excuses and lowered bars.",
      leaderMove: "Hand over real authority, then expect people’s best.",
      move1: "Name one standard that has quietly slipped and have the conversation about it this month. Address it with care, and be clear about what good looks like.",
      move2: "For the next two weeks, write down every commitment you make in meetings, and either follow through on each one or say early that you can’t." },
    { meaning: "You measure success by team results, keep attention on the few things that matter and deliver on time and to a high standard. You learn quickly from setbacks, and you celebrate other people’s wins.",
      gives: "Momentum. People can see progress, they know what winning looks like and they feel the difference their work makes.",
      watch: "A focus on results can crowd out the people delivering them. Make sure the layers beneath, especially trust and the foundation, aren’t paying for the scoreboard.",
      through: "Use your focus on results. Choose one measure that will tell you your growth edge is improving, and track it like any other goal.",
      low: "Your team may be busy without being effective: lots of activity, unclear measures of success or wins that go by without being celebrated.",
      cost: "Without a clear scoreboard, effort scatters and personal agendas fill the space. People lose sight of the difference their work makes, and energy fades.",
      erodes: "Busyness and personal agendas.",
      leaderMove: "Keep score on what matters most, and show people the difference their work makes.",
      move1: "Choose the three results that matter most this quarter and review them with your team every two weeks.",
      move2: "End each month by naming specific wins and the people behind them, out loud." }
  ];
  var PROMPTS = [
    { id: "w1", text: "My greatest strength as a leader is…" },
    { id: "w2", text: "The one change that would most grow my impact is…" },
    { id: "w3", text: "Under pressure, I tend to…" },
    { id: "w4", text: "People feel most confident around me when…" },
    { id: "w5", text: "If my team rated me, the feedback I’d most expect them to give me is…" }
  ];
  var ASK = ["What’s one thing I could do differently in my leadership?", "When it comes to building trust, what’s one thing I could do differently?", "When it comes to handling disagreement, what’s one thing I could do differently?", "When it comes to setting direction and priorities, what’s one thing I could do differently?", "When it comes to working across the team, what’s one thing I could do differently?", "When it comes to holding the bar high, what’s one thing I could do differently?", "When it comes to delivering results, what’s one thing I could do differently?"];
  var WEEK = ["grounded leadership", "trust", "healthy conflict", "vision", "collaboration", "accountability", "a focus on outcomes"];

  // Steve's blocks, kept from the live site.
  var BLOCKS = {
    guide: { intro: "Many leaders grow well on their own. A coach helps most when:",
      items: [
        { t: "Grounded Leaders scores below 3.0.", layer: "Grounded Leaders", below: 3 },
        { t: "Any layer scores below 3.0.", below: 3 },
        { t: "You’re not sure how your team sees you." },
        { t: "Honest feedback is hard to get, or hard to hear." },
        { t: "You’re leading through big change or a hard decision." },
        { t: "You’ve worked on this before and it hasn’t stuck." }],
      close: "We’ll walk through your report with you and build a 90-day plan you can act on. With our team version, you also see how your peers experience you." },
    teaser: ["The full team version", "Your whole leadership team rates themselves and each other. Each leader receives a personal Leader Report: how they see themselves beside how their peers see them, combined and confidential, with their strengths, growth edge and the biggest gap to explore with a coach."],
    card: ["Go further", "See how your team sees you",
      "In our team version, everyone on your leadership team rates themselves and each other. You receive a personal Leader Report with your peers’ combined view beside your own, your strengths, your growth edge and the biggest gap between the two, and we walk through it with you."]
  };

  var st = { step: "gate", page: 0, name: "", email: "", org: "", role: "", answers: {}, words: {}, commit: "" };
  var app = document.getElementById("app");
  function set(p) { for (var k in p) st[k] = p[k]; render(); }
  var band = function (v) { return v >= 4 ? "Solid stone" : v >= 3 ? "Holding" : "A crack"; };

  function gate() {
    var row = function (a, b) { return '<div style="display: flex; flex-wrap: wrap; gap: 16px">' + a + b + "</div>"; };
    return '<main style="max-width: 1200px; margin: 0 auto; padding: 72px 32px 96px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px; align-items: stretch">' +
      D.gateIntro({ kicker: "About 15 minutes", name: "Leader Assessment",
        intro: "Short statements about how you lead: how grounded you are, how you build trust and handle disagreement, how clear your direction is and how you deliver results. Answer based on what you've actually done, not what you intend to do.",
        checks: ["Your Leader Report: a score for each of the seven layers, from Grounded Leaders to Outcomes", "Your strongest layer and what needs strengthening",
          "A self-assessment, just for you. Want your team’s view too? Get in touch and we’ll run it with your team.",
          "Results are yours to keep, and a copy comes to us. We never sell or share your email."], after: D.teaser(BLOCKS.teaser) }) +
      '<section class="dn-card" aria-labelledby="start-heading" style="flex: 1 1 420px; background: ' + C.cream + '; border-radius: 10px; padding: 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px">' +
      '<h2 id="start-heading" style="margin: 0; font-family: ' + SERIF + '; font-size: 30px; line-height: 36px; font-weight: 500; color: ' + C.teal + '">Where should we send your results?</h2>' +
      D.field("f-name", "Name", "text", "name", st.name) + D.field("f-email", "Email", "email", "email", st.email) +
      row(D.field("f-role", "Your role", "text", "organization-title", st.role, "flex: 1 1 180px"), D.field("f-org", "Organization", "text", "organization", st.org, "flex: 1 1 180px")) +
      '<button type="button" data-act="start" ' + (/.+@.+\..+/.test(st.email) ? "" : "disabled") + ' style="' + S.btnTeal + '">Start the assessment</button>' +
      "</section></main>";
  }

  function prep() {
    return D.prep({ lead: "An honest look at the leader beneath the team. The more honest you are, the more useful your report will be.",
      cards: [["Set aside 15 minutes", "Forty short statements across the seven layers of the Coquina Team Model."],
        ["Find a quiet, focused space", "Somewhere you won’t be interrupted, so you can think honestly."],
        ["Rate what you’ve actually done", "Think about the past six months, not what you intend or hope."],
        ["Go with your first honest answer", "There are no wrong answers here, only honest, useful ones."]],
      receive: "Your Leader Report: a score for each of the seven layers, your strengths, your growth edge and questions to help you reflect.",
      box2: ["Your results are confidential", "Your results are shared only with Coquina Leadership, and never beyond us."],
      quote: "Every layer stands on the one beneath it, and every team stands on its leaders." });
  }

  function quiz() {
    var p = st.page, L = LAYERS[p];
    var items = L.qs.map(function (q, i) { var n = starts[p] + i + 1; return { n: n, text: q, v: st.answers[n] }; });
    return D.quiz({ pageNo: p + 1, pages: 7, answered: Object.keys(st.answers).length, total: TOTAL, name: L.name, tagline: L.tagline, intro: L.intro,
      scaleNote: "How true is each statement of you over the past six months?", items: items,
      pageDone: items.every(function (it) { return it.v; }), last: p === 6, finishLabel: "Last step" });
  }

  function words() {
    return '<main style="max-width: 860px; margin: 0 auto; padding: 56px 32px 96px; box-sizing: border-box; display: flex; flex-direction: column; gap: 24px">' +
      '<div style="display: flex; flex-direction: column; gap: 10px"><div style="' + S.eyebrow + '">Last step · Optional</div><h1 style="margin: 0; font-family: ' + SERIF + '; font-size: 40px; line-height: 48px; font-weight: 500; color: ' + C.teal + '">In your <em style="' + S.em + '">own words</em></h1></div>' +
      PROMPTS.map(function (q) {
        return '<div style="background: ' + C.cream + '; border-radius: 10px; padding: 22px 26px; display: flex; flex-direction: column; gap: 12px"><label for="' + q.id + '" style="font-family: ' + SERIF + '; font-size: 19px; line-height: 27px; color: ' + C.ink + '">' + q.text + "</label>" +
          '<textarea id="' + q.id + '" data-word="' + q.id + '" rows="3" style="font: inherit; font-size: 16px; padding: 14px 16px; border-radius: 8px; border: 1px solid ' + C.stone + '; background: ' + C.paper + '; color: ' + C.ink + '; box-sizing: border-box; width: 100%; resize: vertical">' + esc(st.words[q.id] || "") + "</textarea></div>";
      }).join("") +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 8px"><button type="button" data-act="backToQuiz" style="' + S.btnBack + '">Back</button><button type="button" data-act="finish" style="' + S.btnTeal + '">See my Leader Report</button></div></main>';
  }

  function compute() {
    var s = st;
    var scores = LAYERS.map(function (l, li) { var sum = 0; for (var i = 1; i <= l.qs.length; i++) sum += s.answers[starts[li] + i] || 0; return { li: li, name: l.name, avg: sum / l.qs.length }; });
    var byHigh = scores.slice().sort(function (a, b) { return b.avg - a.avg || a.li - b.li; });
    var byLow = scores.slice().sort(function (a, b) { return a.avg - b.avg || a.li - b.li; });
    var lowsFor = function (li) { return LAYERS[li].qs.map(function (q, i) { return { v: s.answers[starts[li] + i + 1] || 0, text: q }; }).filter(function (x) { return x.v > 0 && x.v <= 3; }).sort(function (a, b) { return a.v - b.v; }); };
    var sB = byHigh[0], gB = byLow[0];
    var tie = byLow.length > 1 && Math.abs(byLow[1].avg - gB.avg) < 0.001;
    var mk = function (r) { var o = { name: LAYERS[r.li].name, tagline: LAYERS[r.li].tagline, avg: r.avg.toFixed(1) }; for (var k in GUIDE[r.li]) o[k] = GUIDE[r.li][k]; return o; };
    var allAvg = scores.reduce(function (a, r) { return a + r.avg; }, 0) / scores.length;
    var spread = byHigh[0].avg - byLow[0].avg;
    var flags = [];
    if (allAvg >= 4.6) flags.push({ title: "A note on how you answered", text: "You rated yourself highly almost everywhere. That may well be true. It’s also the most common pattern in self-assessments, so read the order of your layers more than the scores, and pay close attention to any statement you scored below 5." });
    if (allAvg <= 2.5) flags.push({ title: "A note on how you answered", text: "You were hard on yourself across the board. The order of your layers is more trustworthy than the scores themselves, which are likely understated." });
    if (spread <= 0.3) flags.push({ title: "An even stone", text: "Your layers are close together, so the individual statements you scored lowest will tell you more than the layer averages. You’ll find them in section 03." });
    else if (byHigh[0].avg - byHigh[1].avg <= 0.2) flags.push({ title: "Close call at the top", text: byHigh[0].name + " and " + byHigh[1].name + " finished within " + (byHigh[0].avg - byHigh[1].avg).toFixed(1) + " of each other. Read both as strengths." });
    var fAvg = scores[0].avg, growIsF = gB.li === 0;
    var foundationRead = growIsF ? "This is also your growth edge, so it’s the clearest place to start. A crack in the foundation shows up in every layer above it, and it responds quickly to small, honest changes, especially with someone walking alongside you."
      : fAvg >= 4 ? "Your foundation is solid. That gives your team something rare: a leader they don’t have to manage. Keep it strong by continuing to seek out feedback and coaching, because security that stops growing slowly turns into certainty."
      : fAvg >= 3 ? "Your foundation is holding, with a few soft places. Small shifts here, like handing over one real decision or staying steady in one hard meeting, will lift everything above it."
      : "This is worth attention even before your growth edge. A crack in the foundation shows up in every layer above it. The good news is that it responds quickly to small, honest changes, especially with someone walking alongside you.";
    var wordsOut = PROMPTS.filter(function (q) { return (s.words[q.id] || "").trim(); }).map(function (q) { return { q: q.text, a: s.words[q.id].trim() }; });
    return { scores: scores, sB: sB, gB: gB, strong: mk(sB), grow: mk(gB), flags: flags, foundationRead: foundationRead, growLows: lowsFor(gB.li), foundLows: growIsF ? [] : lowsFor(0),
      growIntro: "This is your lowest-scoring layer" + (tie ? " (where layers tied, we’ve chosen the one nearer the foundation)" : "") + ". It’s the most useful part of this report, because small changes here lift everything above it.",
      growStart: gB.li === 0 ? "Start with grounded leadership" : "Start with " + LAYERS[gB.li].name, wordsOut: wordsOut, date: D.dateStr() };
  }

  function results() {
    var R = compute(), g = R.grow, sg = R.strong, T = D.T, CORM = D.CORM, L = D.LBL, LD = D.LBL_D, RS = D.R;
    var track = "linear-gradient(to right, " + T.band1 + " 0%, " + T.band1 + " 50%, " + T.band2 + " 50%, " + T.band2 + " 75%, " + T.band3 + " 75%, " + T.band3 + " 100%)";
    var bars = R.scores.slice().reverse().map(function (r) {
      var pct = Math.max(0, Math.min(100, (r.avg - 1) / 4 * 100));
      var isF = r.li === 0;
      return '<div class="dn-bar" style="display: grid; grid-template-columns: minmax(150px, 200px) minmax(0, 1fr) 120px; column-gap: 18px; align-items: center; padding: 9px 0; border-bottom: 1px solid ' + (isF ? T.dash : T.sand) + '">' +
        '<span style="font-size: 14.5px; font-weight: 600; color: ' + T.ink + '"><span style="font-size: 11px; color: ' + T.goldText + '; margin-right: 8px">0' + (r.li + 1) + "</span>" + r.name + "</span>" +
        '<div style="position: relative; height: 20px; border-radius: 3px; background: ' + track + '">' +
        '<div style="position: absolute; left: 0; top: 8px; height: 4px; width: ' + pct.toFixed(1) + '%; border-radius: 2px; background: ' + T.teal + '"></div>' +
        '<div aria-hidden="true" style="position: absolute; top: 3px; left: calc(' + pct.toFixed(1) + '% - 7px); width: 14px; height: 14px; transform: rotate(45deg); background: ' + T.gold + '; border: 1.5px solid ' + T.goldText + '; box-sizing: border-box"></div></div>' +
        '<span style="font-size: 14px; color: ' + T.muted + '; text-align: right"><strong style="color: ' + T.teal + '; font-size: 15px">' + r.avg.toFixed(1) + "</strong> · " + band(r.avg) + "</span></div>";
    }).join("");
    var scaleRow = '<div class="dn-bar dn-scale-row" style="display: grid; grid-template-columns: minmax(150px, 200px) minmax(0, 1fr) 120px; column-gap: 18px; font-size: 11px; color: ' + T.muted + '"><span></span><div style="display: flex; justify-content: space-between"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><span></span></div>';
    var sw = function (st2, t) { return '<span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 20px; height: 12px; border-radius: 2px; ' + st2 + '"></span>' + t + "</span>"; };
    var legend = '<div style="display: flex; flex-wrap: wrap; gap: 8px 22px; padding-top: 8px; font-size: 13px; color: ' + T.ink + '">' +
      '<span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 12px; height: 12px; transform: rotate(45deg); background: ' + T.gold + '; border: 1.5px solid ' + T.goldText + '; box-sizing: border-box"></span>You</span>' +
      sw("background: " + T.band3, "Solid stone 4.0–5.0") + sw("background: " + T.band2, "Holding 3.0–3.9") + sw("background: " + T.band1 + "; border: 1px solid " + T.sand, "A crack below 3.0") + "</div>";
    var lowList = function (list) { return '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px">' + list.map(function (x) { return '<li style="display: flex; gap: 12px; font-size: 15px; line-height: 23px; color: ' + T.ink + '"><strong style="flex: none; width: 38px; color: ' + T.goldText + '">' + x.v + " / 5</strong><span>" + x.text + "</span></li>"; }).join("") + "</ul>"; };
    var strongLine = '<div style="border-top: 1px solid rgba(212,174,106,0.3); padding-top: 16px; display: flex; flex-direction: column; gap: 6px"><span style="' + LD + '; font-size: 10px">Your strongest layer</span>' +
      '<span style="font-family: ' + CORM + '; font-size: 40px; line-height: 44px; font-weight: 600; color: ' + T.cream + '">' + sg.name + ' <em style="font-style: italic; font-size: 26px; color: ' + T.gold + '">' + sg.tagline + "</em></span>" +
      '<span style="font-size: 16px; line-height: 25px; color: ' + T.soft + '">Your place to start growing: <strong style="color: ' + T.cream + '">' + g.name + "</strong></span></div>";
    var head = D.reportHead({ left: "Coquina Leadership · Confidential", right: "Self-assessment", title: "Leader", meta: [["Name", st.name.trim() || "—"], ["Role", st.role.trim() || "—"], ["Date", R.date]], extra: strongLine });
    var inner = D.note("Your report is on its way to <strong>" + esc(st.email) + "</strong>, and a copy has gone to Steve and Dan at Coquina Leadership.") +
      D.flags(R.flags) +
      '<section aria-label="Your stone at a glance" style="display: flex; flex-direction: column; gap: 16px">' + D.sectionTitle("01", "Your stone", "at a glance") +
      '<p style="' + RS.body + '">Each layer stands on the one beneath it, so read this from the bottom up. A crack low in the stone matters more than one near the top, because everything above it is carrying the weight.</p>' +
      '<div style="display: flex; flex-direction: column"><div class="dn-bar dn-bar-head" style="display: grid; grid-template-columns: minmax(150px, 200px) minmax(0, 1fr) 120px; column-gap: 18px; padding-bottom: 8px; border-bottom: 1px solid ' + T.sandLine + '"><span style="' + L + '; font-size: 10px">Layer</span><span style="' + L + '; font-size: 10px">Your score (1–5)</span><span style="' + L + '; font-size: 10px; text-align: right">You</span></div>' + bars + scaleRow + legend + "</div>" +
      '<p style="' + RS.small + '">These scores describe how you see your own leadership over the past six months. They measure habits, not your worth or your potential.</p></section>' +
      '<section aria-label="Your strongest layer" style="' + RS.section + '">' + D.sectionTitle("02", "Your strongest layer · " + sg.name, sg.avg) +
      '<p style="' + RS.lead + '">' + sg.meaning + '</p><p style="' + RS.body + '">Because it comes naturally, this is the part of your leadership you probably notice least. It still takes effort, but it has become second nature, and your team is relying on it whether or not anyone has said so.</p>' +
      '<div class="dn-grid2 tight"><div style="' + RS.cardTeal + '"><span style="' + LD + '">What it gives your team</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">' + sg.gives + "</p></div>" +
      '<div style="' + RS.cardDash + '"><span style="' + L + '">Watch for</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.ink + '">' + sg.watch + "</p></div></div></section>" +
      '<section aria-label="Your growth edge" style="' + RS.section + '">' + D.sectionTitle("03", "Your growth edge · " + g.name, g.avg) +
      '<p style="' + RS.body + '">' + R.growIntro + '</p><p style="' + RS.lead + '">' + g.low + "</p>" +
      '<div style="' + RS.cardDash + '"><span style="' + L + '">What you told us</span>' +
      (R.growLows.length ? lowList(R.growLows) : '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '">You didn’t score any statement here below 4, so this layer is holding. Look at the ones you gave a 4 rather than a 5. That’s where the next step is.</p>') + "</div>" +
      '<p style="' + RS.body + '"><strong style="color: ' + T.teal + '">Why it matters.</strong> ' + g.cost + '</p><p style="' + RS.body + '"><strong style="color: ' + T.teal + '">What tends to erode it.</strong> ' + g.erodes + "</p>" +
      '<p style="' + RS.small + '">A growth edge is not a flaw to hide. It’s the place where a small, honest change will make the biggest difference to you and to your team.</p></section>' +
      '<section aria-label="The foundation" style="' + RS.section + '">' + D.sectionTitle("04", "The foundation · Grounded Leaders", R.scores[0].avg.toFixed(1)) +
      '<p style="' + RS.body + '">Every team stands on its leaders. This layer asks whether you lead from security or from a need to be needed, and it shapes every layer above it.</p><p style="' + RS.lead + '">' + R.foundationRead + "</p>" +
      (R.foundLows.length ? '<div style="' + RS.cardSand + '"><span style="' + L + '; color: ' + T.teal + '">Statements to look at closely</span>' + lowList(R.foundLows) + "</div>" : "") + "</section>" +
      '<section aria-label="Your next moves" style="display: flex; flex-direction: column; gap: 20px; border-top: 1px solid ' + T.sand + '; padding-top: 36px">' + '<div class="dn-keep" style="display: flex; flex-direction: column; gap: 20px">' + D.sectionTitle("05", "What to do", "differently from here") +
      '<p style="' + RS.body + '">You don’t need to change everything. Small, specific changes, kept up for ninety days, are what move a layer.</p>' +
      D.step(1, R.growStart, [g.move1, g.move2], '<p style="margin: 0; font-family: ' + CORM + '; font-size: 19px; line-height: 26px; font-style: italic; color: ' + T.goldItalic + '">The leader’s move: ' + g.leaderMove + "</p>") + "</div>" +
      D.step(2, "Grow it through your strength", ["Don’t try to become a different leader. Use what already comes naturally. " + sg.through]) +
      D.step(3, "Ask two people one question", ["Choose two people who see you lead every week. Ask them: “" + ASK[R.gB.li] + "” Listen, thank them and don’t explain yourself. Their answer is the other half of this report."]) +
      D.step(4, "Make one 90-day commitment", ["Before you write it, sit with two questions. Which statement was hardest to score honestly? And where does " + WEEK[R.gB.li] + " show up in your week?"],
        '<label for="commit" style="' + L + '; padding-top: 6px">My 90-day commitment</label>' +
        '<textarea id="commit" data-commit="1" rows="3" style="font: inherit; font-size: 16px; padding: 14px 16px; border-radius: 6px; border: 1px solid ' + T.sandLine + '; background: ' + T.card + '; color: ' + T.ink + '; box-sizing: border-box; width: 100%; resize: vertical">' + esc(st.commit) + "</textarea>" +
        '<div class="dn-print-only dn-commit-print">' + esc(st.commit) + "</div>" +
        '<p style="margin: 0; font-size: 14px; line-height: 22px; font-style: italic; color: ' + T.muted + '">Make it small enough to keep and specific enough to notice, then tell one person you’ve made it.</p>') + "</section>" +
      (R.wordsOut.length ? '<section aria-label="In your own words" style="' + RS.card + '; gap: 12px; padding: 24px 28px"><span style="' + L + '">In your own words</span>' +
        R.wordsOut.map(function (w) { return '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '"><strong style="font-weight: 600; color: ' + T.teal + '">' + w.q + "</strong> " + esc(w.a) + "</p>"; }).join("") + "</section>" : "") +
      D.coquinaBlocks(BLOCKS, R.scores) +
      D.finale('<p style="margin: 0; font-size: 13px; line-height: 19px; color: ' + T.muted + '"><strong>Confidential.</strong> Your results are shared only with Coquina Leadership, and never beyond us.</p>');
    return D.reportWrap(head, inner);
  }

  function render() {
    app.innerHTML = st.step === "gate" ? gate() : st.step === "prep" ? prep() : st.step === "quiz" ? quiz() : st.step === "words" ? words() : results();
    document.body.classList.toggle("dn-on-report", st.step === "results");
    window.scrollTo(0, 0);
  }

  app.addEventListener("input", function (e) {
    var t = e.target, id = t.id;
    if (id === "f-name") st.name = t.value;
    if (id === "f-org") st.org = t.value;
    if (id === "f-role") st.role = t.value;
    if (id === "f-email") { st.email = t.value; var b = app.querySelector('[data-act="start"]'); if (b) b.disabled = !/.+@.+\..+/.test(st.email); }
    if (t.dataset.word) st.words[t.dataset.word] = t.value;
    if (t.dataset.commit) { st.commit = t.value; var cp = app.querySelector(".dn-commit-print"); if (cp) cp.textContent = t.value; }
  });
  app.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    if (b.dataset.n) { st.answers[+b.dataset.n] = +b.dataset.v; var y = window.scrollY; render(); window.scrollTo(0, y); return; }
    var a = b.dataset.act;
    if (a === "start") set({ step: "prep" });
    else if (a === "toGate") set({ step: "gate" });
    else if (a === "begin") set({ step: "quiz", page: 0 });
    else if (a === "back") set(st.page === 0 ? { step: "prep" } : { page: st.page - 1 });
    else if (a === "next") set({ page: st.page + 1 });
    else if (a === "finish" && st.step === "quiz") set({ step: "words" });
    else if (a === "backToQuiz") set({ step: "quiz", page: LAYERS.length - 1 });
    else if (a === "finish") {
      var R = compute(), ans = [];
      LAYERS.forEach(function (l, li) { l.qs.forEach(function (q, i) { ans.push({ n: starts[li] + i + 1, layer: l.name, statement: q, score: st.answers[starts[li] + i + 1] || 0 }); }); });
      D.sendToCoquina({ type: "leader", name: st.name, email: st.email, org: st.org, role: st.role, date: R.date,
        layers: R.scores.map(function (r) { return { name: r.name, score: r.avg.toFixed(1) + " / 5", band: band(r.avg) }; }),
        strongest: LAYERS[R.sB.li].name + " (" + R.sB.avg.toFixed(1) + ")", focus: LAYERS[R.gB.li].name + " (" + R.gB.avg.toFixed(1) + ")",
        answers: ans, words: R.wordsOut });
      set({ step: "results" });
    }
    else if (a === "pdf") { try { window.print(); } catch (err) {} }
    else if (a === "retake") set({ step: "prep", page: 0, answers: {}, words: {}, commit: "" });
  });

  var demo = new URLSearchParams(location.search).get("demo");
  if (demo) {
    var sample = [4, 4, 5, 3, 4, 3, 2, 4, 3, 4, 4, 3, 5, 4, 5, 3, 2, 4, 4, 3, 4, 4, 3, 4, 4, 5, 4, 4, 5, 5, 3, 5, 4, 4, 3, 4, 4, 5, 3, 5];
    st.name = "Jordan Ellis"; st.email = "jordan@example.com"; st.org = "Sample Organization"; st.role = "Executive Director";
    if (demo === "prep") st.step = "prep";
    else if (/^quiz-\d$/.test(demo)) { st.step = "quiz"; st.page = +demo.slice(5) - 1; }
    else if (demo === "words") st.step = "words";
    else if (demo === "results") { st.step = "results"; sample.forEach(function (v, i) { st.answers[i + 1] = v; });
      st.words = { w1: "Seeing potential in people and giving them room to grow.", w3: "Take the work back myself." }; }
  }
  render();
})();

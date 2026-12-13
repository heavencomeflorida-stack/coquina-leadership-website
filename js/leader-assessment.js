// Coquina Leader Assessment — Dan's version, rendered for the live site.
(function boot() {
  if (!document.getElementById("app") || !window.DAN) return setTimeout(boot, 30);
  var D = window.DAN, C = D.C, S = D.S, SERIF = D.SERIF, esc = D.esc;
  var LAYERS = [
    { name: "Grounded Leaders", tagline: "The foundation", intro: "What the whole team stands on. Leaders secure in who they are free their people to flourish.", qs: [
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
      erodes: "Needing to be needed, keeping score of credit and letting pressure show up in the room.",
      leaderMove: "Lead from security, not from a need to be needed.",
      move1: "Pick one decision you would normally keep and hand it over fully this month, with the authority that goes with it. Then resist the urge to step back in.",
      move2: "When a win comes, name the people who made it happen before anyone asks. When pressure comes, pause before you walk into the room." },
    { meaning: "You go first. You admit mistakes, ask for help and assume the best about people, and you’re the same person in private as in public. That makes it safe for everyone around you to be honest too.",
      gives: "Speed and safety. People tell you the truth early, own their mistakes and stop spending energy protecting their image.",
      watch: "Trust can make you slow to address problems, because you’d rather believe the best. Assuming good intent doesn’t mean avoiding the hard conversation.",
      through: "Use the trust you’ve built. Tell your team what you’re working on and ask them to hold you to it. People will help a leader they trust grow.",
      low: "You may be protecting yourself more than you realize: keeping mistakes quiet, handling things alone or holding people at a distance. Your team will match whatever you model.",
      cost: "Without trust, people protect themselves. Meetings become polite, mistakes get hidden and the real conversations happen somewhere else. Healthy conflict can’t grow until people feel safe.",
      erodes: "Mistakes handled harshly, leaders who never admit their own and people who only know each other by job title.",
      leaderMove: "Be first to own a mistake, and have their back.",
      move1: "In your next team meeting, name one mistake you’ve made recently and what you learned from it. Say it plainly, without spin.",
      move2: "Ask for help with something real this month, and have one conversation with each person on your team about what matters to them beyond their job." },
    { meaning: "You say what you really think, raise disagreement in the room and challenge ideas without attacking people. You make it normal to argue for the best answer, which is how teams reach better decisions.",
      gives: "Better decisions and real buy-in. When people have been heard, they commit, even to decisions they argued against.",
      watch: "Make sure your directness creates room for others rather than filling it. Ask the quietest person what they think before you share your own view.",
      through: "Use your directness on yourself. Name your growth edge as openly as you’d name a problem in a plan, and invite people to challenge you on it.",
      low: "You may be keeping the peace at the cost of the truth: staying quiet in the room, softening what you really think or letting tension sit. It feels kind in the moment, and it costs the team later.",
      cost: "When conflict is avoided, decisions get made in hallways, problems grow quietly and people stop believing the meeting is where things are decided. Clarity and commitment can’t form above polite silence.",
      erodes: "Valuing harmony over honesty, decisions agreed before the meeting starts and no clear moment to disagree before a call is made.",
      leaderMove: "Seek to understand first, then fight for ideas, never against people.",
      move1: "In your next three meetings, share your real view on one issue before the decision is made, even if it’s unpopular. Say it with respect, and say it in the room.",
      move2: "When you sense tension, name it within a week rather than waiting for it to pass. Start with a question: “What am I missing here?”" },
    { meaning: "You can explain where things are going, keep your team focused on what matters most and help people see how their work fits the bigger picture. The people around you know what to say yes and no to.",
      gives: "Focus and meaning. People waste less energy, decisions get easier and the work feels like it’s going somewhere.",
      watch: "Clarity in your head isn’t the same as clarity in theirs. Keep checking that your team could describe the direction in their own words.",
      through: "Use your clarity on your own growth. Write down in one sentence what better looks like for you in ninety days, and share it the way you’d share any direction.",
      low: "Your team may be busy without being clear: unsure of the top priorities, unsure how their work connects or watching decisions get revisited. Often the direction is clear to you and simply hasn’t been said enough.",
      cost: "Without a shared picture, people pull in different directions, priorities multiply and decisions fester. It’s hard to collaborate when people aren’t sure what they’re working toward.",
      erodes: "Priorities that change without explanation, too many “top” priorities and meetings that end without clear decisions.",
      leaderMove: "Name the future plainly and often, then decide and move.",
      move1: "Write the direction and your top three priorities on one page. Share it, then ask each person to say it back in their own words. Where their words differ is where to work.",
      move2: "Open every leadership meeting for the next month by linking one piece of work to where you’re headed. Once a decision is made, back it fully, even if you argued against it." },
    { meaning: "You think beyond your own department. You share information, invite input from other areas and help your peers succeed. You build bridges where others build walls.",
      gives: "A team that works together rather than in separate silos. Problems get solved across departments instead of bouncing between them.",
      watch: "Don’t let collaboration become consensus. Inviting everyone’s input is a strength; waiting for everyone to agree before acting isn’t.",
      through: "Use the bridges you’ve built. Ask a peer in another area to partner with you on your growth edge and check in with you each month.",
      low: "You may be leading your own area well while the wider team pays for it: information staying with you, decisions made without others or your area’s goals quietly coming first.",
      cost: "When leaders protect their own areas, silos form, credit gets competed for and the organization works harder for less. Accountability breaks down when everyone is only responsible for their own patch.",
      erodes: "Goals and rewards that are only individual, competition for credit and teams too busy to notice when someone is struggling.",
      leaderMove: "Pair people up, build bridges and share the credit.",
      move1: "Before your next big decision, ask a leader from another area for input, and tell them afterward what you did with it.",
      move2: "This month, offer real help to a peer who’s struggling, and share the credit for a win with another area out loud." },
    { meaning: "You follow through on your commitments, hold your team to a high standard and address problems with care rather than tolerating them. You receive feedback with ownership, not excuses.",
      gives: "A team that trusts its own standards. People know what’s expected, and they know it applies to everyone, including you.",
      watch: "High standards can slide into control. Make sure you’re holding people accountable for outcomes rather than taking the work back.",
      through: "Use your follow-through. Make your growth commitment the way you’d make any other commitment: specific, dated and shared with someone who’ll ask you about it.",
      low: "You may be tolerating more than you mean to: letting standards slip, avoiding the conversation about underperformance or quietly taking on work others should own.",
      cost: "When standards slip and nothing happens, your best people notice first. Resentment builds, the bar drops and results get harder to reach, and leaders end up carrying what their team should own.",
      erodes: "An unclear standard, different rules for different people and waiting for the leader to raise every concern.",
      leaderMove: "Hand over real authority, then expect people’s best.",
      move1: "Name one standard that has quietly slipped and have the conversation about it this month. Address it with care, and be clear about what good looks like.",
      move2: "For the next two weeks, write down every commitment you make in meetings, and either follow through on each one or say early that you can’t." },
    { meaning: "You measure success by team results, keep attention on the few things that matter and deliver on time and to a high standard. You learn quickly from setbacks, and you celebrate other people’s wins.",
      gives: "Momentum. People can see progress, they know what winning looks like and they feel the difference their work makes.",
      watch: "A focus on results can crowd out the people delivering them. Make sure the layers beneath, especially trust and the foundation, aren’t paying for the scoreboard.",
      through: "Use your focus on results. Choose one measure that will tell you your growth edge is improving, and track it like any other goal.",
      low: "Your team may be busy without being effective: lots of activity, unclear measures of success or wins that go by without being celebrated.",
      cost: "Without a clear scoreboard, effort scatters and personal agendas fill the space. People lose sight of the difference their work makes, and energy fades.",
      erodes: "Unclear measures of success, progress that’s never reviewed and wins that pass without anyone noticing.",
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

  // ---------- Leader Report v2 (Dan's instructions, Changes 1-14) ----------
  var LOW_PHRASE = ["", "admit what they don’t know", "say the hard thing", "commit to a clear direction", "share credit and information", "hold others to the standard", "keep the team focused on results"];
  var SEE_STRONG = ["Safe to bring you bad news, and free to take real ownership.", "Safe to admit mistakes and ask for help, because you do it first.", "They know where you stand, and they know they can push back.", "Clear on where you’re headed and how their work fits.", "Easy to work with and quick to include them.", "Clear standards, kept by everyone - including you.", "Focused on what matters - and they see work get finished and celebrated."];
  var SEE_LOW = ["When decisions come back to you, your team may hear “I don’t trust you with this” - even when you mean “I don’t want to burden you.”", "They may feel they need to look capable around you rather than be honest.", "They may not know where you really stand - and may read your silence as agreement.", "They may be working hard on different things, unsure which ones matter most.", "They may feel they’re competing with other areas rather than working with them.", "Strong performers may quietly carry the rest, wondering why nothing changes.", "They may feel busy without seeing much get finished."];
  var USE_STRENGTH = [
    function () { return "Your security makes honest change easier. Name your growth edge out loud with your team and ask them to tell you when they see it."; },
    function (g) { return "People already trust your intentions. Use that to go first on " + g + " - it’s safer for you than you think."; },
    function (g) { return "You already say the hard thing. Use that honesty to ask for feedback on " + g + "."; },
    function (g) { return "You already make the direction clear. Tie " + g + " to it, so the change has a reason everyone understands."; },
    function () { return "You already gather input across teams. Add one question to that habit: “What’s the strongest case against this?” It makes disagreement part of how you collaborate, not a break from it."; },
    function (g) { return "You already keep your commitments. Treat " + g + " as one more, and ask someone to hold you to it."; },
    function (g) { return "You already deliver. Set one measurable goal for " + g + " and review it like any other result."; }];
  var SIT = ["Which decision am I holding on to that someone else is ready for?", "Where would admitting a mistake help my team more than it costs me?", "What am I thinking right now that I haven’t said in the room?", "Would my team name the same top three priorities I would?", "When does including everyone slow us down?", "Whose underperformance am I tolerating, and what is it costing them?", "What would a real win look like for us 90 days from now?"];
  var HIGH_PH = { 5: "You believe in people", 2: "You give your people the credit" };
  var LOW_PH = { 7: "trusting them with real decisions", 6: "staying steady when it counts", 9: "asking for the feedback you give so freely" };
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function fmtDate(d) { var n = d.getDate(), sf = (n % 10 === 1 && n !== 11) ? "st" : (n % 10 === 2 && n !== 12) ? "nd" : (n % 10 === 3 && n !== 13) ? "rd" : "th"; return MONTHS[d.getMonth()] + " " + n + sf + ", " + d.getFullYear(); }
  function lcFirst(t) { t = String(t || "").trim().replace(/[.!\s]+$/, ""); return t.charAt(0).toLowerCase() + t.slice(1); }

  function compute() {
    var s = st, A = function (n) { return s.answers[n] || 0; };
    var scores = LAYERS.map(function (l, li) { var sum = 0; for (var i = 1; i <= l.qs.length; i++) sum += A(starts[li] + i); return { li: li, name: l.name, avg: Math.round(sum / l.qs.length * 10) / 10 }; });
    var byHigh = scores.slice().sort(function (a, b) { return b.avg - a.avg || a.li - b.li; });
    var byLow = scores.slice().sort(function (a, b) { return a.avg - b.avg || a.li - b.li; });
    var strong = byHigh[0], low = byLow[0], gl = scores[0];
    var all = []; LAYERS.forEach(function (l, li) { l.qs.forEach(function (q, i) { var n = starts[li] + i + 1; all.push({ n: n, li: li, layer: l.name, text: q, v: A(n) }); }); });
    var minV = Math.min.apply(null, all.map(function (q) { return q.v; }));
    var glLow = all.filter(function (q) { return q.li === 0; }).some(function (q) { return q.v <= 2; });
    var startLi = (glLow || gl.avg - low.avg <= 0.5) ? 0 : low.li;
    var start = scores[startLi];
    // highest & lowest statements (Change 6)
    function pick(desc, exclude) {
      var out = [], pool = all.filter(function (q) { return exclude.indexOf(q.n) < 0; });
      while (out.length < 3 && pool.length) {
        var best = desc ? Math.max.apply(null, pool.map(function (q) { return q.v; })) : Math.min.apply(null, pool.map(function (q) { return q.v; }));
        var cands = pool.filter(function (q) { return q.v === best; });
        var used = out.map(function (q) { return q.li; });
        cands.sort(function (a, b) { return (used.indexOf(a.li) >= 0) - (used.indexOf(b.li) >= 0) || a.li - b.li || a.n - b.n; });
        out.push(cands[0]); pool = pool.filter(function (q) { return q.n !== cands[0].n; });
      }
      return out;
    }
    var highs = pick(true, []), lows = pick(false, highs.map(function (q) { return q.n; }));
    var both = null;
    highs.forEach(function (h) { if (both === null && lows.some(function (l) { return l.li === h.li; })) both = h.li; });
    var hlNote = "";
    if (both !== null) {
      if (both === 0) {
        var hp = null, lp = null;
        highs.forEach(function (h) { if (h.li === 0 && hp === null && HIGH_PH[h.n]) hp = HIGH_PH[h.n]; });
        lows.forEach(function (l) { if (l.li === 0 && lp === null && LOW_PH[l.n]) lp = LOW_PH[l.n]; });
        hlNote = (hp && lp) ? "Your foundation holds both your highest and your lowest statements. " + hp + " - the next step is " + lp + "."
          : "Your foundation holds both your highest and your lowest statements - the gap between them is where to look first.";
      } else hlNote = "Your " + LAYERS[both].name + " layer holds both your highest and your lowest statements - the gap between them is where to look first.";
    }
    // What we notice (Change 5)
    var items = [], fmt = function (v) { return v.toFixed(1); };
    var pA = strong.avg - low.avg >= 1.0, collabHC = strong.li === 4 && low.li === 2;
    var a31 = A(31), a35 = A(35), pB = low.li === 2 && a31 <= 3 && a35 <= 3;
    var bSent = "It shows up beyond conflict too: calling out peers when standards slip and addressing underperformance both scored " + (a31 === a35 ? a31 + " / 5." : "").trim();
    if (pB && a31 !== a35) bSent = "It shows up beyond conflict too: calling out peers when standards slip and addressing underperformance scored " + a31 + " / 5 and " + a35 + " / 5.";
    var applied = [];
    if (pA) {
      var it;
      if (collabHC) it = { h: "You bring people together - and it may be keeping hard conversations quiet.", t: "Collaboration is your strongest layer (" + fmt(strong.avg) + ") and Healthy Conflict your lowest (" + fmt(low.avg) + "). Leaders who are great at including people often protect that harmony by holding back what they really think." };
      else if (strong.li === 6 && (low.li === 1 || low.li === 0)) it = { h: "You deliver - but it may be costing more than it shows.", t: "Outcomes is your strongest layer (" + fmt(strong.avg) + ") and " + low.name + " your lowest (" + fmt(low.avg) + "). Leaders who drive hard for results can quietly carry the weight themselves, or move faster than their team’s trust can follow." };
      else it = { h: "Your greatest strength and your growth edge may be connected.", t: strong.name + " is your strongest layer (" + fmt(strong.avg) + ") and " + low.name + " your lowest (" + fmt(low.avg) + "). It’s worth asking whether being strong at one makes the other harder." };
      if (pB) it.t += " " + bSent;
      items.push(it); applied.push("A");
    } else if (pB) { items.push({ h: "Hard conversations may be getting put off.", t: bSent }); applied.push("B"); }
    if (scores[1].avg >= 4.0 && scores[2].avg <= 3.5) { items.push({ h: "You have trust in the bank - and you’re not spending it yet.", t: "Trust scores " + fmt(scores[1].avg) + ". Your team likely believes you mean well, which makes honest disagreement far safer than it feels. You can afford to say the harder thing." }); applied.push("C"); }
    var own = A(7), steady = A(6), pD = own <= 2 || steady <= 2;
    if (pD) {
      var named = own <= steady ? { n: 7, v: own, short: "handing over real ownership" } : { n: 6, v: steady, short: "staying steady under pressure" };
      var lead = (named.v === minV ? "Your lowest statement is " : "One of your lower statements is ") + named.short + " (" + named.v + " / 5)";
      var w3 = (s.words.w3 || "").trim();
      lead += w3 ? ", and in your own words, under pressure you tend to “" + lcFirst(w3) + ".”" : ".";
      if (named.n !== 6 && steady <= 3) lead += " Staying steady under pressure scored " + steady + " / 5.";
      lead += " When the stakes rise, decisions drift back to you - and so does the weight.";
      items.push({ h: "Under pressure, the work comes back to you.", t: lead }); applied.push("D");
    }
    if (byHigh[0].avg - byLow[0].avg <= 0.6) { items.push({ h: "Your stone is even.", t: "All seven layers sit within " + fmt(byHigh[0].avg - byLow[0].avg) + " of each other. That’s a sign of balanced leadership - and it means your team’s view will tell you far more than these scores can on their own." }); applied.push("E"); }
    var nApplied = items.length;
    items = items.slice(0, 3);
    if (!items.length) items.push({ h: "Your strongest and lowest layers.", t: strong.name + " (" + fmt(strong.avg) + ") is where you lead most naturally, and " + low.name + " (" + fmt(low.avg) + ") is where a small change will make the biggest difference." });
    var putTogether = "";
    if (nApplied >= 2) putTogether = (pA && collabHC && pD) ? "A leader people love working with, who may be carrying too much and saying too little when it matters most. The good news - both are habits, and both start at the foundation."
      : "A leader whose strength in " + strong.name + " is real - and whose next step is " + start.name + ". Small, steady changes there will lift everything above it.";
    var glNote = both === 0;
    var retake = new Date(); retake.setDate(retake.getDate() + 90);
    var wordsOut = PROMPTS.filter(function (q) { return (s.words[q.id] || "").trim(); }).map(function (q) { return { q: q.text, a: s.words[q.id].trim() }; });
    return { scores: scores, strong: strong, low: low, start: start, startLi: startLi, highs: highs, lows: lows, hlNote: hlNote, items: items, putTogether: putTogether,
      pD: pD, glNote: glNote, retake: retake, date: fmtDate(new Date()), wordsOut: wordsOut, all: all, minV: minV };
  }

  function results() {
    var R = compute(), T = D.T, CORM = D.CORM, L = D.LBL, LD = D.LBL_D, RS = D.R;
    var G = function (li) { return GUIDE[li]; };
    var fmt = function (v) { return v.toFixed(1); };
    var track = "linear-gradient(to right, " + T.band1 + " 0%, " + T.band1 + " 50%, " + T.band2 + " 50%, " + T.band2 + " 75%, " + T.band3 + " 75%, " + T.band3 + " 100%)";
    var cols = "grid-template-columns: minmax(140px, 190px) minmax(0, 1fr) 118px 86px";
    var qCircle = '<span aria-label="Not yet known" style="display: inline-flex; width: 22px; height: 22px; border-radius: 999px; border: 1.5px dashed ' + T.goldItalic + '; color: ' + T.goldItalic + '; font-size: 12px; font-weight: 600; align-items: center; justify-content: center">?</span>';
    var teamCell = function (inner, last) { return '<div class="dn-teamcol" style="align-self: stretch; display: flex; align-items: center; justify-content: center; background: ' + T.card + '; border-left: 1.5px dashed ' + T.dash + '">' + inner + "</div>"; };
    var bars = R.scores.slice().reverse().map(function (r) {
      var pct = Math.max(0, Math.min(100, (r.avg - 1) / 4 * 100));
      return '<div class="dn-bar" style="display: grid; ' + cols + '; column-gap: 14px; align-items: center; border-bottom: 1px solid ' + T.sand + '">' +
        '<span style="font-size: 14.5px; font-weight: 600; color: ' + T.ink + '; padding: 12px 0"><span style="font-size: 11px; color: ' + T.goldText + '; margin-right: 8px">0' + (r.li + 1) + "</span>" + r.name + "</span>" +
        '<div style="position: relative; height: 20px; border-radius: 3px; background: ' + track + '">' +
        '<div style="position: absolute; left: 0; top: 8px; height: 4px; width: ' + pct.toFixed(1) + '%; border-radius: 2px; background: ' + T.teal + '"></div>' +
        '<div aria-hidden="true" style="position: absolute; top: 3px; left: calc(' + pct.toFixed(1) + '% - 7px); width: 14px; height: 14px; transform: rotate(45deg); background: ' + T.gold + '; border: 1.5px solid ' + T.goldText + '; box-sizing: border-box"></div></div>' +
        '<span style="font-size: 14px; color: ' + T.muted + '; text-align: right"><strong style="color: ' + T.teal + '; font-size: 16px">' + fmt(r.avg) + "</strong> · " + band(r.avg) + "</span>" + teamCell(qCircle) + "</div>";
    }).join("");
    var head = '<div class="dn-bar dn-bar-head" style="display: grid; ' + cols + '; column-gap: 14px; border-bottom: 1px solid ' + T.sandLine + '"><span style="' + L + '; font-size: 10px; padding: 8px 0">Layer</span><span style="' + L + '; font-size: 10px; padding: 8px 0">Your score (1–5)</span><span style="' + L + '; font-size: 10px; text-align: right; padding: 8px 0">You</span>' + teamCell('<span style="' + L + '; font-size: 10px">Your team</span>') + "</div>";
    var scaleRow = '<div class="dn-bar dn-scale-row" style="display: grid; ' + cols + '; column-gap: 14px; font-size: 11px; color: ' + T.muted + '"><span></span><div style="display: flex; justify-content: space-between; padding-top: 4px"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><span></span><span></span></div>';
    var sw = function (st2, t) { return '<span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 20px; height: 12px; border-radius: 2px; ' + st2 + '"></span>' + t + "</span>"; };
    var legend = '<div style="display: flex; flex-wrap: wrap; gap: 8px 22px; padding-top: 10px; font-size: 13px; color: ' + T.ink + '">' +
      '<span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 12px; height: 12px; transform: rotate(45deg); background: ' + T.gold + '; border: 1.5px solid ' + T.goldText + '; box-sizing: border-box"></span>You</span>' +
      sw("background: " + T.band3, "Solid stone 4.0–5.0") + sw("background: " + T.band2, "Holding 3.0–3.9") + sw("background: " + T.band1 + "; border: 1px solid " + T.sand, "A crack below 3.0") + "</div>";
    var stmtList = function (list) { return '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px">' + list.map(function (x) { return '<li style="display: flex; gap: 12px; font-size: 15px; line-height: 23px; color: ' + T.ink + '"><strong style="flex: none; width: 38px; color: ' + T.goldText + '">' + x.v + " / 5</strong><span>" + x.text + "</span></li>"; }).join("") + "</ul>"; };
    var lowsIn = function (li) { return R.all.filter(function (q) { return q.li === li && q.v > 0 && q.v <= 3; }).sort(function (a, b) { return a.v - b.v || a.n - b.n; }).slice(0, 4).sort(function (a, b) { return a.v - b.v || a.n - b.n; }); };
    var seeStrip = function (text) { return '<div class="dn-keep" style="background: ' + T.card + '; border-left: 3px solid ' + T.gold + '; border-radius: 0 6px 6px 0; padding: 14px 18px; display: grid; grid-template-columns: 30px minmax(0, 1fr); column-gap: 12px; align-items: start">' +
      '<span aria-hidden="true" style="width: 26px; height: 26px; border-radius: 999px; background: ' + T.teal + '; color: ' + T.gold + '; font-family: ' + CORM + '; font-weight: 600; font-size: 14px; display: flex; align-items: center; justify-content: center">T</span>' +
      '<div style="display: flex; flex-direction: column; gap: 4px"><span style="' + L + '; font-size: 10px">How your team may experience it</span><p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '">' + text + "</p></div></div>"; };
    var sg = R.strong, lo = R.low, stt = R.start, gs = G(sg.li);
    var n = 0, num = function () { n += 1; return "0" + n; };
    var whereSmall = stt.li !== lo.li ? '<span style="font-size: 14px; color: ' + T.soft + '; margin-left: 8px">with ' + lo.name + " close behind</span>" : "";
    var headExtra = '<div style="border-top: 1px solid rgba(212,174,106,0.3); padding-top: 16px; display: flex; flex-wrap: wrap; gap: 14px 56px">' +
      '<div style="display: flex; flex-direction: column; gap: 4px"><span style="' + LD + '; font-size: 10px">Your strongest layer</span><span style="font-family: ' + CORM + '; font-size: 30px; line-height: 36px; font-weight: 500; color: ' + T.cream + '">' + sg.name + "</span></div>" +
      '<div style="display: flex; flex-direction: column; gap: 4px"><span style="' + LD + '; font-size: 10px">Where to start</span><span style="font-family: ' + CORM + '; font-size: 30px; line-height: 36px; font-weight: 500; color: ' + T.cream + '">' + stt.name + whereSmall + "</span></div></div>";
    var head0 = D.reportHead({ left: "Coquina Leadership · Confidential", right: "Self-assessment", title: "Leader", meta: [["Name", st.name.trim() || "—"], ["Role", st.role.trim() || "—"], ["Date", R.date]], extra: headExtra });

    // 01
    var s01 = '<section aria-label="Your stone at a glance" style="display: flex; flex-direction: column; gap: 16px">' + D.sectionTitle(num(), "Your stone", "at a glance") +
      '<p style="' + RS.body + '">Each layer stands on the one beneath it, so read this from the bottom up. A soft spot low in the stone matters more than one near the top, because everything above it is carrying the weight.</p>' +
      '<div style="display: flex; flex-direction: column">' + head + bars + scaleRow + legend + "</div>" +
      '<p style="' + RS.small + '">These scores describe how you see your own leadership over the past six months. They measure habits, not your worth or your potential. Leaders tend to score themselves more generously than their teams do - so the most useful question isn’t “Is this score good?” but “Would my team agree?”</p>' +
      '<div class="dn-keep" style="background: ' + T.teal + '; border-radius: 10px; padding: 20px 24px; display: grid; grid-template-columns: 40px minmax(0, 1fr); column-gap: 16px; align-items: center">' +
      '<span aria-hidden="true" style="width: 34px; height: 34px; border-radius: 999px; border: 1.5px dashed ' + T.gold + '; color: ' + T.gold + '; font-weight: 600; display: flex; align-items: center; justify-content: center">?</span>' +
      '<p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '"><strong style="color: ' + T.gold + '">The “Your team” column is empty for now.</strong> It fills in when we run the assessment with your leadership team, and they rate you anonymously - so you see your view and theirs side by side. More on that at the end of this report.</p></div></section>';
    // 02
    var s02 = '<section class="dn-newpage" aria-label="What we notice" style="' + RS.section + '">' + D.sectionTitle(num(), "What we", "notice") +
      '<p style="' + RS.body + '">Your scores make the most sense read together. Here’s what stands out across your stone.</p>' +
      R.items.map(function (it, i) { return '<div class="dn-keep" style="display: grid; grid-template-columns: 34px minmax(0, 1fr); column-gap: 12px; padding: 12px 0; border-bottom: 1px solid ' + T.sand + '"><span style="font-family: ' + CORM + '; font-size: 26px; line-height: 28px; color: ' + T.goldItalic + '">' + (i + 1) + '</span><div style="display: flex; flex-direction: column; gap: 6px"><h3 style="margin: 0; font-family: ' + CORM + '; font-size: 20px; line-height: 27px; font-weight: 600; color: ' + T.teal + '">' + it.h + '</h3><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.ink + '">' + it.t + "</p></div></div>"; }).join("") +
      (R.putTogether ? '<div class="dn-keep" style="' + RS.cardSand + '"><span style="' + L + '; font-size: 10px">Put together</span><p style="margin: 0; font-family: ' + CORM + '; font-size: 19px; line-height: 28px; color: ' + T.ink + '">' + R.putTogether + "</p></div>" : "") + "</section>";
    // 03
    var hl = function (list) { return list.map(function (q) { return '<li style="display: grid; grid-template-columns: 42px minmax(0, 1fr); column-gap: 8px; padding: 6px 0"><strong style="color: ' + T.goldText + '; font-size: 14px">' + q.v + ' / 5</strong><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; line-height: 21px; color: ' + T.ink + '">' + q.text + '</span><span style="' + L + '; font-size: 9.5px; color: ' + T.muted + '">' + q.layer + "</span></span></li>"; }).join(""); };
    var s03 = '<section aria-label="Your highest and lowest statements" style="' + RS.section + '">' + D.sectionTitle(num(), "Your highest &amp;", "lowest statements") +
      '<p style="' + RS.body + '">Out of all 40 statements, these are the ones that stood out most.</p>' +
      '<div class="dn-grid2 tight"><div style="' + RS.card + '"><span style="' + L + '; color: ' + T.teal + '">Your highest</span><ul style="margin: 0; padding: 0; list-style: none">' + hl(R.highs) + "</ul></div>" +
      '<div style="' + RS.cardDash + '"><span style="' + L + '">Your lowest</span><ul style="margin: 0; padding: 0; list-style: none">' + hl(R.lows) + "</ul></div></div>" +
      (R.hlNote ? '<p style="margin: 0; font-family: ' + CORM + '; font-style: italic; font-size: 18px; line-height: 27px; color: ' + T.goldItalic + '">' + R.hlNote + "</p>" : "") + "</section>";
    // 04
    var watch = (sg.li === 4 && lo.li === 2) ? "Don’t let collaboration become consensus - or cover. Inviting everyone’s input is a strength. Waiting for everyone to agree, or keeping quiet to keep the peace, isn’t." : gs.watch;
    var seeS = SEE_STRONG[sg.li] + ((sg.li === 4 && lo.li === 2) ? " They may also find it hard to tell where you really stand." : "");
    var s04 = '<section class="dn-newpage" aria-label="Your strongest layer" style="' + RS.section + '">' + D.sectionTitle(num(), "Your strongest layer ·", sg.name + " " + fmt(sg.avg)) +
      '<p style="' + RS.lead + '">' + gs.meaning + '</p><p style="' + RS.body + '">Because it comes naturally, this is the part of your leadership you probably notice least. It still takes effort, but it has become second nature, and your team is relying on it whether or not anyone has said so.</p>' +
      '<div class="dn-grid2 tight"><div style="' + RS.cardTeal + '"><span style="' + LD + '">What it gives your team</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">' + gs.gives + "</p></div>" +
      '<div style="' + RS.cardDash + '"><span style="' + L + '">Watch for</span><p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.ink + '">' + watch + "</p></div></div>" + seeStrip(seeS) + "</section>";
    // 05 Where to start
    var gst = G(stt.li), whereBody;
    if (stt.li === 0) {
      var why = lo.li !== 0 ? '<p style="' + RS.body + '"><strong style="color: ' + T.teal + '">Why start here?</strong> ' + lo.name + " is your lowest layer, but your foundation holds " +
        (R.all.some(function (q) { return q.li === 0 && q.v === R.minV; }) ? "your lowest statement" : "some of your lowest statements") +
        " - and the stone is built from the bottom up. Strengthen this and " + lo.name + " gets easier, because leaders who feel secure find it easier to " + LOW_PHRASE[lo.li] + ".</p>" : "";
      var leadLine;
      if (stt.avg >= 3 && stt.avg < 4 && (R.pD || R.glNote)) leadLine = "Your foundation is holding, with one soft place: letting go. You believe in people (" + (st.answers[5] || 0) + " / 5) - now trust them with real decisions.";
      else leadLine = stt.avg >= 4 ? "Your foundation is solid. That gives your team something rare: a leader they don’t have to manage. Keep it strong by continuing to seek out feedback and coaching." : stt.avg >= 3 ? "Your foundation is holding, with a few soft places. Small shifts here, like handing over one real decision or staying steady in one hard meeting, will lift everything above it." : gst.low;
      var gl3 = lowsIn(0);
      whereBody = why + '<p style="' + RS.lead + '">' + leadLine + "</p>" +
        (gl3.length ? '<div class="dn-keep" style="' + RS.cardSand + '"><span style="' + L + '; color: ' + T.teal + '">Statements to look at closely</span>' + stmtList(gl3) + "</div>" : "") +
        (lo.li === 0 ? '<p style="' + RS.body + '"><strong style="color: ' + T.teal + '">Why it matters.</strong> ' + gst.cost + '</p><p style="' + RS.body + '"><strong style="color: ' + T.teal + '">What tends to erode it.</strong> ' + gst.erodes + "</p>" : "") +
        seeStrip(SEE_LOW[0]);
    } else {
      var ls = lowsIn(stt.li);
      whereBody = '<p style="' + RS.body + '">This is your lowest-scoring layer. It’s the most useful part of this report, because small changes here lift everything above it.</p><p style="' + RS.lead + '">' + gst.low + "</p>" +
        '<div class="dn-keep" style="' + RS.cardDash + '"><span style="' + L + '">What you told us</span>' + (ls.length ? stmtList(ls) : '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '">You didn’t score any statement here below 4, so this layer is holding. Look at the ones you gave a 4 rather than a 5. That’s where the next step is.</p>') + "</div>" +
        '<p style="' + RS.body + '"><strong style="color: ' + T.teal + '">Why it matters.</strong> ' + gst.cost + '</p><p style="' + RS.body + '"><strong style="color: ' + T.teal + '">What tends to erode it.</strong> ' + gst.erodes + "</p>" +
        seeStrip(SEE_LOW[stt.li]) + '<p style="' + RS.small + '">A growth edge is not a flaw to hide. It’s the place where a small, honest change will make the biggest difference to you and to your team.</p>';
    }
    var s05 = '<section aria-label="Where to start" style="' + RS.section + '">' + D.sectionTitle(num(), "Where to start ·", stt.name + " " + fmt(stt.avg)) + whereBody + "</section>";
    // 06 growth edge (only when different)
    var s06 = "";
    if (stt.li !== lo.li) {
      var gl = G(lo.li), lws = lowsIn(lo.li);
      s06 = '<section class="dn-newpage" aria-label="Your growth edge" style="' + RS.section + '">' + D.sectionTitle(num(), "Your growth edge ·", lo.name + " " + fmt(lo.avg)) +
        '<p style="' + RS.body + '">' + (stt.li === 0 ? "This is your lowest-scoring layer, and it’s closely tied to your foundation. Small changes here lift everything above it." : "This is your lowest-scoring layer. It’s the most useful part of this report, because small changes here lift everything above it.") + "</p>" +
        '<p style="' + RS.lead + '">' + gl.low + "</p>" +
        '<div class="dn-keep" style="' + RS.cardDash + '"><span style="' + L + '">What you told us</span>' + (lws.length ? stmtList(lws) : '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '">You didn’t score any statement here below 4, so this layer is holding. Look at the ones you gave a 4 rather than a 5. That’s where the next step is.</p>') + "</div>" +
        '<p style="' + RS.body + '"><strong style="color: ' + T.teal + '">Why it matters.</strong> ' + gl.cost + '</p><p style="' + RS.body + '"><strong style="color: ' + T.teal + '">What tends to erode it.</strong> ' + gl.erodes + "</p>" +
        seeStrip(SEE_LOW[lo.li]) + '<p style="' + RS.small + '">A growth edge is not a flaw to hide. It’s the place where a small, honest change will make the biggest difference to you and to your team.</p></section>';
    }
    // 07 questions
    var s07 = '<section aria-label="Questions to sit with" style="' + RS.section + '">' + D.sectionTitle(num(), "Questions to", "sit with") +
      '<p style="' + RS.body + '">One question for each layer, from the foundation up. Pick the one that stings a little - that’s usually the right one.</p><div>' +
      LAYERS.map(function (l, i) { return '<div class="dn-keep dn-sit" style="display: grid; grid-template-columns: 160px minmax(0, 1fr); column-gap: 16px; align-items: baseline; padding: 10px 0; border-bottom: 1px solid ' + T.sand + '"><span style="' + L + '; font-size: 10px">' + l.name + '</span><span style="font-family: ' + CORM + '; font-style: italic; font-size: 18px; line-height: 26px; color: ' + T.ink + '">' + SIT[i] + "</span></div>"; }).join("") + "</div></section>";
    // 08 steps
    var steps = [], k = 0, gL = G(lo.li);
    if (stt.li === 0) {
      var t1 = ["Pick one real decision you’re holding on to and hand it over fully - with the authority that goes with it. When the urge comes to step back in, ask a question instead of taking it back."];
      var x1 = lo.li === 0 ? '<p style="margin: 0; font-family: ' + CORM + '; font-size: 17px; line-height: 25px; font-style: italic; color: ' + T.goldItalic + '">The leader’s move: ' + gL.leaderMove + "</p>" : "";
      if (lo.li === 0) t1.push(gL.move2);
      steps.push(D.step(++k, "Start at the foundation", t1, x1));
    }
    if (lo.li !== 0) steps.push(D.step(++k, lo.li === 2 ? "Bring it into the room" : "Start with " + lo.name, [gL.move1 + " " + gL.move2], '<p style="margin: 0; font-family: ' + CORM + '; font-size: 17px; line-height: 25px; font-style: italic; color: ' + T.goldItalic + '">The leader’s move: ' + gL.leaderMove + "</p>"));
    steps.push(D.step(++k, "Use your strength", [USE_STRENGTH[sg.li](lo.name) + " Ask a peer in another area to check in with you on it each month."]));
    steps.push(D.step(++k, "Ask two people one question", ["Choose two people who see you lead every week. Ask them: “When things get busy or tense, what’s one thing I could do differently?” Listen, thank them and don’t explain yourself. Their answer is the other half of this report."]));
    steps.push(D.step(++k, "Make one 90-day commitment", ["Before you write it, sit with two questions. Which statement was hardest to score honestly? And where does this show up in your week?"],
      '<label for="commit" style="' + L + '; padding-top: 6px">My 90-day commitment</label>' +
      '<textarea id="commit" data-commit="1" rows="3" style="font: inherit; font-size: 16px; padding: 14px 16px; border-radius: 6px; border: 1px solid ' + T.sandLine + '; background: ' + T.card + '; color: ' + T.ink + '; box-sizing: border-box; width: 100%; resize: vertical">' + esc(st.commit) + "</textarea>" +
      '<div class="dn-print-only dn-commit-print">' + esc(st.commit) + "</div>" +
      '<p style="margin: 0; font-size: 14px; line-height: 22px; font-style: italic; color: ' + T.muted + '">Make it small enough to keep and specific enough to notice, then tell one person you’ve made it.</p>'));
    var mon = MONTHS[R.retake.getMonth()].slice(0, 3).toUpperCase();
    var retakeBox = '<div class="dn-keep" style="' + RS.cardSand + '; display: grid; grid-template-columns: 52px minmax(0, 1fr); column-gap: 16px; align-items: center">' +
      '<div aria-hidden="true" style="width: 48px; border-radius: 6px; overflow: hidden; text-align: center; background: ' + T.card + '; border: 1px solid ' + T.sandLine + '"><div style="background: ' + T.teal + '; color: ' + T.gold + '; font-size: 10px; font-weight: 600; letter-spacing: 0.12em; padding: 3px 0">' + mon + '</div><div style="font-family: ' + CORM + '; font-size: 22px; line-height: 30px; font-weight: 600; color: ' + T.teal + '">' + R.retake.getDate() + "</div></div>" +
      '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '"><strong style="color: ' + T.teal + '">Retake the Leader Assessment on ' + fmtDate(R.retake) + ".</strong> That’s 90 days from today - long enough to see what’s moved, and short enough to remember what you committed to.</p></div>";
    var s08 = '<section class="dn-newpage" aria-label="What to do differently" style="display: flex; flex-direction: column; gap: 20px; border-top: 1px solid ' + T.sand + '; padding-top: 36px">' + D.sectionTitle(num(), "What to do", "differently from here") +
      '<p style="' + RS.body + '">You don’t need to change everything. Small, specific changes, kept up for ninety days, are what move a layer.</p>' + steps.join("") + retakeBox + "</section>";
    // Own words + ending
    var words = R.wordsOut.length ? '<section class="dn-newpage" aria-label="In your own words" style="' + RS.card + '; gap: 12px; padding: 24px 28px"><span style="' + L + '">In your own words</span>' +
      R.wordsOut.map(function (w) { return '<p style="margin: 0; font-size: 15px; line-height: 23px; color: ' + T.ink + '"><strong style="font-weight: 600; color: ' + T.teal + '">' + w.q + "</strong> " + esc(w.a) + "</p>"; }).join("") + "</section>" : "";
    var w3 = (st.words.w3 || "").trim();
    var personal = w3 ? "You told us that under pressure you tend to " + esc(lcFirst(w3)) + ". Would your team describe it the same way?" : "You’ve just seen your leadership through your own eyes. Would your team describe it the same way?";
    var box = function (label, title, text, dashed) { return '<div style="flex: 1 1 220px; border: 1.5px ' + (dashed ? "dashed " + T.gold : "solid rgba(246,239,223,0.35)") + '; border-radius: 8px; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px"><span style="' + LD + '; font-size: 10px">' + label + '</span><span style="font-family: ' + CORM + '; font-size: 20px; line-height: 26px; color: ' + T.cream + '">' + title + '</span><span style="font-size: 13px; line-height: 19px; color: ' + T.soft + '">' + text + "</span></div>"; };
    var other = '<section class="dn-keep' + (words ? "" : " dn-newpage") + '" aria-label="The other half of your picture" style="background: ' + T.teal + '; border-radius: 10px; padding: 30px 32px; display: flex; flex-direction: column; gap: 16px">' +
      '<span style="' + LD + '; font-size: 10px">Get the full picture</span>' +
      '<h2 style="margin: 0; font-family: ' + CORM + '; font-size: 32px; line-height: 38px; font-weight: 500; color: ' + T.cream + '">The other half of <em style="font-style: italic; color: ' + T.gold + '">your picture</em></h2>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 12px">' + box("What you see", "This report", "How you see your own leadership, layer by layer.", false) + box("What your team sees", "? Not yet known", "How the people you lead actually experience it.", true) + "</div>" +
      '<p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">This report shows how you see your own leadership. Your team experiences it every day - and the most useful insights usually sit in the gap between the two. That gap is hard to see on your own.</p>' +
      '<p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">That’s why we run it with your leadership team in a dedicated session together. Each leader rates themselves, and the team assesses one another anonymously. Your Leader Report then shows your view beside theirs, layer by layer - where you agree, where you don’t and the one gap most worth closing. We walk through it with you, so the conversations that follow are honest and useful.</p>' +
      '<p style="margin: 0; border-left: 2px solid ' + T.gold + '; padding-left: 14px; font-family: ' + CORM + '; font-style: italic; font-size: 19px; line-height: 28px; color: ' + T.gold + '">' + personal + "</p>" +
      '<p style="margin: 0; font-size: 15px; line-height: 24px; color: ' + T.cream + '">We’d love to walk through your report with you and talk about what running it with your team could look like.</p>' +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px"><a href="index.html#connect" target="_blank" rel="noopener" style="background: ' + T.gold + "; color: " + T.harbor + '; text-decoration: none; font-size: 16px; font-weight: 600; padding: 14px 26px; border-radius: 999px">Start with a conversation</a>' +
      '<span style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px; font-size: 13px; color: ' + T.soft + '"><span>info@coquinaleadership.com</span><span>coquinaleadership.com</span></span></div></section>';
    var coaching = '<section class="dn-keep" aria-label="Interested in coaching" style="background: #FFFFFF; border: 1px solid ' + T.sandLine + '; border-radius: 10px; padding: 26px 30px; display: flex; flex-direction: column; gap: 10px">' +
      '<h2 style="margin: 0; font-family: ' + CORM + '; font-size: 28px; line-height: 34px; font-weight: 500; color: ' + T.teal + '">Interested in <em style="font-style: italic; color: ' + T.goldItalic + '">coaching?</em></h2>' +
      '<p style="margin: 0; font-family: ' + CORM + '; font-size: 18px; line-height: 28px; color: ' + T.ink + '">If you’re looking for help with your leadership team, culture, business growth or operations, we’d love to talk it through with you and see how we can help. Just use the “Start with a conversation” button above.</p></section>';
    var inner = D.note("Your report is on its way to <strong>" + esc(st.email) + "</strong>, and a copy has gone to Steve and Dan at Coquina Leadership.") +
      s01 + s02 + s03 + s04 + s05 + s06 + s07 + s08 + words + other + coaching +
      D.finale('<p style="margin: 0; font-size: 13px; line-height: 19px; color: ' + T.muted + '"><strong>Confidential.</strong> Your results are shared only with Coquina Leadership, and never beyond us.</p>');
    return D.reportWrap(head0, inner);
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
        strongest: R.strong.name + " (" + R.strong.avg.toFixed(1) + ")", focus: R.start.name + " (" + R.start.avg.toFixed(1) + ")",
        answers: ans, words: R.wordsOut });
      set({ step: "results" });
    }
    else if (a === "pdf") { try { window.print(); } catch (err) {} }
    else if (a === "retake") set({ step: "prep", page: 0, answers: {}, words: {}, commit: "" });
  });

  var qs = new URLSearchParams(location.search), demo = qs.get("demo");
  if (demo) {
    var SETS = {
      jordan: [4, 5, 4, 3, 5, 3, 2, 3, 3, 4, 4, 3, 5, 5, 4, 3, 2, 4, 4, 3, 4, 4, 4, 4, 3, 5, 4, 5, 4, 5, 3, 5, 4, 4, 3, 4, 4, 4, 4, 5],
      high: [5, 4, 5, 4, 5, 4, 4, 5, 4, 5, 5, 4, 5, 4, 5, 4, 4, 5, 4, 4, 5, 5, 4, 5, 4, 5, 4, 5, 4, 5, 4, 5, 4, 4, 5, 5, 4, 5, 4, 5],
      gl: [2, 3, 3, 2, 3, 2, 2, 3, 2, 3, 4, 4, 5, 4, 4, 4, 3, 4, 4, 4, 4, 5, 4, 4, 4, 4, 4, 5, 4, 4, 4, 5, 4, 4, 4, 5, 4, 5, 4, 5]
    };
    var set = qs.get("set") || "jordan", sample = SETS[set === "blank" ? "jordan" : set] || SETS.jordan;
    st.name = "Jordan Ellis"; st.email = "jordan@example.com"; st.org = "Sample Organization"; st.role = "Executive Director";
    if (demo === "prep") st.step = "prep";
    else if (/^quiz-\d$/.test(demo)) { st.step = "quiz"; st.page = +demo.slice(5) - 1; }
    else if (demo === "words") st.step = "words";
    else if (demo === "results") { st.step = "results"; sample.forEach(function (v, i) { st.answers[i + 1] = v; });
      st.words = set === "blank" ? {} : { w1: "Seeing potential in people and giving them room to grow.", w3: "Take the work back myself." }; }
  }
  render();
})();

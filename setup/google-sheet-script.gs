/**
 * Coquina Leadership — website → Google Sheet
 *
 * 1. Leads: every "Let's connect" message and every finished Team or Leader
 *    Assessment (when the person ticks "share with Coquina") becomes a row on its
 *    own tab (Contact, Team Assessment, Leader Assessment), with an email alert.
 *
 * 2. Leader Assessment "With my team" (Coquina clients only; one code per client):
 *    - a team leader sets up the team; everyone gets a private link by email;
 *    - each person rates themselves and every teammate on the 40 statements;
 *    - once a person has rated themselves and at least 3 peers have finished,
 *      they get their own report by email: their view beside their peers'
 *      combined view. Individual answers are never shown to anyone on the team.
 *    - Coquina gets a confidential copy of a report only if that person opted in.
 *    Raw data lives on the Teams, Members and Ratings tabs of this sheet.
 *
 * Setup: see setup/README-google-sheet.md in the website repository.
 */

// Who gets an email for each new lead, and the confidential copy of opted-in reports.
const NOTIFY_EMAIL = 'info@coquinaleadership.com';

// The page team members open from their private link.
const TEAM_PAGE = 'https://www.coquinaleadership.com/leader-team';

// Lead tabs the website is allowed to write to.
const ALLOWED_TABS = ['Contact', 'Team Assessment', 'Leader Assessment'];

// The seven layers and how many of the 40 statements each has, in order.
const LAYERS = [
  ['Grounded Leaders', 10], ['Trust', 5], ['Healthy Conflict', 5], ['Vision', 5],
  ['Collaboration', 5], ['Accountability', 5], ['Outcomes', 5]
];
const TOTAL = 40;
const MIN_PEERS = 3;          // peers needed before anyone sees a peer view
const MIN_TEAM = 4, MAX_TEAM = 15;

// Client codes. The team version is for Coquina clients only. Each client gets
// their own code from the "Client Codes" tab (use the Coquina → New client code
// menu). A code sets up a limited number of teams (1 by default), can expire, and
// can be switched off by changing "Active" to No. Invited teammates don't need a
// code; they use the private link in their email.
const CODE_DAYS = 14;   // how long a new code works

// ───────────────────────── web entry points ─────────────────────────

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'team') return json_(getTeam_(p.token));
  return ContentService.createTextOutput('Coquina lead capture is running.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.action === 'createTeam') return json_(createTeam_(data));
    if (data.action === 'team') return json_(getTeam_(data.token));
    if (data.action === 'submitRatings') return json_(submitRatings_(data));
    return saveLead_(data);
  } catch (err) {
    return json_({ ok: false, error: 'Something went wrong. Please try again.' });
  } finally {
    lock.releaseLock();
  }
}

// ───────────────────────── 1. leads ─────────────────────────

function saveLead_(data) {
  const fields = data.fields || {};
  if (data.gotcha) return json_({ ok: true });          // spam bot

  const tabName = ALLOWED_TABS.indexOf(data.type) >= 0 ? data.type : 'Contact';
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);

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
  styleHeader_(sheet, headers.length);

  sheet.appendRow(headers.map(function (h) {
    return h === 'Received' ? new Date() : clean_(fields[h]);
  }));

  if (NOTIFY_EMAIL) {
    const lines = Object.keys(fields).map(function (k) { return k + ': ' + clean_(fields[k]); });
    const email = clean_(fields.Email);
    const message = {
      to: NOTIFY_EMAIL,
      subject: clean_(data.subject) || ('New ' + tabName + ' from coquinaleadership.com'),
      body: lines.join('\n') + '\n\nSaved to the "' + tabName + '" tab of ' + ss.getUrl()
    };
    if (isEmail_(email)) message.replyTo = email;
    MailApp.sendEmail(message);
  }
  return json_({ ok: true });
}

// ───────────────────────── 2. team assessment ─────────────────────────

const TEAM_HEAD = ['Team ID', 'Created', 'Organization', 'Leader', 'Leader email', 'People', 'Client code'];
const MEMBER_HEAD = ['Team ID', 'Member ID', 'Name', 'Email', 'Token', 'Is leader',
  'Agreed', 'Shares with Coquina', 'Submitted', 'Report sent', 'Peers in report'];
const RATING_HEAD = (function () {
  const h = ['Submitted', 'Team ID', 'Rater ID', 'Ratee ID'];
  for (let i = 1; i <= TOTAL; i++) h.push('S' + i);
  return h;
})();

function createTeam_(d) {
  const people = (d.members || []).map(function (m) {
    return { name: clean_(m.name).slice(0, 80).trim(), email: clean_(m.email).trim().toLowerCase() };
  });
  if (people.length < MIN_TEAM || people.length > MAX_TEAM) {
    return { ok: false, error: 'A team needs ' + MIN_TEAM + ' to ' + MAX_TEAM + ' people, including you.' };
  }
  const seen = {};
  for (let i = 0; i < people.length; i++) {
    if (!people[i].name || !isEmail_(people[i].email)) {
      return { ok: false, error: 'Every person needs a name and a valid email.' };
    }
    if (seen[people[i].email]) return { ok: false, error: 'Each person needs their own email address.' };
    seen[people[i].email] = true;
  }
  const code = findCode_(d.code);
  if (!code) {
    return { ok: false, error: 'That client code isn\'t valid, has expired or has already been used. The team version is for Coquina clients; contact us at info@coquinaleadership.com.' };
  }
  if (!d.agreed) return { ok: false, error: 'Please agree to how answers are used before starting.' };

  const teamId = 'T' + Utilities.getUuid().replace(/-/g, '').slice(0, 10).toUpperCase();
  const org = clean_(d.organization).slice(0, 120);
  const leader = people[0];
  code.sheet.getRange(code.row, 4).setValue((Number(code.used) || 0) + 1);
  sheet_('Teams', TEAM_HEAD).appendRow([teamId, new Date(), org, leader.name, leader.email, people.length, code.code]);

  const members = sheet_('Members', MEMBER_HEAD);
  const tokens = people.map(function (p, i) {
    const token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
    members.appendRow([teamId, 'm' + (i + 1), p.name, p.email, token, i === 0 ? 'Yes' : '',
      i === 0 ? new Date() : '', i === 0 && d.share ? 'Yes' : '', '', '', '']);
    return token;
  });

  people.forEach(function (p, i) {
    const link = TEAM_PAGE + '?t=' + tokens[i];
    const first = p.name.split(' ')[0];
    const others = people.length - 1;
    const intro = i === 0
      ? 'Here is your own private link for the Coquina Leader Assessment you just set up for your team. Keep it in case you want to finish later.'
      : leader.name + ' has invited you to take the Coquina Leader Assessment with your leadership team' + (org ? ' at ' + org : '') + '.';
    MailApp.sendEmail({
      to: p.email,
      subject: i === 0 ? 'Your link: Coquina Leader Assessment' : leader.name + ' invited you to the Coquina Leader Assessment',
      htmlBody: emailShell_(
        '<p>Hi ' + esc_(first) + ',</p>' +
        '<p>' + esc_(intro) + '</p>' +
        '<p>You will rate yourself and your ' + others + ' teammates on 40 short statements across the seven layers of the Coquina Model. It takes about 15–20 minutes and saves as you go.</p>' +
        '<p><b>Your answers are confidential.</b> Each person sees only how they rate themselves beside their peers\' combined view, and only once at least ' + MIN_PEERS + ' peers have answered. No one sees who said what.</p>' +
        button_(link, 'Start my assessment') +
        '<p style="font-size:13px;color:#56656A">This link is just for you. Please don\'t forward it.</p>'),
      name: 'Coquina Leadership',
      replyTo: NOTIFY_EMAIL
    });
  });
  return { ok: true, teamId: teamId, token: tokens[0] };
}

function getTeam_(token) {
  const ctx = findByToken_(token);
  if (!ctx) return { ok: false, error: 'This link isn\'t valid. Please use the link from your email.' };
  const team = ctx.team.map(function (m) { return { id: m.id, name: m.name }; });
  const done = ctx.team.filter(function (m) { return m.submitted; }).length;
  return {
    ok: true,
    me: { id: ctx.me.id, name: ctx.me.name, isLeader: ctx.me.isLeader, agreed: !!ctx.me.agreed, submitted: !!ctx.me.submitted },
    leader: (ctx.team.filter(function (m) { return m.isLeader; })[0] || {}).name || '',
    members: team, done: done, total: ctx.team.length, minPeers: MIN_PEERS
  };
}

function submitRatings_(d) {
  const ctx = findByToken_(d.token);
  if (!ctx) return { ok: false, error: 'This link isn\'t valid. Please use the link from your email.' };
  if (ctx.me.submitted) return { ok: false, error: 'You have already submitted your answers. Thank you!' };
  if (!d.agreed && !ctx.me.agreed) return { ok: false, error: 'Please agree to how answers are used before submitting.' };

  const ratings = d.ratings || {};
  const rows = [];
  for (let k = 0; k < ctx.team.length; k++) {
    const ratee = ctx.team[k];
    const vals = ratings[ratee.id];
    if (!vals || vals.length !== TOTAL) return { ok: false, error: 'Please rate every statement for every person before submitting.' };
    const row = [new Date(), ctx.teamId, ctx.me.id, ratee.id];
    for (let i = 0; i < TOTAL; i++) {
      const v = Number(vals[i]);
      if (!(v >= 0 && v <= 5 && Math.floor(v) === v)) return { ok: false, error: 'Some answers were not recognised. Please check and try again.' };
      if (ratee.id === ctx.me.id && v === 0) return { ok: false, error: 'Please rate yourself on every statement.' };
      row.push(v);   // 0 = "I haven't seen this"
    }
    rows.push(row);
  }
  const rs = sheet_('Ratings', RATING_HEAD);
  rows.forEach(function (r) { rs.appendRow(r); });

  const ms = ctx.sheet;
  const r = ctx.me.row;
  if (!ctx.me.agreed) ms.getRange(r, 7).setValue(new Date());
  ms.getRange(r, 8).setValue(d.share ? 'Yes' : (ctx.me.isLeader && ctx.me.share ? 'Yes' : ''));
  ms.getRange(r, 9).setValue(new Date());

  sendReports_(ctx.teamId);
  const fresh = findByToken_(d.token);
  return { ok: true, done: fresh.team.filter(function (m) { return m.submitted; }).length, total: fresh.team.length };
}

// Send each person their report once they have rated themselves and MIN_PEERS
// peers have finished; send an updated one when the whole team has finished.
function sendReports_(teamId) {
  const ms = sheet_('Members', MEMBER_HEAD);
  const team = readMembers_(ms).filter(function (m) { return m.teamId === teamId; });
  const all = sheet_('Ratings', RATING_HEAD).getDataRange().getValues().slice(1)
    .filter(function (r) { return r[1] === teamId; });
  const everyoneDone = team.every(function (m) { return m.submitted; });

  team.forEach(function (m) {
    if (!m.submitted) return;
    const self = all.filter(function (r) { return r[2] === m.id && r[3] === m.id; })[0];
    const peers = all.filter(function (r) { return r[3] === m.id && r[2] !== m.id; });
    if (!self || peers.length < MIN_PEERS) return;
    const already = Number(m.reportPeers) || 0;
    if (already === 0 || (everyoneDone && peers.length > already)) {
      const report = buildReport_(m, self, peers, team.length - 1);
      const msg = {
        to: m.email,
        subject: (already ? 'Updated: ' : '') + 'Your Coquina Leader Report',
        htmlBody: report, name: 'Coquina Leadership', replyTo: NOTIFY_EMAIL
      };
      if (NOTIFY_EMAIL) msg.bcc = NOTIFY_EMAIL; // Coquina always gets a copy
      MailApp.sendEmail(msg);
      ms.getRange(m.row, 10).setValue(new Date());
      ms.getRange(m.row, 11).setValue(peers.length);
    }
  });
}

function buildReport_(m, self, peers, teammates) {
  const rows = [];
  let start = 4;   // first statement column in a Ratings row
  LAYERS.forEach(function (L) {
    const n = L[1];
    const s = avg_(self.slice(start, start + n));
    const pv = [];
    peers.forEach(function (p) { pv.push.apply(pv, p.slice(start, start + n)); });
    rows.push({ name: L[0], self: s, peers: avg_(pv) });
    start += n;
  });
  const scored = rows.filter(function (r) { return r.peers !== null; });
  let strong = scored[0], grow = scored[0], gap = scored[0];
  scored.forEach(function (r) {
    if (r.peers > strong.peers) strong = r;
    if (r.peers < grow.peers) grow = r;   // ties keep the layer nearer the bedrock
    if (Math.abs(r.self - r.peers) > Math.abs(gap.self - gap.peers)) gap = r;
  });
  const band = function (v) { return v === null ? '' : v >= 4 ? 'Solid stone' : v >= 3 ? 'Holding' : 'A crack'; };
  const f = function (v) { return v === null ? '—' : v.toFixed(1); };
  const table = '<table style="width:100%;border-collapse:collapse;font-size:14px">' +
    '<tr style="background:#0E4A52;color:#F6EFDF"><th align="left" style="padding:8px">Layer</th><th style="padding:8px">You</th><th style="padding:8px">Peers</th><th align="left" style="padding:8px">Peers say</th></tr>' +
    rows.slice().reverse().map(function (r, i) {
      return '<tr style="background:' + (i % 2 ? '#FAF5EC' : '#F6EFDF') + '"><td style="padding:8px">' + r.name + '</td><td align="center" style="padding:8px">' + f(r.self) +
        '</td><td align="center" style="padding:8px"><b>' + f(r.peers) + '</b></td><td style="padding:8px">' + band(r.peers) + '</td></tr>';
    }).join('') + '</table>';
  const first = m.name.split(' ')[0];
  return emailShell_(
    '<p>Hi ' + esc_(first) + ',</p>' +
    '<p>Here is your Coquina Leader Report: how you see yourself beside how ' + peers.length + ' of your ' + teammates +
    ' teammates see you. Peer scores are averages of everyone\'s answers combined, so no one\'s individual answers are shown.</p>' +
    table +
    '<p style="font-size:12px;color:#56656A">Averages from 1 (rarely) to 5 (consistently). 4.0–5.0 Solid stone · 3.0–3.9 Holding · below 3.0 A crack. "I haven\'t seen this" answers are left out.</p>' +
    '<p><b>Where your peers see you strongest:</b> ' + strong.name + ' (' + f(strong.peers) + '). Lean on it.</p>' +
    '<p><b>Your growth edge:</b> ' + grow.name + ' (' + f(grow.peers) + '). Every layer stands on the one beneath it, so small changes here lift everything above.</p>' +
    '<p><b>Biggest gap between your view and theirs:</b> ' + gap.name + ' (you ' + f(gap.self) + ', peers ' + f(gap.peers) + '). That gap is where real growth often begins.</p>' +
    '<p>Want to talk through what you\'ve discovered? Reply to this email or start a conversation at coquinaleadership.com.</p>');
}

// ───────────────────────── client codes ─────────────────────────

const CODE_HEAD = ['Code', 'Client', 'Teams allowed', 'Teams used', 'Expires', 'Active', 'Created', 'Notes'];

// Adds a "Coquina" menu to the spreadsheet.
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Coquina')
    .addItem('New client code', 'newClientCode')
    .addToUi();
}

// Coquina → New client code: asks for the client's name, makes a unique code that
// sets up one team and works for CODE_DAYS days, and shows it to copy.
function newClientCode() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('New client code', 'Client or organization name:', ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  const client = clean_(res.getResponseText()).trim();
  if (!client) return ui.alert('Please enter the client\'s name.');
  const code = makeCode_();
  const expires = new Date(Date.now() + CODE_DAYS * 24 * 3600 * 1000);
  sheet_('Client Codes', CODE_HEAD).appendRow([code, client, 1, 0, expires, 'Yes', new Date(), '']);
  ui.alert('Client code for ' + client,
    code + '\n\nSets up 1 team and works until ' + expires.toDateString() + '.\n' +
    'Send it to the team leader with the link:\n' + TEAM_PAGE +
    '\n\nTo allow more teams or switch it off, edit its row on the Client Codes tab.', ui.ButtonSet.OK);
}

function makeCode_() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // no 0/O or 1/I mix-ups
  const existing = sheet_('Client Codes', CODE_HEAD).getDataRange().getValues().map(function (r) { return normCode_(r[0]); });
  let code;
  do {
    let s = '';
    const bytes = Utilities.getUuid().replace(/-/g, '');
    for (let i = 0; i < 8; i++) s += chars[parseInt(bytes.substr(i * 2, 2), 16) % chars.length];
    code = 'COQ-' + s.slice(0, 4) + '-' + s.slice(4);
  } while (existing.indexOf(normCode_(code)) >= 0);
  return code;
}

function normCode_(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }

// A code is good if it's on the Client Codes tab, Active is Yes, it hasn't expired
// and it hasn't set up its allowed number of teams yet.
function findCode_(input) {
  const want = normCode_(input);
  if (want.length < 6) return null;
  const sh = sheet_('Client Codes', CODE_HEAD);
  const rows = sh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (normCode_(r[0]) !== want) continue;
    const active = String(r[5]).trim().toLowerCase() === 'yes';
    const allowed = Number(r[2]) || 1, used = Number(r[3]) || 0;
    const exp = r[4] instanceof Date ? r[4] : (r[4] ? new Date(r[4]) : null);
    if (!active || used >= allowed || (exp && !isNaN(exp) && exp < new Date())) return null;
    return { sheet: sh, row: i + 1, code: String(r[0]), used: used };
  }
  return null;
}

// ───────────────────────── helpers ─────────────────────────

function findByToken_(token) {
  if (!token || String(token).length < 20) return null;
  const ms = sheet_('Members', MEMBER_HEAD);
  const all = readMembers_(ms);
  const me = all.filter(function (m) { return m.token === String(token); })[0];
  if (!me) return null;
  return { me: me, teamId: me.teamId, team: all.filter(function (m) { return m.teamId === me.teamId; }), sheet: ms };
}

function readMembers_(ms) {
  const v = ms.getDataRange().getValues();
  return v.slice(1).map(function (r, i) {
    return { row: i + 2, teamId: r[0], id: r[1], name: String(r[2]), email: String(r[3]), token: String(r[4]),
      isLeader: r[5] === 'Yes', agreed: r[6], share: r[7] === 'Yes', submitted: r[8], reportSent: r[9], reportPeers: r[10] };
  });
}

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(head);
    styleHeader_(sh, head.length);
  }
  return sh;
}

function styleHeader_(sheet, n) {
  sheet.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#0E4A52').setFontColor('#F6EFDF');
  sheet.setFrozenRows(1);
}

function avg_(vals) {
  const v = vals.map(Number).filter(function (x) { return x >= 1 && x <= 5; });
  if (!v.length) return null;
  return Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length * 10) / 10;
}

function emailShell_(inner) {
  return '<div style="font-family:Arial,sans-serif;color:#1F2A2E;max-width:600px;margin:auto">' +
    '<div style="background:#0E4A52;color:#F6EFDF;padding:18px 22px;font-family:Georgia,serif;font-size:22px">Coquina <span style="color:#E9D3B4;font-size:12px;letter-spacing:3px;font-family:Arial,sans-serif">LEADERSHIP</span></div>' +
    '<div style="padding:20px 22px;background:#FAF5EC;line-height:1.55;font-size:15px">' + inner + '</div>' +
    '<div style="background:#0A393F;color:#C9D6D3;padding:10px 22px;font-size:12px">Stronger Together. Built to Last. · coquinaleadership.com</div></div>';
}

function button_(href, label) {
  return '<p style="margin:22px 0"><a href="' + href + '" style="background:#0E4A52;color:#F6EFDF;padding:13px 24px;border-radius:999px;text-decoration:none;font-weight:bold">' + label + '</a></p>';
}

function isEmail_(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '')); }

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function clean_(value) {
  if (value === undefined || value === null) return '';
  let s = String(value).slice(0, 5000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;     // stop spreadsheet formulas being injected
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

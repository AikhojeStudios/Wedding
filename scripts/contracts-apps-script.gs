/**
 * Aikhoje Studios — contracts & signing service (Google Apps Script web app).
 *
 * What it does
 *   - Stores contracts sent from the Contract Builder (/studio/contract/) in Google Drive,
 *     one folder per contract, and indexes them in the "Contracts" tab of a Google Sheet.
 *   - Serves each contract to the private signing page (/sign/?t=TOKEN) on aikhojestudios.com.
 *   - Records client and studio signatures with an audit trail (who, when, device, consent,
 *     and a SHA-256 fingerprint of the exact document signed).
 *   - When everyone has signed, builds the signed PDF (contract + Certificate of Completion),
 *     saves it to Drive and emails it to the couple and the studio.
 *   - Keeps the Contract Builder's saved bookings in the "Bookings" tab, so they sync across devices.
 *
 * Security
 *   - Studio actions need the studio key (Script Properties → ADMIN_KEY), entered once per device
 *     in the Contract Builder's Studio settings. Never put the key in the website's code.
 *   - Clients only ever get a random signing token for their own contract.
 *
 * Setup (once): run setup() from the editor. It creates the Drive folder and Sheet, generates the
 * studio key (shown in the execution log) and stores everything in Script Properties.
 * Deploy as a web app: Execute as = Me, Who has access = Anyone.
 */

var STUDIO_EMAIL = 'aikhojestudios@gmail.com';
var STUDIO_NAME = 'Aikhoje Studios';
var SITE = 'https://aikhojestudios.com';
var DOC_CSS_URL = SITE + '/studio/contract/doc.css';

/* ───────────────────────── Setup ───────────────────────── */

function setup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('FOLDER_ID')) {
    var folder = DriveApp.createFolder('Aikhoje Studios — Contracts');
    props.setProperty('FOLDER_ID', folder.getId());
  }
  if (!props.getProperty('SHEET_ID')) {
    var ss = SpreadsheetApp.create('Aikhoje Studios — Contracts & bookings');
    DriveApp.getFileById(ss.getId()).moveTo(DriveApp.getFolderById(props.getProperty('FOLDER_ID')));
    props.setProperty('SHEET_ID', ss.getId());
  }
  if (!props.getProperty('ADMIN_KEY')) {
    props.setProperty('ADMIN_KEY', token_() + token_());
  }
  sheet_('Contracts'); sheet_('Bookings');
  Logger.log('Folder: https://drive.google.com/drive/folders/' + props.getProperty('FOLDER_ID'));
  Logger.log('Sheet:  https://docs.google.com/spreadsheets/d/' + props.getProperty('SHEET_ID'));
  Logger.log('STUDIO KEY (paste into the Contract Builder → Studio settings): ' + props.getProperty('ADMIN_KEY'));
}

/* ───────────────────────── Web entry points ───────────────────────── */

function doGet() {
  return json_({ ok: true, service: 'Aikhoje Studios contracts' });
}

function doPost(e) {
  var req;
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'bad request' }); }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var a = String(req.action || '');
    var studio = ['createContract', 'listContracts', 'voidContract', 'resendLink',
                  'saveBooking', 'listBookings', 'deleteBooking', 'checkKey'];
    if (studio.indexOf(a) !== -1) {
      if (!isAdmin_(req.key)) return json_({ ok: false, error: 'Studio key is missing or wrong.' });
      if (a === 'checkKey') return json_({ ok: true });
      if (a === 'createContract') return json_(createContract_(req));
      if (a === 'listContracts') return json_(listContracts_());
      if (a === 'voidContract') return json_(voidContract_(req));
      if (a === 'resendLink') return json_(resendLink_(req));
      if (a === 'saveBooking') return json_(saveBooking_(req));
      if (a === 'listBookings') return json_(listBookings_());
      if (a === 'deleteBooking') return json_(deleteBooking_(req));
    }
    if (a === 'getContract') return json_(getContract_(req));
    if (a === 'sign') return json_(sign_(req));
    if (a === 'downloadPdf') return json_(downloadPdf_(req));
    return json_({ ok: false, error: 'unknown action' });
  } catch (err) {
    console.error(err && err.stack || err);
    return json_({ ok: false, error: 'Something went wrong on our side. Please try again in a minute.' });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

/* ───────────────────────── Contracts ───────────────────────── */

var C_HEAD = ['ID', 'Created', 'Couple', 'Emails', 'Wedding date', 'Total', 'Status',
              'Client 1 signed', 'Client 2 signed', 'Studio signed', 'Signed PDF', 'Client token', 'Studio token', 'Doc SHA-256'];

function createContract_(req) {
  var m = req.meta || {};
  var html = String(req.html || '');
  if (html.length < 500) return { ok: false, error: 'The contract looks empty.' };
  if (!m.c1) return { ok: false, error: 'Client 1 name is required.' };
  var emails = String(m.emails || '').split(/[,;\s]+/).filter(function (x) { return /@/.test(x); });
  if (!emails.length) return { ok: false, error: 'Add the couple\'s email first.' };

  var id = 'AS-' + Utilities.formatDate(new Date(), 'America/New_York', 'yyyyMMdd-HHmmss');
  var folder = DriveApp.getFolderById(prop_('FOLDER_ID')).createFolder(id + ' — ' + (m.couple || m.c1));
  var hash = sha256_(html);
  folder.createFile(id + ' contract (as sent).html', html, MimeType.HTML);

  var rec = {
    id: id, created: iso_(), title: req.title || 'Wedding Services Agreement',
    meta: { couple: m.couple || m.c1, c1: m.c1, c2: m.c2 || '', emails: emails, wdate: m.wdate || '',
            total: m.total || '', retainer: m.retainer || '', payHtml: m.payHtml || '', studioName: m.studioName || STUDIO_NAME },
    hash: hash, clientToken: token_(), studioToken: token_(), status: 'Sent',
    signers: {}, optout: null, events: [{ at: iso_(), what: 'Contract created and sent for signing', hash: hash }],
    folderId: folder.getId(), pdfId: ''
  };
  writeRecord_(rec, html);
  var sh = sheet_('Contracts');
  sh.appendRow([id, new Date(), rec.meta.couple, emails.join(', '), rec.meta.wdate, rec.meta.total, 'Sent', '', '', '', '', rec.clientToken, rec.studioToken, hash]);

  var clientUrl = SITE + '/sign/?t=' + rec.clientToken;
  var studioUrl = SITE + '/sign/?t=' + rec.studioToken;
  if (req.sendEmail) {
    emailClientLink_(rec, clientUrl);
    rec.events.push({ at: iso_(), what: 'Signing link emailed to ' + emails.join(', ') });
    writeRecord_(rec);
  }
  return { ok: true, id: id, clientUrl: clientUrl, studioUrl: studioUrl, emailed: !!req.sendEmail };
}

function emailClientLink_(rec, url) {
  var first = [rec.meta.c1, rec.meta.c2].filter(String).map(function (n) { return String(n).split(' ')[0]; }).join(' & ');
  var body = 'Hi ' + first + ',\n\n' +
    'Your Aikhoje Studios wedding contract is ready to review and sign:\n' + url + '\n\n' +
    (rec.meta.c2 ? 'You can each sign from the same link, together or separately.\n\n' : '') +
    'Once you\'ve signed, you\'ll see the link to pay the retainer, which reserves your date.\n\n' +
    'If you have any questions, just reply to this email or call/text (508) 762-8168.\n\n' +
    'Aigbokhai\nAikhoje Studios\nwww.aikhojestudios.com';
  var html = '<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6;color:#151615">' +
    '<p>Hi ' + esc_(first) + ',</p><p>Your Aikhoje Studios wedding contract is ready to review and sign.</p>' +
    '<p><a href="' + url + '" style="display:inline-block;background:#1e291b;color:#efe9dc;padding:12px 22px;text-decoration:none;font-family:Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;font-size:13px">Review &amp; sign</a></p>' +
    (rec.meta.c2 ? '<p>You can each sign from the same link, together or separately.</p>' : '') +
    '<p>Once you\'ve signed, you\'ll see the link to pay the retainer, which reserves your date.</p>' +
    '<p>If you have any questions, just reply to this email or call/text (508) 762-8168.</p>' +
    '<p>Aigbokhai<br>Aikhoje Studios<br><a href="https://www.aikhojestudios.com">aikhojestudios.com</a></p></div>';
  GmailApp.sendEmail(rec.meta.emails.join(','), 'Your Aikhoje Studios contract is ready to sign', body,
    { htmlBody: html, name: STUDIO_NAME, replyTo: STUDIO_EMAIL });
}

function resendLink_(req) {
  var found = findById_(req.id);
  if (!found) return { ok: false, error: 'Contract not found.' };
  var rec = found.rec;
  emailClientLink_(rec, SITE + '/sign/?t=' + rec.clientToken);
  rec.events.push({ at: iso_(), what: 'Signing link re-sent to ' + rec.meta.emails.join(', ') });
  writeRecord_(rec);
  return { ok: true };
}

function getContract_(req) {
  var found = findByToken_(req.t);
  if (!found) return { ok: false, error: 'This signing link isn\'t valid. Please check the link in your email.' };
  var rec = found.rec, role = found.role;
  if (rec.status === 'Void') return { ok: false, error: 'This contract has been withdrawn. Please contact Aikhoje Studios.' };
  var html = readHtml_(rec);
  rec.events.push({ at: iso_(), what: (role === 'studio' ? 'Studio' : 'Client') + ' opened the signing page', ua: String(req.ua || '').slice(0, 200) });
  writeRecord_(rec);
  return { ok: true, role: role, id: rec.id, html: html, hash: rec.hash, meta: publicMeta_(rec), signers: publicSigners_(rec),
           optout: rec.optout, status: rec.status, complete: rec.status === 'Completed',
           payHtml: role === 'client' && clientsDone_(rec) ? rec.meta.payHtml : '' };
}

function sign_(req) {
  var found = findByToken_(req.t);
  if (!found) return { ok: false, error: 'This signing link isn\'t valid.' };
  var rec = found.rec, role = found.role, who = String(req.who || '');
  if (rec.status === 'Void') return { ok: false, error: 'This contract has been withdrawn.' };
  if (rec.status === 'Completed') return { ok: false, error: 'This contract is already fully signed.' };
  if (role === 'studio' && who !== 'studio') return { ok: false, error: 'Use the client link to sign as a client.' };
  if (role === 'client' && who !== 'c1' && who !== 'c2') return { ok: false, error: 'Unknown signer.' };
  if (who === 'c2' && !rec.meta.c2) return { ok: false, error: 'Unknown signer.' };
  if (rec.signers[who]) return { ok: false, error: 'This person has already signed.' };
  if (req.hash !== rec.hash) return { ok: false, error: 'The contract changed since this page was opened. Please reload and review it again.' };
  if (!req.consent) return { ok: false, error: 'Please agree to sign electronically.' };
  var name = String(req.name || '').trim(), initials = String(req.initials || '').trim();
  var sig = String(req.signature || '');
  if (name.length < 2 || !initials || !/^data:image\/png;base64,/.test(sig) || sig.length > 300000) {
    return { ok: false, error: 'Please add your full name, initials and signature.' };
  }
  if (who === 'studio' && !clientsDone_(rec)) return { ok: false, error: 'The clients haven\'t finished signing yet.' };

  if (who !== 'studio') {
    if (!rec.optout) {
      var choice = String((req.optout && req.optout.choice) || '');
      if (['none', 'private', 'limited'].indexOf(choice) === -1) return { ok: false, error: 'Please choose a portfolio option.' };
      rec.optout = { choice: choice, detail: String((req.optout && req.optout.detail) || '').slice(0, 200), by: who, initials: initials, at: iso_() };
    }
  }
  rec.signers[who] = {
    name: name.slice(0, 120), initials: initials.slice(0, 8), signature: sig, method: req.method === 'type' ? 'typed' : 'drawn',
    at: iso_(), tz: String(req.tz || '').slice(0, 60), ua: String(req.ua || '').slice(0, 300), consent: true
  };
  rec.events.push({ at: iso_(), what: label_(rec, who) + ' agreed to sign electronically and signed (' + rec.signers[who].method + ' signature)', hash: rec.hash, ua: rec.signers[who].ua });

  if (who !== 'studio' && clientsDone_(rec)) {
    rec.status = 'Signed by client';
    notifyStudio_(rec);
  } else if (who !== 'studio') {
    rec.status = 'Partly signed';
  }
  if (who === 'studio') {
    rec.status = 'Completed';
    finalize_(rec);
  }
  writeRecord_(rec);
  updateRow_(rec);
  return { ok: true, status: rec.status, signers: publicSigners_(rec), optout: rec.optout, complete: rec.status === 'Completed',
           payHtml: who !== 'studio' && clientsDone_(rec) ? rec.meta.payHtml : '' };
}

function clientsDone_(rec) {
  return !!rec.signers.c1 && (!rec.meta.c2 || !!rec.signers.c2);
}

function notifyStudio_(rec) {
  var url = SITE + '/sign/?t=' + rec.studioToken;
  GmailApp.sendEmail(STUDIO_EMAIL, 'Signed by ' + rec.meta.couple + ' — ready for your countersignature',
    rec.meta.couple + ' signed their contract (' + rec.id + ').\n\nCountersign here: ' + url +
    '\n\nOnce you sign, the completed PDF is emailed to them and to you automatically.',
    { name: 'Aikhoje Studios contracts' });
}

function finalize_(rec) {
  var html = readHtml_(rec);
  var css = '';
  try { css = UrlFetchApp.fetch(DOC_CSS_URL, { muteHttpExceptions: true }).getContentText(); } catch (e) {}
  var filled = fillSlots_(html, rec);
  var doc = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc_(rec.id) + '</title><style>' + pdfCss_(css) + '</style></head><body>' +
    '<article class="sheet c">' + filled + '</article>' + certificate_(rec) + '</body></html>';
  var folder = DriveApp.getFolderById(rec.folderId);
  folder.createFile(rec.id + ' signed contract.html', doc, MimeType.HTML);
  var pdf = Utilities.newBlob(doc, MimeType.HTML, rec.id + '.html').getAs(MimeType.PDF)
    .setName('Aikhoje Studios – Wedding Services Agreement – ' + rec.meta.couple + ' (signed).pdf');
  var file = folder.createFile(pdf);
  rec.pdfId = file.getId();
  rec.events.push({ at: iso_(), what: 'All parties signed. Signed PDF created and emailed to everyone.', hash: sha256Bytes_(pdf.getBytes()) });

  var first = [rec.meta.c1, rec.meta.c2].filter(String).map(function (n) { return String(n).split(' ')[0]; }).join(' & ');
  var body = 'Hi ' + first + ',\n\nYour wedding contract is now signed by everyone. Your signed copy is attached for your records.\n\n' +
    'Thank you again for choosing Aikhoje Studios. I can\'t wait for your day!\n\nAigbokhai\nAikhoje Studios\n(508) 762-8168\nwww.aikhojestudios.com';
  GmailApp.sendEmail(rec.meta.emails.join(','), 'Your signed Aikhoje Studios contract', body,
    { attachments: [pdf.copyBlob()], name: STUDIO_NAME, replyTo: STUDIO_EMAIL });
  GmailApp.sendEmail(STUDIO_EMAIL, 'Completed: ' + rec.meta.couple + ' contract (' + rec.id + ')',
    'Fully signed. PDF attached and saved in Drive: ' + file.getUrl(), { attachments: [pdf.copyBlob()], name: 'Aikhoje Studios contracts' });
}

/* Put the signatures, initials, dates and opt-out choice into the stored contract HTML. */
function fillSlots_(html, rec) {
  function date(who) { var s = rec.signers[who]; return s ? fmtDate_(s.at) : ''; }
  function sig(who) { var s = rec.signers[who]; return s ? '<span class="signed-sig"><img alt="Signature of ' + esc_(s.name) + '" src="' + s.signature + '"></span>' : ''; }
  function init(who) { var s = rec.signers[who]; return s ? '<span class="signed-init">' + esc_(s.initials) + '</span>' : ''; }
  var out = html;
  ['c1', 'c2', 'studio'].forEach(function (w) {
    out = replaceSlot_(out, 'sig-' + w, sig(w));
    out = replaceSlot_(out, 'date-' + w, rec.signers[w] ? '<span class="signed-val">' + esc_(date(w)) + '</span>' : '');
    out = replaceSlot_(out, 'name-' + w, rec.signers[w] ? '<span class="signed-val">' + esc_(rec.signers[w].name) + '</span>' : '');
  });
  out = replaceSlot_(out, 'init-pkg-c1', init('c1'));
  out = replaceSlot_(out, 'init-pkg-c2', rec.meta.c2 ? init('c2') : '');
  if (rec.optout) {
    var o = rec.optout;
    out = out.replace(/<div data-opt="(none|private|limited)">([\s\S]*?)<\/div>/g, function (all, opt, inner) {
      var on = opt === o.choice;
      inner = inner.replace(/<span data-slot="optbox">[\s\S]*?<\/span>/, '<span data-slot="optbox">' + (on ? '☒' : '☐') + '</span>');
      inner = inner.replace(/<span data-slot="optinit">[\s\S]*?<\/span>/, on ? '<span class="signed-init">' + esc_(o.initials) + '</span>' : '______');
      if (opt === 'limited' && on && o.detail) inner = inner.replace(/<span data-slot="optdetail">[\s\S]*?<\/span>/, '<span class="signed-val">' + esc_(o.detail) + '</span>');
      return '<div data-opt="' + opt + '">' + inner + '</div>';
    });
  }
  return out;
}

function replaceSlot_(html, slot, value) {
  if (!value) return html;
  var re = new RegExp('<span([^>]*?)data-slot="' + slot + '"([^>]*)>[\\s\\S]*?</span>(</span>)?', 'g');
  return html.replace(re, function (all, a, b, extra) {
    // name slots wrap an inner blank span; keep the outer tag balanced
    return value + (slot.indexOf('name-') === 0 && extra ? '' : (extra || ''));
  });
}

function certificate_(rec) {
  var rows = ['c1', 'c2', 'studio'].filter(function (w) { return rec.signers[w]; }).map(function (w) {
    var s = rec.signers[w];
    return '<tr><td><b>' + esc_(label_(rec, w)) + '</b><br>' + esc_(s.name) + '</td><td><img alt="" style="height:36px" src="' + s.signature + '"><br>Initials: ' + esc_(s.initials) +
      '</td><td>' + esc_(fmtDateTime_(s.at)) + '<br><span class="muted">' + esc_(s.method) + ' signature · e-sign consent given' + (s.tz ? ' · ' + esc_(s.tz) : '') + '</span></td></tr>';
  }).join('');
  var ev = rec.events.map(function (e) {
    return '<tr><td>' + esc_(fmtDateTime_(e.at)) + '</td><td>' + esc_(e.what) + (e.ua ? '<br><span class="muted">' + esc_(String(e.ua).slice(0, 140)) + '</span>' : '') + '</td></tr>';
  }).join('');
  return '<article class="sheet c cert" style="page-break-before:always;break-before:page">' +
    '<h1 style="font-size:18pt">CERTIFICATE OF COMPLETION</h1><p class="tag">Electronic signature record</p>' +
    '<table><tbody><tr><td style="width:32%">Document</td><td>' + esc_(rec.title) + ' — ' + esc_(rec.meta.couple) + '</td></tr>' +
    '<tr><td>Contract ID</td><td>' + esc_(rec.id) + '</td></tr>' +
    '<tr><td>Document fingerprint (SHA-256 of the contract as sent and signed)</td><td style="font-family:monospace;font-size:8pt;word-break:break-all">' + rec.hash + '</td></tr>' +
    '<tr><td>Signed through</td><td>aikhojestudios.com secure signing page; each signing link was sent privately to ' + esc_(rec.meta.emails.join(', ')) + '</td></tr></tbody></table>' +
    '<h3>Signatures</h3><table><thead><tr><th>Signer</th><th>Signature</th><th>Signed</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<h3>Audit trail</h3><table><thead><tr><th style="width:30%">Time</th><th>Event</th></tr></thead><tbody>' + ev + '</tbody></table>' +
    '<p class="note">Each signer reviewed the full Agreement, agreed to do business electronically, and adopted the signature and initials shown. Times are shown in Eastern Time.</p></article>';
}

function pdfCss_(docCss) {
  // Google's HTML→PDF converter ignores web fonts and some modern CSS, so add plain fallbacks.
  return docCss.replace(/@font-face[^}]*}/g, '') +
    'body{margin:0;font-family:Georgia,serif;color:#151615}.sheet{box-shadow:none!important;max-width:none!important;padding:0!important;margin:0!important;background:#fff!important}' +
    '.c{font-family:Georgia,serif;font-size:10.5pt}.c h1,.c .bill-head .brandmark{font-family:Georgia,serif;letter-spacing:4px}.c h2{font-family:Georgia,serif;color:#1e291b;border-bottom:1px solid #cfcabd}' +
    '.c table{font-family:Arial,sans-serif;width:100%;border-collapse:collapse}.c th{background:#1e291b;color:#efe9dc;text-align:left;padding:4px 6px}.c td{border:1px solid #b9b5a8;padding:4px 6px;vertical-align:top}' +
    '.c .clause{display:block;margin:6px 0}.c .clause>b{display:inline-block;width:32px}.c .sig{display:block}.c .sig>div{display:block;margin-bottom:14px}' +
    '.c .signed-sig img{height:40px}.muted{color:#5b605a;font-size:8pt}';
}

function voidContract_(req) {
  var found = findById_(req.id);
  if (!found) return { ok: false, error: 'Contract not found.' };
  found.rec.status = 'Void';
  found.rec.events.push({ at: iso_(), what: 'Contract withdrawn by the studio' });
  writeRecord_(found.rec); updateRow_(found.rec);
  return { ok: true };
}

function listContracts_() {
  var sh = sheet_('Contracts'), v = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) {
    out.push({ id: v[i][0], created: v[i][1], couple: v[i][2], emails: v[i][3], wdate: v[i][4], total: v[i][5], status: v[i][6],
               c1: v[i][7], c2: v[i][8], studio: v[i][9], pdf: v[i][10],
               clientUrl: SITE + '/sign/?t=' + v[i][11], studioUrl: SITE + '/sign/?t=' + v[i][12] });
  }
  return { ok: true, contracts: out.reverse() };
}

function downloadPdf_(req) {
  var found = findByToken_(req.t);
  if (!found || !found.rec.pdfId) return { ok: false, error: 'The signed copy isn\'t ready yet.' };
  var f = DriveApp.getFileById(found.rec.pdfId);
  return { ok: true, name: f.getName(), base64: Utilities.base64Encode(f.getBlob().getBytes()) };
}

/* ───────────────────────── Bookings sync ───────────────────────── */

function saveBooking_(req) {
  var id = String(req.id || '').slice(0, 200);
  if (!id || !req.state) return { ok: false, error: 'Nothing to save.' };
  var sh = sheet_('Bookings', ['Booking', 'Updated', 'Wedding date', 'Data (JSON)']);
  var json = JSON.stringify(req.state);
  if (json.length > 45000) return { ok: false, error: 'Booking is too large to save.' };
  var v = sh.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) {
    if (v[i][0] === id) { sh.getRange(i + 1, 2, 1, 3).setValues([[new Date(), req.state.wdate || '', json]]); return { ok: true }; }
  }
  sh.appendRow([id, new Date(), req.state.wdate || '', json]);
  return { ok: true };
}

function listBookings_() {
  var sh = sheet_('Bookings', ['Booking', 'Updated', 'Wedding date', 'Data (JSON)']), v = sh.getDataRange().getValues(), out = {};
  for (var i = 1; i < v.length; i++) { try { out[v[i][0]] = JSON.parse(v[i][3]); } catch (e) {} }
  return { ok: true, bookings: out };
}

function deleteBooking_(req) {
  var sh = sheet_('Bookings', ['Booking', 'Updated', 'Wedding date', 'Data (JSON)']), v = sh.getDataRange().getValues();
  for (var i = v.length - 1; i >= 1; i--) if (v[i][0] === req.id) sh.deleteRow(i + 1);
  return { ok: true };
}

/* ───────────────────────── Storage helpers ───────────────────────── */

function writeRecord_(rec, html) {
  var folder = DriveApp.getFolderById(rec.folderId);
  var name = rec.id + ' record.json';
  var files = folder.getFilesByName(name);
  var data = JSON.stringify(rec);
  if (files.hasNext()) files.next().setContent(data); else folder.createFile(name, data, 'application/json');
  CacheService.getScriptCache().remove('rec:' + rec.id);
}

function readRecord_(id, folderId) {
  var files = DriveApp.getFolderById(folderId).getFilesByName(id + ' record.json');
  return files.hasNext() ? JSON.parse(files.next().getBlob().getDataAsString()) : null;
}

function readHtml_(rec) {
  var files = DriveApp.getFolderById(rec.folderId).getFilesByName(rec.id + ' contract (as sent).html');
  return files.hasNext() ? files.next().getBlob().getDataAsString() : '';
}

function findByToken_(t) {
  t = String(t || '');
  if (t.length < 20) return null;
  var v = sheet_('Contracts').getDataRange().getValues();
  for (var i = 1; i < v.length; i++) {
    if (v[i][11] === t || v[i][12] === t) {
      var rec = recordFromRow_(v[i]);
      return rec ? { rec: rec, role: v[i][12] === t ? 'studio' : 'client', row: i + 1 } : null;
    }
  }
  return null;
}

function findById_(id) {
  var v = sheet_('Contracts').getDataRange().getValues();
  for (var i = 1; i < v.length; i++) if (v[i][0] === id) { var r = recordFromRow_(v[i]); return r ? { rec: r, row: i + 1 } : null; }
  return null;
}

function recordFromRow_(row) {
  var it = DriveApp.getFolderById(prop_('FOLDER_ID')).getFoldersByName(row[0] + ' — ' + row[2]);
  if (!it.hasNext()) {
    var all = DriveApp.getFolderById(prop_('FOLDER_ID')).getFolders();
    while (all.hasNext()) { var f = all.next(); if (f.getName().indexOf(row[0] + ' — ') === 0) return readRecord_(row[0], f.getId()); }
    return null;
  }
  return readRecord_(row[0], it.next().getId());
}

function updateRow_(rec) {
  var sh = sheet_('Contracts'), v = sh.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) {
    if (v[i][0] === rec.id) {
      sh.getRange(i + 1, 7, 1, 5).setValues([[rec.status,
        rec.signers.c1 ? new Date(rec.signers.c1.at) : '', rec.signers.c2 ? new Date(rec.signers.c2.at) : '',
        rec.signers.studio ? new Date(rec.signers.studio.at) : '',
        rec.pdfId ? 'https://drive.google.com/file/d/' + rec.pdfId + '/view' : '']]);
      return;
    }
  }
}

function sheet_(name, head) {
  var ss = SpreadsheetApp.openById(prop_('SHEET_ID'));
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(head || (name === 'Contracts' ? C_HEAD : ['Booking', 'Updated', 'Wedding date', 'Data (JSON)']));
    sh.setFrozenRows(1);
    var first = ss.getSheetByName('Sheet1'); if (first && ss.getSheets().length > 1) ss.deleteSheet(first);
  }
  return sh;
}

function publicMeta_(rec) {
  return { couple: rec.meta.couple, c1: rec.meta.c1, c2: rec.meta.c2, wdate: rec.meta.wdate, studioName: rec.meta.studioName };
}

function publicSigners_(rec) {
  var out = {};
  Object.keys(rec.signers).forEach(function (w) {
    var s = rec.signers[w];
    out[w] = { name: s.name, initials: s.initials, at: s.at, date: fmtDate_(s.at), signature: s.signature };
  });
  return out;
}

function label_(rec, who) {
  return who === 'studio' ? 'Studio (' + (rec.meta.studioName || STUDIO_NAME) + ')' : who === 'c1' ? 'Client 1' : 'Client 2';
}

/* ───────────────────────── Utilities ───────────────────────── */

function isAdmin_(key) { var k = prop_('ADMIN_KEY'); return !!k && String(key || '') === k; }
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function token_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); }
function iso_() { return new Date().toISOString(); }
function fmtDate_(iso) { return Utilities.formatDate(new Date(iso), 'America/New_York', 'MMMM d, yyyy'); }
function fmtDateTime_(iso) { return Utilities.formatDate(new Date(iso), 'America/New_York', 'MMMM d, yyyy h:mm:ss a z'); }
function sha256_(s) { return sha256Bytes_(Utilities.newBlob(s).getBytes()); }
function sha256Bytes_(bytes) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function esc_(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}

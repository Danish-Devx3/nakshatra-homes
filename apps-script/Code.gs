/**
 * Nakshatra Homes: lead store and admin API (Google Apps Script)
 * Set up the Sheet this script is bound to: Extensions > Apps Script > paste this > Deploy.
 */
const ADMIN_PASSWORD = 'SET_YOUR_ADMIN_PASSWORD';   // the admin portal checks this; keep it private
const SHEET_NAME = 'Leads';
const HEADERS = ['Time', 'Name', 'Phone', 'Email', 'Source', 'Interest', 'Message', 'Page', 'Status', 'Notes'];
const STATUSES = ['New', 'Contacted', 'Site visit booked', 'Negotiation', 'Booked', 'Not interested'];

function sheet_() {
  const ss = SpreadsheetApp.openById('1rvTbnoLZK9PDXmlqvQv2-HyZ-z3ITBlhAqiZ4EZImbc');
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#e4d2b6');
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

const clean_ = (v, n) => String(v == null ? '' : v).replace(/^[=+\-@]/, "'").slice(0, n || 500);

// Website form + chatbot send leads here (POST, text/plain JSON body)
function doPost(e) {
  try {
    const d = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (d.hp) return json_({ ok: true });                 // honeypot: bots fill it
    const phone = clean_(d.phone, 20).replace(/[^\d+ ]/g, '');
    if (!d.name || phone.replace(/\D/g, '').length < 10) return json_({ ok: false, error: 'name and phone required' });
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      sheet_().appendRow([new Date(), clean_(d.name, 80), "'" + phone, clean_(d.email, 120), clean_(d.source, 60),
        clean_(d.interest, 120), clean_(d.message, 1000), clean_(d.page, 200), 'New', '']);
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

// Admin portal reads and updates leads here (GET, needs the password)
function doGet(e) {
  const p = e.parameter || {};
  if (p.key !== ADMIN_PASSWORD) { Utilities.sleep(800); return json_({ ok: false, error: 'unauthorised' }); }
  const sh = sheet_();
  if (p.action === 'update') {
    const row = Number(p.row);
    if (row >= 2 && row <= sh.getLastRow()) {
      if (p.status && STATUSES.indexOf(p.status) > -1) sh.getRange(row, 9).setValue(p.status);
      if (p.notes != null) sh.getRange(row, 10).setValue(clean_(p.notes, 1000));
    }
    return json_({ ok: true });
  }
  const values = sh.getDataRange().getValues();
  const leads = values.slice(1).map((r, i) => ({
    row: i + 2, time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), name: r[1], phone: String(r[2]),
    email: r[3], source: r[4], interest: r[5], message: r[6], page: r[7], status: r[8] || 'New', notes: r[9] || ''
  })).reverse();
  return json_({ ok: true, leads: leads, statuses: STATUSES });
}

// Carefully You · Shooter Mind Check → Google Sheet
// Paste ALL of this into Extensions > Apps Script in your Google Sheet. See SETUP-GUIDE.md.

const SHEET_NAME = 'Quiz entries';
const HEAD = ['Session ID','Started','Completed','Status','Name','Mobile','City','Country','Gender','Age group','Consent',
  'Total /100','Result','Result summary','Before the match','On the line','After the shot','Biggest leak','Other leaks',
  'Q1','Q2','Q3','Q4','Q5','Q6','Q7','Q8','Q9','Q10','Page'];

// Run this once from the editor (select "setup" and press Run) to create the tab and headings.
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]); // keeps headings up to date
  sh.setFrozenRows(1);
  sh.setColumnWidth(HEAD.indexOf('Result summary') + 1, 420);
  sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#e2cbbb');
}

// Open the Web app URL in a browser to check it's live.
function doGet() {
  return ContentService.createTextOutput('Carefully You quiz sheet is connected.');
}

// The quiz sends each entry here.
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sh0 = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sh0 || sh0.getLastRow() === 0) setup();
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (d['Mobile']) d['Mobile'] = "'" + String(d['Mobile']); // keep as text
    const row = HEAD.map(h => (d[h] === undefined ? '' : String(d[h]).slice(0, 500)));

    // One row per attempt: "Started" creates it, "Completed" fills in the results.
    const last = sh.getLastRow();
    let found = -1;
    if (last > 1) {
      const ids = sh.getRange(2, 1, last - 1, 1).getValues().map(r => r[0]);
      found = ids.indexOf(d['Session ID']);
    }
    if (found > -1) {
      const r = found + 2;
      const old = sh.getRange(r, 1, 1, HEAD.length).getValues()[0];
      sh.getRange(r, 1, 1, HEAD.length).setValues([row.map((v, k) => (v === '' ? old[k] : v))]);
    } else {
      sh.appendRow(row);
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

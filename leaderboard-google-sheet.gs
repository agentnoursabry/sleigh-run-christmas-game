/**
 * Sleigh Run leaderboard — paste into a Google Sheet's Apps Script editor
 * (Extensions → Apps Script), then Deploy → New deployment → Web app,
 * Execute as: Me, Who has access: Anyone.
 * Scores land in a "Scores" tab you can read, sort or tidy by hand.
 */
var LEVELS = 10, MAX_LEVEL = 2200;
var HEAD = ['id', 'name', 'total', 'stars', 'done', 'updated', 'progress'];

function sheet_() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName('Scores');
  if (!sh) { sh = ss.insertSheet('Scores'); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  var v = sheet_().getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) if (v[i][0]) out.push({ id: String(v[i][0]), name: String(v[i][1]), total: +v[i][2] || 0, stars: +v[i][3] || 0, done: +v[i][4] || 0, progress: String(v[i][6] || '') });
  out.sort(function (a, b) { return b.total - a.total || b.stars - a.stars; });
  return json_(out.slice(0, 200));
}

function doPost(e) {
  var b; try { b = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false }); }
  var id = String(b.id || ''), name = String(b.name || '').replace(/[\u0000-\u001f<>=+@]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
  // id is the player's name in lowercase (same name on any device = same player)
  if (!/^[a-z0-9-]{1,80}$/.test(id) || !name) return json_({ ok: false });
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_(), v = sh.getDataRange().getValues(), row = -1, prevP = {};
    for (var r = 1; r < v.length; r++) if (String(v[r][0]) === id) { row = r + 1; try { prevP = JSON.parse(v[r][6] || '{}'); } catch (x) {} break; }
    // Keep the best of the saved and the new result for every level; totals are recomputed from those,
    // so nobody can post an impossible number and nothing ever goes down.
    var best = {}, sts = {}, total = 0, stars = 0, done = 0;
    for (var i = 1; i <= LEVELS; i++) {
      var k = 'l' + i;
      var sc = Math.max(+((prevP.best || {})[k]) || 0, Math.max(0, Math.min(MAX_LEVEL, Math.round(+((b.best || {})[k]) || 0))));
      var st = Math.max(+((prevP.st || {})[k]) || 0, Math.max(0, Math.min(3, Math.round(+((b.st || {})[k]) || 0))));
      if (sc > 0) { best[k] = sc; total += sc; done++; }
      if (st > 0) { sts[k] = st; stars += st; }
    }
    var v = String(b.v || prevP.v || 'classic').replace(/[^a-z]/g, '').slice(0, 20);
    var rec = [id, name, total, stars, done, new Date(), JSON.stringify({ best: best, st: sts, v: v })];
    if (row > 0) sh.getRange(row, 1, 1, 7).setValues([rec]); else sh.appendRow(rec);
  } finally { lock.releaseLock(); }
  return json_({ ok: true });
}

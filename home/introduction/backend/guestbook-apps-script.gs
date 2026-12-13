function sheet() { return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]; }

function doPost(e) {
  const p = e.parameter;
  const clean = (v, max) => String(v || "").slice(0, max).replace(/^[=+\-@]/, "'$&");
  if (p.name && p.message)
    sheet().appendRow([new Date(), clean(p.name, 40), clean(p.website, 300), clean(p.message, 1000), "", ""]);
  return ContentService.createTextOutput("ok");
}

function doGet() {
  const entries = sheet().getDataRange().getValues().slice(1)
    .filter(r => String(r[4]).toLowerCase() === "yes")
    .reverse()
    .map(r => ({
      date: Utilities.formatDate(new Date(r[0]), "Asia/Manila", "dd/MM/yyyy"),
      name: r[1], website: r[2], message: r[3], reply: r[5]
    }));
  return ContentService.createTextOutput(JSON.stringify({ success: true, count: entries.length, entries }))
    .setMimeType(ContentService.MimeType.JSON);
}

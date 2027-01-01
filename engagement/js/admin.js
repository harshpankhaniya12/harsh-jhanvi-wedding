/* =====================================================================
   Guest link generator — Excel/CSV in → personalised links → Excel out.
   Everything runs in the browser; no data leaves this computer.
   ===================================================================== */
(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const LS_BASE = "np27-admin-base";
  const MAX_BYTES = 5 * 1024 * 1024, MAX_ROWS = 5000;

  let rows = [];          // processed guests
  let extraCols = [];     // original columns we don't map, preserved in the export
  let sourceName = "guests";

  /* ---------- Base URL ---------- */
  const defaultBase = () => new URL("./", location.href).href;
  function getBase() { try { return localStorage.getItem(LS_BASE) || defaultBase(); } catch (e) { return defaultBase(); } }
  function showBaseNote() {
    const b = getBase(), n = $("#baseNote");
    if (/^https?:\/\/(localhost|127\.0\.0\.1)/.test(b) || b.startsWith("file:")) {
      n.className = "note warn"; n.textContent = "⚠ This is a local test address. Before sending links to guests, enter the real public website address and press Save, then download the Excel again.";
    } else { n.className = "note"; n.textContent = "Links will look like: " + b + "?g=…"; }
  }
  $("#baseUrl").value = getBase(); showBaseNote();
  $("#saveBase").addEventListener("click", () => {
    let v = $("#baseUrl").value.trim();
    try { const u = new URL(v); if (!/^https?:$/.test(u.protocol)) throw 0; v = u.href; } catch (e) { toast("Please enter a full address starting with https://"); return; }
    if (!/\/$|\.html?$/.test(new URL(v).pathname)) v += "/";
    try { localStorage.setItem(LS_BASE, v); } catch (e) {}
    $("#baseUrl").value = v; showBaseNote();
    if (rows.length) { buildLinks(); render(); toast("Saved. All links now use the new address."); } else toast("Saved");
  });

  /* ---------- Column mapping ---------- */
  const norm = s => String(s || "").toLowerCase().replace(/[\s_\-.:/]+/g, "");
  const HEADERS = {
    name: ["guestname", "name", "guest", "fullname", "નામ", "મહેમાનનુંનામ", "મહેમાન"],
    mobile: ["mobilenumber", "mobile", "mobileno", "phone", "phonenumber", "contact", "number", "whatsapp", "મોબાઈલ", "મોબાઇલ", "મોબાઈલનંબર", "ફોન"],
    relation: ["relation", "relationship", "relative", "સંબંધ"],
    lang: ["language", "lang", "preferredlanguage", "ભાષા"],
    type: ["invitationtype", "invitetype", "type", "invitation", "આમંત્રણ", "આમંત્રણપ્રકાર"]
  };
  function mapHeaders(headers) {
    const map = {};
    headers.forEach((h, i) => {
      const n = norm(h);
      for (const [key, alts] of Object.entries(HEADERS)) if (map[key] == null && alts.includes(n)) { map[key] = i; return; }
    });
    return map;
  }

  /* ---------- Value parsing ---------- */
  function parseLang(v) {
    const s = norm(v);
    if (!s) return { lang: "gu", note: "" };
    if (["gujarati", "guj", "gu", "ગુજરાતી"].includes(s)) return { lang: "gu", note: "" };
    if (["english", "eng", "en", "અંગ્રેજી", "ઇંગ્લિશ"].includes(s)) return { lang: "en", note: "" };
    return { lang: "gu", note: `Unknown language "${v}", used Gujarati` };
  }
  function parseType(v, relation) {
    const s = norm(v);
    if (["individual", "single", "self", "personal", "આપશ્રી"].includes(s)) return "individual";
    if (["couple", "both", "twopersons", "આપબંને", "બંને"].includes(s)) return "couple";
    if (["family", "withfamily", "સહકુટુંબ", "પરિવાર", "કુટુંબ"].includes(s)) return "family";
    const r = norm(relation);
    if (/friend|colleague|coworker|office|classmate|મિત્ર|સહકર્મી/.test(r)) return "individual";
    return "family";
  }
  function parseMobile(v) {
    const raw = String(v == null ? "" : v).trim();
    if (!raw) return { mobile: "", digits: "", note: "" };
    let d = raw.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    if (!/^[6-9]\d{9}$/.test(d)) return { mobile: raw, digits: "", note: "Check mobile number" };
    return { mobile: raw, digits: d, note: "" };
  }

  /* ---------- Reading files ---------- */
  function readFile(file) {
    $("#alerts").textContent = "";
    $("#fileName").textContent = file.name;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!["xlsx", "xls", "csv"].includes(ext)) return alertMsg("err", "Please upload an .xlsx, .xls or .csv file.");
    if (file.size > MAX_BYTES) return alertMsg("err", "File is larger than 5 MB. Please remove extra sheets or images and try again.");
    if (typeof XLSX === "undefined") return alertMsg("err", "The Excel reader could not load. Check the internet connection and refresh the page.");
    sourceName = file.name.replace(/\.[^.]+$/, "");
    const fr = new FileReader();
    fr.onerror = () => alertMsg("err", "Could not read the file.");
    fr.onload = () => {
      try {
        const wb = ext === "csv"
          ? XLSX.read(new TextDecoder("utf-8").decode(new Uint8Array(fr.result)), { type: "string", raw: true })
          : XLSX.read(fr.result, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        if (!ws) return alertMsg("err", "The file has no sheets.");
        const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "", raw: false, blankrows: false });
        processTable(aoa);
      } catch (e) { console.error(e); alertMsg("err", "This file could not be read as a spreadsheet. Is it a valid Excel/CSV file?"); }
    };
    fr.readAsArrayBuffer(file);
  }

  function processTable(aoa) {
    $("#alerts").textContent = "";
    // find the header row (first row with a recognisable name column, within the first 10 rows)
    let hIdx = -1, map = {};
    for (let i = 0; i < Math.min(10, aoa.length); i++) { const m = mapHeaders(aoa[i]); if (m.name != null) { hIdx = i; map = m; break; } }
    if (hIdx < 0) return alertMsg("err", 'Could not find a "Guest Name" column. Please make the first row of the sheet the column headings (Guest Name, Mobile Number, Relation, Language).');
    const headers = aoa[hIdx].map(h => String(h).trim());
    const used = new Set(Object.values(map));
    extraCols = headers.map((h, i) => ({ h, i })).filter(c => !used.has(c.i) && c.h);
    const body = aoa.slice(hIdx + 1).filter(r => r.some(c => String(c).trim() !== ""));
    if (!body.length) return alertMsg("err", "The sheet has headings but no guest rows.");
    if (body.length > MAX_ROWS) return alertMsg("err", `Too many rows (${body.length}). The limit is ${MAX_ROWS}.`);
    if (map.mobile == null) alertMsg("warn", "No Mobile Number column found. Links will still be generated, but WhatsApp send links can't be created.");
    if (map.lang == null) alertMsg("warn", "No Language column found. Everyone gets the Gujarati invitation (changeable per guest below).");

    const seenPair = new Map(), seenName = new Map(), seenMobile = new Map();
    rows = body.map((r, k) => {
      const get = key => map[key] == null ? "" : String(r[map[key]] ?? "").trim();
      const name = get("name").replace(/\s+/g, " ");
      const relation = get("relation");
      const L = parseLang(get("lang"));
      const mob = parseMobile(get("mobile"));
      const row = {
        line: hIdx + 2 + k,   // spreadsheet row number
        name, mobile: mob.mobile, digits: mob.digits, relation,
        langRaw: get("lang"), lang: L.lang,
        typeRaw: get("type"), type: parseType(get("type"), relation),
        extras: extraCols.map(c => r[c.i] ?? ""),
        seq: 1, url: "", status: "", level: "ok", notes: []
      };
      if (!name) { row.status = "Missing name"; row.level = "err"; return row; }
      const nKey = name.toLowerCase();
      const pairKey = nKey + "|" + (mob.digits || mob.mobile);
      if (seenPair.has(pairKey)) { row.status = `Duplicate of row ${seenPair.get(pairKey)}`; row.level = "err"; return row; }
      seenPair.set(pairKey, row.line);
      if (seenName.has(nKey)) { row.seq = seenName.get(nKey).count + 1; seenName.get(nKey).count++; row.notes.push(`Same name as row ${seenName.get(nKey).first}`); }
      else seenName.set(nKey, { first: row.line, count: 1 });
      if (mob.digits) { if (seenMobile.has(mob.digits)) row.notes.push(`Same mobile as row ${seenMobile.get(mob.digits)}`); else seenMobile.set(mob.digits, row.line); }
      if (mob.note) row.notes.push(mob.note);
      if (L.note) row.notes.push(L.note);
      return row;
    });
    buildLinks(); render();
    const bad = rows.filter(r => r.level === "err").length;
    alertMsg(bad ? "warn" : "ok", `Read ${rows.length} rows: ${rows.length - bad} invitation links generated${bad ? `, ${bad} skipped (see “Needs attention”)` : ""}.`);
    $("#results").hidden = false; $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Links ---------- */
  function buildLinks() {
    const base = getBase();
    rows.forEach(r => {
      if (r.level === "err") { r.url = ""; return; }
      r.url = window.InviteCodec.buildUrl(base, { name: r.name, type: r.type, lang: r.lang, seq: r.seq });
      r.level = r.notes.length ? "warn" : "ok";
      r.status = r.notes.length ? "Generated · " + r.notes.join("; ") : "Generated";
    });
    assertUnique();
  }
  function assertUnique() {
    const seen = new Set();
    rows.forEach(r => { if (!r.url) return; if (seen.has(r.url)) { r.url = ""; r.level = "err"; r.status = "Duplicate link — check this row"; } else seen.add(r.url); });
  }
  function waText(r) {
    return r.lang === "en"
      ? `Dear ${r.name},

With great joy, we invite you to the engagement of Niharika & Priyanshu on Tuesday, 26 January 2027, 10:00 AM, in Ahmedabad.

Your personal invitation:
${r.url}

— Dineshbhai & Rekhaben Pankhaniya`
      : `સ્નેહી ${r.name},

અમારી દીકરી ચિ. નિહારિકા અને ચિ. પ્રિયાંશુના શુભ સગાઈ પ્રસંગે (મંગળવાર, ૨૬ જાન્યુઆરી ૨૦૨૭, સવારે ૧૦:૦૦ કલાકે) આપને ભાવભર્યું આમંત્રણ છે.

આપનું વ્યક્તિગત આમંત્રણ:
${r.url}

— દિનેશભાઈ અને રેખાબેન પાણખાણિયા`;
  }
  const waLink = r => r.digits && r.url ? `https://wa.me/91${r.digits}?text=${encodeURIComponent(waText(r))}` : "";

  /* ---------- WhatsApp: sent status + "send to everyone" queue ----------
     WhatsApp lets no website send by itself, so each guest is one tap of Send.
     Sent status is kept only in this browser (localStorage), keyed by the
     invitation token, never by the mobile number. */
  const LS_SENT = "np27-wa-sent", LS_APP = "np27-wa-app";
  let sent = {}; try { sent = JSON.parse(localStorage.getItem(LS_SENT) || "{}") || {}; } catch (e) { sent = {}; }
  const skipped = new Set();
  let lastOpened = null;
  const sentKey = r => (r.url.split("?g=")[1] || r.url);
  const isSent = r => !!(r.url && sent[sentKey(r)]);
  function setSent(r, v) {
    if (!r.url) return;
    if (v) sent[sentKey(r)] = Date.now(); else delete sent[sentKey(r)];
    try { localStorage.setItem(LS_SENT, JSON.stringify(sent)); } catch (e) {}
  }
  const useApp = () => $("#saApp").checked;
  try { $("#saApp").checked = localStorage.getItem(LS_APP) === "1"; } catch (e) {}
  $("#saApp").addEventListener("change", () => { try { localStorage.setItem(LS_APP, useApp() ? "1" : "0"); } catch (e) {} });
  function openWhatsApp(r) {
    if (useApp()) {   // WhatsApp desktop app, no browser tab
      location.href = `whatsapp://send?phone=91${r.digits}&text=${encodeURIComponent(waText(r))}`;
    } else {          // one reused tab/window, so tabs don't pile up
      const w = window.open(waLink(r), "np27-whatsapp");
      if (!w) location.href = waLink(r);
    }
  }
  const sendable = () => rows.filter(r => r.url && r.digits);
  const nextGuest = () => sendable().find(r => !isSent(r) && !skipped.has(r));
  function renderQueue() {
    const list = sendable(), done = list.filter(isSent).length, total = list.length, cur = nextGuest();
    $("#sendAll").hidden = !total;
    if (!total) return;
    $("#saCount").innerHTML = ""; $("#saCount").append(el("b", null, `${done} / ${total}`), el("span", null, "sent"));
    $("#saBar").style.width = `${total ? (done / total) * 100 : 0}%`;
    const now = $("#saNow"), go = $("#saGo"); now.textContent = "";
    if (cur) {
      now.append("Next: ", el("b", null, cur.name), ` · ${cur.mobile}${cur.relation ? " · " + cur.relation : ""} · ${LANG_LABEL[cur.lang]}`);
      go.textContent = `Open WhatsApp for ${cur.name} →`; go.disabled = false; $("#saSkip").disabled = false;
    } else {
      const left = list.length - done;
      now.append(el("b", null, left ? `Done for now. ${left} skipped guest${left > 1 ? "s" : ""} not sent yet.` : `🎉 All ${total} guests have been sent their invitation.`));
      go.textContent = left ? "Go through skipped guests again" : "All sent ✓"; go.disabled = !left; $("#saSkip").disabled = true;
    }
    const last = $("#saLast"); last.textContent = "";
    if (lastOpened && isSent(lastOpened)) {
      const undo = el("button", null, "Not sent? Undo"); undo.type = "button";
      undo.addEventListener("click", () => { setSent(lastOpened, false); lastOpened = null; render(); });
      last.append(`Marked sent: ${lastOpened.name}. `, undo); last.hidden = false;
    } else last.hidden = true;
  }
  $("#saGo").addEventListener("click", () => {
    let cur = nextGuest();
    if (!cur && skipped.size) { skipped.clear(); cur = nextGuest(); if (cur) { render(); return; } }
    if (!cur) return;
    openWhatsApp(cur); setSent(cur, true); lastOpened = cur; render();
  });
  $("#saSkip").addEventListener("click", () => { const cur = nextGuest(); if (cur) { skipped.add(cur); render(); } });
  $("#saReset").addEventListener("click", () => {
    if (!confirm("Mark every guest in this list as NOT sent?\n\nUse this only if you want to send the invitations again.")) return;
    sendable().forEach(r => setSent(r, false)); skipped.clear(); lastOpened = null; render(); toast("Sent status cleared");
  });

  /* ---------- Table ---------- */
  const TYPE_LABEL = { individual: "Individual (આપશ્રી)", couple: "Couple (આપ બંને)", family: "Family (સહકુટુંબ)" };
  const LANG_LABEL = { gu: "Gujarati", en: "English" };
  function render() {
    const q = $("#search").value.trim().toLowerCase(), f = $("#filter").value, qd = q.replace(/\D/g, "");
    const tb = $("#tbody"); tb.textContent = "";
    const frag = document.createDocumentFragment();
    rows.forEach((r, idx) => {
      if (f === "ok" && r.level === "err") return;
      if (f === "issue" && r.level === "ok") return;
      if (f === "unsent" && (!r.url || !r.digits || isSent(r))) return;
      if (f === "sent" && !isSent(r)) return;
      if (q && !(r.name.toLowerCase().includes(q) || (qd && (r.digits || r.mobile).replace(/\D/g, "").includes(qd)) || r.relation.toLowerCase().includes(q))) return;
      const tr = el("tr");
      tr.append(el("td", null, r.line), el("td", "name", r.name || "—"), el("td", null, r.mobile), el("td", null, r.relation));
      const tdL = el("td"), tdT = el("td");
      if (r.level !== "err") {
        const sl = el("select"); Object.entries(LANG_LABEL).forEach(([v, l]) => { const o = el("option", null, l); o.value = v; o.selected = v === r.lang; sl.append(o); });
        sl.addEventListener("change", () => { r.lang = sl.value; r.notes = r.notes.filter(n => !n.startsWith("Unknown language")); buildLinks(); render(); });
        const st = el("select"); Object.entries(TYPE_LABEL).forEach(([v, l]) => { const o = el("option", null, l); o.value = v; o.selected = v === r.type; st.append(o); });
        st.addEventListener("change", () => { r.type = st.value; buildLinks(); render(); });
        tdL.append(sl); tdT.append(st);
      }
      const tdLink = el("td", "links");
      if (r.url) {
        const open = el("a", "btn ghost mini", "Open"); open.href = r.url; open.target = "_blank"; open.rel = "noopener";
        const copy = el("button", "btn ghost mini", "Copy"); copy.type = "button"; copy.addEventListener("click", () => copyText(r.url));
        tdLink.append(open, copy);
        if (r.digits) {
          const wa = el("button", "btn mini wa", "WhatsApp"); wa.type = "button";
          wa.addEventListener("click", () => { openWhatsApp(r); setSent(r, true); lastOpened = r; render(); });
          tdLink.append(wa);
          if (isSent(r)) tdLink.append(el("span", "sent-tag", "✓ Sent"));
        }
      }
      const tdS = el("td"); tdS.append(el("span", "badge " + r.level, r.status));
      tr.append(tdL, tdT, tdLink, tdS);
      frag.append(tr);
    });
    tb.append(frag);
    const total = rows.length, gen = rows.filter(r => r.url).length, err = rows.filter(r => r.level === "err").length, warn = rows.filter(r => r.level === "warn").length;
    const fam = rows.filter(r => r.url && r.type === "family").length;
    $("#stats").innerHTML = "";
    [[total, "Rows in file"], [gen, "Links generated"], [fam, "Family invitations"], [warn, "Generated with notes"], [err, "Skipped (missing / duplicate)"]]
      .forEach(([n, l]) => { const s = el("div", "stat"); s.append(el("b", null, n), el("span", null, l)); $("#stats").append(s); });
    renderQueue();
  }
  $("#search").addEventListener("input", render);
  $("#filter").addEventListener("change", render);

  /* ---------- Export ---------- */
  const HEAD = ["Guest Name", "Mobile Number", "Relation", "Language", "Invitation Type", "Personalized Invitation URL", "WhatsApp Send Link", "Status", "WhatsApp Sent"];
  function exportRows() {
    return rows.map(r => [r.name, r.mobile, r.relation, r.level === "err" ? r.langRaw : LANG_LABEL[r.lang], r.level === "err" ? r.typeRaw : TYPE_LABEL[r.type].split(" ")[0], r.url, waLink(r), r.status, isSent(r) ? "Yes" : "", ...r.extras]);
  }
  function stamp() { const d = new Date(), p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; }
  $("#dlXlsx").addEventListener("click", () => {
    if (!rows.length) return;
    const head = [...HEAD, ...extraCols.map(c => c.h)];
    const data = exportRows();
    const ws = XLSX.utils.aoa_to_sheet([head, ...data]);
    data.forEach((r, i) => {
      [[5, "Open invitation"], [6, "Send on WhatsApp"]].forEach(([c, tip]) => {
        if (!r[c]) return;
        const ref = XLSX.utils.encode_cell({ r: i + 1, c });
        ws[ref].l = { Target: r[c], Tooltip: tip };
      });
      const mref = XLSX.utils.encode_cell({ r: i + 1, c: 1 });   // keep mobile numbers as text (no 9.87E+09)
      if (ws[mref]) { ws[mref].t = "s"; ws[mref].v = String(r[1]); }
    });
    ws["!cols"] = [{ wch: 28 }, { wch: 15 }, { wch: 14 }, { wch: 11 }, { wch: 16 }, { wch: 70 }, { wch: 40 }, { wch: 34 }, { wch: 14 }, ...extraCols.map(() => ({ wch: 16 }))];
    ws["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: data.length, c: head.length - 1 } }) };
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Invitation Links");
    XLSX.writeFile(wb, `${sourceName}-invitation-links-${stamp()}.xlsx`, { compression: true });
  });
  $("#dlCsv").addEventListener("click", () => {
    if (!rows.length) return;
    const ws = XLSX.utils.aoa_to_sheet([[...HEAD, ...extraCols.map(c => c.h)], ...exportRows()]);
    const csv = "﻿" + XLSX.utils.sheet_to_csv(ws);   // BOM so Excel shows Gujarati correctly
    const a = el("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = `${sourceName}-invitation-links-${stamp()}.csv`;
    document.body.append(a); a.click(); a.remove();
  });
  $("#regen").addEventListener("click", () => {
    if (!rows.length) return;
    if (!confirm("Rebuild every link using the current website address?\n\nLinks for the same guest stay the same unless the website address, language or invitation type changed.")) return;
    buildLinks(); render(); toast("Links regenerated");
  });

  /* ---------- Template & sample ---------- */
  $("#tplXlsx").addEventListener("click", () => {
    const ws = XLSX.utils.aoa_to_sheet([["Guest Name", "Mobile Number", "Relation", "Language", "Invitation Type"], ["", "", "", "Gujarati", "Family"]]);
    ws["!cols"] = [{ wch: 28 }, { wch: 16 }, { wch: 14 }, { wch: 12 }, { wch: 16 }];
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Guests"); XLSX.writeFile(wb, "guest-list-template.xlsx");
  });
  $("#loadSample").addEventListener("click", () => {
    sourceName = "sample-guests"; $("#fileName").textContent = "Sample guests (built-in)";
    processTable([
      ["Guest Name", "Mobile Number", "Relation", "Language"],
      ["Rajesh Patel", "9876543210", "Mama", "Gujarati"],
      ["Amit Shah", "9876543211", "Friend", "English"],
      ["Neha Patel", "9876543212", "Sister", "Gujarati"],
      ["શ્રી રમેશભાઈ પટેલ", "+91 98765 43213", "Kaka", ""],
      ["Mr. & Mrs. Mehta", "98765-43214", "Neighbour", "English"],
      ["", "9876543215", "Friend", "English"],
      ["Rajesh Patel", "9876543210", "Mama", "Gujarati"],
      ["Rajesh Patel", "9123456780", "Colleague", "English"],
      ["Kiran Joshi", "12345", "Friend", "Hindi"]
    ]);
  });

  /* ---------- Drag & drop ---------- */
  const drop = $("#drop");
  $("#file").addEventListener("change", e => { const f = e.target.files[0]; if (f) readFile(f); e.target.value = ""; });
  ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("is-over"); }));
  ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("is-over"); }));
  drop.addEventListener("drop", e => { const f = e.dataTransfer.files[0]; if (f) readFile(f); });

  /* ---------- UI helpers ---------- */
  function alertMsg(level, text) { $("#alerts").append(el("div", "alert " + level, text)); }
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), 2200); }
  async function copyText(s) {
    try { await navigator.clipboard.writeText(s); } catch (e) { const ta = el("textarea"); ta.value = s; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast("Link copied");
  }
})();

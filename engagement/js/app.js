(function () {
  "use strict";
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const E = window.EVENT, RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guest = window.InviteCodec.decode(new URLSearchParams(location.search).get("g"));
  const kind = guest ? guest.type : "none";
  let lang = guest ? guest.lang : "gu";
  const T = () => window.I18N[lang];
  const fill = s => s.replace("{name}", () => guest ? guest.name : "");
  const num = n => lang === "gu" ? String(n).replace(/\d/g, d => "૦૧૨૩૪૫૬૭૮૯"[d]) : String(n);

  /* ---------- text ---------- */
  function paintText() {
    const t = T();
    document.documentElement.lang = lang; document.title = t.title;
    $$("[data-t]").forEach(n => { n.textContent = t[n.dataset.t]; });
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#tieName").textContent = guest ? fill(kind === "family" ? t.introGuestFamily : t.introGuest) : t.introGeneral;
    $("#tieFor").hidden = !guest;
    $("#greet").textContent = fill(t.greet[kind]);
    $("#personal").textContent = t.personal[kind];
    $("#gcal").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: t.title.split(" · ").slice(0, 2).join(" · "), dates: "20270126T100000/20270126T130000", ctz: "Asia/Kolkata",
      details: `${t.t1} ${t.e1}\n${t.t2} ${t.e2}`, location: `${t.venue}, ${t.address}` });
    countdown();
  }
  function countdown() {
    const ms = new Date(E.startISO) - Date.now(), s = Math.floor(ms / 1000), on = ms > 0;
    $("#count").hidden = !on; $("#left").hidden = on;
    if (!on) { $("#left").textContent = ms > -14 * 36e5 ? T().today : T().past; return; }
    const p = n => num(String(n).padStart(2, "0"));
    $("#cD").textContent = p(Math.floor(s / 86400)); $("#cH").textContent = p(Math.floor(s / 3600) % 24);
    $("#cM").textContent = p(Math.floor(s / 60) % 60); $("#cS").textContent = p(s % 60);
  }
  setInterval(countdown, 1000);

  /* ---------- drawn ornaments ---------- */
  (function mandala() {
    const g = (n, d, extra = "") => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${i * 360 / n})" ${extra}/>`).join("");
    const dots = (n, r, s, o = 0) => Array.from({ length: n }, (_, i) => { const a = (i + o) / n * 2 * Math.PI; return `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${s}" fill="#d9a94f" stroke="none"/>`; }).join("");
    const c = r => `<circle r="${r}"/>`;
    $("#mandala").innerHTML = `<g fill="none" stroke="#d9a94f" stroke-width="1.3">${c(26)}${c(30)}${g(12, "M0-30C-9-42-7-54 0-62 7-54 9-42 0-30Z")}${dots(12, 66, 2, .5)}${c(72)}${c(76)}
      ${g(16, "M0-76C-17-92-13-112 0-126 13-112 17-92 0-76Z")}${g(16, "M0-84C-8-94-6-106 0-113 6-106 8-94 0-84Z", 'fill="#d9a94f" fill-opacity=".35"')}${dots(16, 122, 2.2, .5)}${c(131)}${dots(60, 136, 1.3)}${c(141)}
      ${g(20, "M-22-141C-24-160-10-172 0-190 10-172 24-160 22-141")}${g(20, "M0-148C-9-156-6-167 0-174 6-167 9-156 0-148Z", 'fill="#d9a94f" fill-opacity=".3"')}${dots(20, 195, 2.4, .25)}</g>`;
  })();
  // marigold garland: swags along the top, strings with bells at both ends
  const flower = (x, y, r, k) => {
    let p = ""; const n = 11;
    for (const [q, o] of [[1, 0], [.68, .5], [.36, .2]]) for (let i = 0; i < n; i++) { const a = (i + o) / n * 2 * Math.PI; p += `<circle cx="${(x + Math.cos(a) * r * .7 * q).toFixed(1)}" cy="${(y + Math.sin(a) * r * .7 * q).toFixed(1)}" r="${(r * .33).toFixed(1)}"/>`; }
    return `<g fill="url(#mg${k % 2 + 1})" stroke="${k % 2 ? "#c98508" : "#c4560a"}" stroke-width=".5"><circle cx="${x}" cy="${y}" r="${r * .8}"/>${p}</g>`;
  };
  function toran(box) {
    const w = box.clientWidth, r = w < 600 ? 8 : 10.5, n = Math.max(3, Math.round(w / 190)), sw = w / n; let s = "", k = 0;
    for (let i = 0; i < n; i++) { const m = Math.round(sw / (r * 1.75)); for (let j = 0; j <= m; j++) { const t = j / m; s += flower(+((i + t) * sw).toFixed(1), +(r * .6 + Math.sin(t * Math.PI) * r * 2.9).toFixed(1), r, k++); } }
    const str = (x, c, d) => { let q = `<path d="M${x} 0V${c * r * 1.7 + 6}" stroke="#c8923a"/>`; for (let i = 0; i < c; i++) q += flower(x, +(r + i * r * 1.7).toFixed(1), r, i >> 1); return `<g class="sway" style="animation-delay:-${d}s;transform-origin:${x}px 0">${q}<use href="#bell" x="${x - r * 1.35}" y="${c * r * 1.7 + 2}" width="${r * 2.7}" height="${r * 3}"/></g>`; };
    const L = w < 600 ? [[14, 9], [36, 5]] : [[26, 13], [62, 9], [98, 5]];
    L.forEach(([x, c], i) => { s += str(x, c, i * .7) + str(w - x, c, i * .9 + .4); });
    box.innerHTML = `<svg width="${w}" height="330">${s}</svg>`;
  }
  const torans = () => $$(".toran").forEach(toran);

  $("#untie").addEventListener("click", () => {
    const g = $("#gate"); if (g.classList.contains("go")) return;
    g.classList.add("go"); document.body.classList.remove("shut"); scrollTo(0, 0);
    if (!RM) {
      let h = ""; for (let i = 0; i < 34; i++) h += `<i style="left:${Math.random() * 100}%;animation-delay:${(.5 + Math.random() * 3).toFixed(2)}s;animation-duration:${(4 + Math.random() * 3).toFixed(2)}s;--x:${Math.round(Math.random() * 160 - 80)}px;--c:${["#f38a14", "#fbbd24", "#f0a3b4", "#d9486a"][i % 4]}"></i>`;
      $("#petals").innerHTML = h; setTimeout(() => { $("#petals").textContent = ""; }, 11000);
    }
    setTimeout(() => g.remove(), RM ? 30 : 2300);
  });

  /* ---------- venue, reply ---------- */
  const q = encodeURIComponent(E.mapQuery);
  $("#dir").href = E.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + q;
  $("#map").src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  $("#call").href = "tel:+91" + E.phone;
  $("#copy").addEventListener("click", async () => {
    const t = T(), s = `${t.venue}, ${t.address}`;
    try { await navigator.clipboard.writeText(s); }
    catch (e) { const a = document.createElement("textarea"); a.value = s; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
    $("#copy").textContent = t.copied; $("#copyMsg").textContent = t.copied;
    setTimeout(() => { $("#copy").textContent = T().copy; $("#copyMsg").textContent = ""; }, 2500);
  });
  if (guest) { $("#rName").value = guest.name; if (kind !== "individual") { $("#rCount").value = 2; } if (kind === "family") $("#rsvp").a.value = "fam"; }
  $("#rsvp").addEventListener("change", () => { $("#cntF").hidden = $("#rsvp").a.value === "no"; });
  $("#rsvp").addEventListener("submit", e => {
    e.preventDefault();
    const t = T(), a = e.target.a.value, n = $("#rName").value.trim();
    $("#err").textContent = n ? "" : t.errName; if (!n) return $("#rName").focus();
    const c = Math.min(30, Math.max(1, parseInt($("#rCount").value, 10) || 1));
    const msg = [`*${t.msgHead}*`, `${t.msgName}: ${n}`, `${t.msgAns}: ${t[a]}`]; if (a !== "no") msg.push(`${t.msgCount}: ${c}`);
    const url = `https://wa.me/91${E.phone}?text=${encodeURIComponent(msg.join("\n"))}`;
    if (!window.open(url, "_blank")) location.href = url;
  });

  $$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; paintText(); }));
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; torans(); } });
  paintText(); torans();
})();

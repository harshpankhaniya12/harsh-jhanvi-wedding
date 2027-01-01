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
    const t = T(), ms = new Date(E.startISO) - Date.now(), m = Math.floor(ms / 6e4);
    $("#left").textContent = ms > 0
      ? t.left.replace("{d}", num(Math.floor(m / 1440))).replace("{h}", num(Math.floor(m / 60) % 24)).replace("{m}", num(m % 60))
      : ms > -14 * 36e5 ? t.today : t.past;
  }
  setInterval(countdown, 20000);

  /* ---------- bandhani: everything is drawn as tied-and-dyed dots ---------- */
  const COT = "#fff3dc", YEL = "#f6b52c", GRN = "#4fb58f";
  // repeatable "random", so the cloth looks the same on every redraw
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // sample the glyphs of a DOM element at a hexagonal dot spacing
  function textDots(node, box, color, out, per = 26) {
    const r = node.getBoundingClientRect(), cs = getComputedStyle(node), fs = parseFloat(cs.fontSize), K = 2;
    const c = document.createElement("canvas"); c.width = Math.ceil(r.width * K) + 8; c.height = Math.ceil(r.height * K);
    const x = c.getContext("2d", { willReadFrequently: true });
    x.scale(K, K); x.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; x.textBaseline = "alphabetic"; x.textAlign = "center";
    const m = x.measureText(node.textContent);
    const base = (r.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
    x.fillText(node.textContent, r.width / 2, base);
    const px = x.getImageData(0, 0, c.width, c.height).data;
    const s = Math.max(3.1, fs / per), h = s * .866; let row = 0;
    for (let y = h / 2; y < r.height; y += h, row++) for (let X = (row % 2) * s / 2; X < r.width; X += s) {
      const a = px[((Math.floor(y * K) * c.width) + Math.floor(X * K)) * 4 + 3];
      if (a > 120) out.push({ x: r.left - box.left + X, y: r.top - box.top + y, r: s * .43, c: color });
    }
  }
  function ringDots(node, box, out) {
    const r = node.getBoundingClientRect(), L = r.left - box.left, Tp = r.top - box.top, w = r.width, h = r.height;
    const R = w * .29, cy = Tp + h - R * 1.13, A = { x: L + w * .335, y: cy }, B = { x: L + w * .665, y: cy }, s = Math.max(4, w / 46), th = s * 2.6;
    const ring = (o, other, sign, col) => {
      for (let k = -1; k <= 1; k++) {
        const rad = R + k * s, n = Math.round(2 * Math.PI * rad / s);
        for (let i = 0; i < n; i++) {
          const a = (i + (k ? .5 : 0)) / n * 2 * Math.PI, X = o.x + Math.cos(a) * rad, Y = o.y + Math.sin(a) * rad;
          // the rings are linked: each passes under the other at one crossing
          if (Math.abs(Math.hypot(X - other.x, Y - other.y) - R) < th && Math.sign(Y - cy) === sign) continue;
          out.push({ x: X, y: Y, r: s * .42, c: col });
        }
      }
    };
    ring(A, B, -1, YEL); ring(B, A, 1, COT);
    // the stone
    const gy = A.y - R - s * 1.4, W = R * .42;
    for (let j = 0; j < 7; j++) {
      const half = [.62, .84, 1, .78, .54, .3, .06][j] * W, Y = gy - (6.2 - j) * s * .95, n = Math.max(1, Math.round(half * 2 / s));
      for (let i = 0; i <= n; i++) { if (j === 6 && i) break; out.push({ x: A.x - half + (j === 6 ? half : i * half * 2 / n), y: Y, r: s * .42, c: j === 2 ? YEL : COT }); }
    }
  }
  // the all-over pattern, kept away from the words
  function fieldDots(W, H, keep, out) {
    const rnd = rng(77), cell = Math.max(50, Math.min(74, W / 7.4)), u = cell / 11.5;
    const free = (x, y, p) => keep.every(k => x < k.l - p || x > k.r + p || y < k.t - p || y > k.b + p);
    const put = (x, y, r, c) => out.push({ x, y, r, c, f: 1 });
    const cols = Math.round(W / cell), cw = W / cols, rows = Math.round(H / (cw * .5)), rh = H / rows;
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      const x = (i + (j % 2) / 2) * cw, y = j * rh; if (x > W + 5 || !free(x, y, u * 3.4)) continue;
      if (j % 2) { [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => put(x + a * u * .8, y + b * u * .8, u * .42, YEL)); continue; }
      put(x, y, u * .62, (i + j / 2) % 3 ? YEL : GRN);
      for (let a = 0; a < 4; a++) for (let q = 0; q < 2; q++) {       // small diamond
        const p = [[0, -1], [1, 0], [0, 1], [-1, 0]][a], n = [[1, 0], [0, 1], [-1, 0], [0, -1]][a], f = q / 2;
        put(x + (p[0] * (1 - f) + n[0] * f) * u * 2.1, y + (p[1] * (1 - f) + n[1] * f) * u * 2.1, u * .4, COT);
      }
    }
    out.forEach(d => { if (d.f) { d.x += (rnd() - .5) * 1.1; d.y += (rnd() - .5) * 1.1; } });
  }

  function Cloth(canvas, build) {
    const x = canvas.getContext("2d"); let dots = [], W = 0, H = 0, raf = 0, open = false;
    function layout() {
      const b = canvas.getBoundingClientRect(), dpr = Math.min(2.5, devicePixelRatio || 1);
      W = b.width; H = b.height; canvas.width = W * dpr; canvas.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = []; build(dots, b);
      const rnd = rng(9), cx = W / 2, cy = Math.min(H, innerHeight) / 2, far = Math.hypot(cx, cy);
      dots.forEach(d => { d.d = Math.hypot(d.x - cx, d.y - cy) / far * 1100 + rnd() * 380; });
      cancelAnimationFrame(raf); draw(open ? 1e9 : -1);
    }
    function draw(t) {
      x.clearRect(0, 0, W, H);
      for (const d of dots) {
        const p = Math.min(1, Math.max(0, (t - d.d) / 420));
        if (p === 0) {                                // still tied: a dark nub in the cloth
          x.fillStyle = "rgba(60,0,20,.45)"; x.beginPath(); x.arc(d.x, d.y, d.r * .7, 0, 7); x.fill(); continue;
        }
        const s = p < 1 ? 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2) : 1;
        x.globalAlpha = d.f ? .8 : 1; x.fillStyle = d.c; x.beginPath(); x.arc(d.x, d.y, Math.max(0, d.r * s), 0, 7); x.fill();
        if (d.r > 2.3) { x.fillStyle = "rgba(110,6,34,.55)"; x.beginPath(); x.arc(d.x, d.y, d.r * .26 * s, 0, 7); x.fill(); }
        x.globalAlpha = 1;
      }
    }
    function reveal() {
      if (open) return; open = true; if (RM) return draw(1e9);
      const t0 = performance.now(), step = n => { const t = n - t0; draw(t); if (t < 2100) raf = requestAnimationFrame(step); else draw(1e9); };
      raf = requestAnimationFrame(step);
    }
    return { layout, reveal };
  }
  const hero = Cloth($("#cloth"), (out, b) => {
    const keep = [".lang", ".hero__inv", "#rings", "#nmB", ".hero__with", "#nmG", ".hero__occ", ".hero__date"].map(s => {
      const r = $(s).getBoundingClientRect(); return { l: r.left - b.left, r: r.right - b.left, t: r.top - b.top, b: r.bottom - b.top };
    });
    fieldDots(b.width, b.height, keep, out);
    ringDots($("#rings"), b, out); textDots($("#nmB"), b, COT, out); textDots($("#nmG"), b, COT, out);
  });
  const day = Cloth($("#dayCanvas"), (out, b) => textDots($("#dayNum"), b, COT, out, 36));
  const layout = () => { hero.layout(); day.layout(); };

  /* ---------- the knot ---------- */
  (function knot() {
    const rnd = rng(31); let tuft = "", thr = "";
    for (let i = 0; i < 19; i++) {                    // gathered cloth above the thread
      const a = i / 19 * 360 + rnd() * 8, l = 74 + rnd() * 22;
      tuft += `<path transform="rotate(${a} 150 150)" d="M150 150C${128 - rnd() * 8} ${150 - l * .5} ${134} ${150 - l} 150 ${150 - l}S${172 + rnd() * 8} ${150 - l * .5} 150 150Z" fill="${["#b5173b", "#8c0c2a", "#c8284a"][i % 3]}" stroke="#4d0418" stroke-width="1.5"/>
        <circle transform="rotate(${a} 150 150)" cx="150" cy="${150 - l * .74}" r="3.6" fill="${i % 2 ? "#fff3dc" : "#f6b52c"}"/>`;
    }
    for (let i = 0; i < 6; i++) thr += `<ellipse class="thr" pathLength="1" cx="${150 + (rnd() - .5) * 4}" cy="${150 + (rnd() - .5) * 4}" rx="${25 + i * 4.3}" ry="${23 + i * 4.1}" transform="rotate(${rnd() * 180} 150 150)" stroke-width="3.6" style="stroke:${i % 2 ? "#f6b52c" : "#dd9413"};transition-delay:${(5 - i) * .05}s"/>`;
    const end = (c, d, x, y) => `<g class="end ${c}"><path d="${d}" fill="none" stroke="#f6b52c" stroke-width="4" stroke-linecap="round"/><g transform="translate(${x} ${y})"><circle r="7" fill="#fff3dc"/><path d="M0 7-7 30M0 7-2.5 33M0 7 2.5 33M0 7 7 30" stroke="#f6b52c" stroke-width="3" stroke-linecap="round"/></g></g>`;
    $("#knot").innerHTML = `<g class="tuft">${tuft}<circle cx="150" cy="150" r="22" fill="#6d0722"/></g>${thr}` +
      end("end--l", "M134 186C96 214 70 196 62 236", 62, 242) + end("end--r", "M166 186C196 222 226 200 238 246", 238, 252);
  })();

  $("#untie").addEventListener("click", () => {
    const tie = $("#tie"); if (tie.classList.contains("go")) return;
    tie.classList.add("go"); document.body.classList.add("opening");
    setTimeout(hero.reveal, RM ? 0 : 950);
    setTimeout(() => { tie.classList.add("gone"); document.body.classList.remove("tied"); }, RM ? 50 : 2300);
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

  $$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; paintText(); layout(); }));
  let lastW = innerWidth, rt;
  addEventListener("resize", () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rt); rt = setTimeout(layout, 120); });
  paintText(); layout();
  // the dots are sampled from the real letters, so redraw once the fonts are in
  Promise.all([document.fonts.load('700 60px "Anek Gujarati"', "નિહારિકા"), document.fonts.load('400 60px "Shrikhand Latin"', "Niharika")]).then(() => document.fonts.ready).then(layout);
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { day.reveal(); o.disconnect(); } }, { threshold: .5 }).observe($("#dayCanvas"));
})();

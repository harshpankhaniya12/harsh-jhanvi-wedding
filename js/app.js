/* =====================================================================
   Harsh ❤ Jhanvi: cinematic invitation engine (no framework, no build)
   ===================================================================== */
(function () {
  "use strict";
  const W = window.WEDDING, T = window.I18N, M = window.MEDIA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const API_BASE = "";   // database phase: RSVPs are also POSTed here when set
  const EVENT_ORDER = W.days.flatMap(d => d.events.map(e => e.id));

  /* ---------- guest + language ---------- */
  const params = new URLSearchParams(location.search);
  const guest = window.InviteCodec.decode(params.get("g"));
  const LS = "hj27-lang";
  let lang = (() => { try { const s = localStorage.getItem(LS); if (s === "gu" || s === "en") return s; } catch (e) {} return guest ? guest.lang : "gu"; })();
  const t = p => p.split(".").reduce((o, k) => (o == null ? o : o[k]), T[lang]);
  const GU = "૦૧૨૩૪૫૬૭૮૯";
  const num = n => lang === "gu" ? String(n).replace(/\d/g, d => GU[d]) : String(n);
  const fill = s => s.replace("{name}", guest ? guest.name : "");
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
  // The "સૂચિત પોશાક" (suggested outfit) block under each function is hidden. Set to true to show it again.
  const SHOW_DRESS = false;

  /* ---------- images ---------- */
  const isUnsplash = u => /images\.unsplash\.com/.test(u || "");
  const src = (u, w) => isUnsplash(u) ? `${u}&w=${w}` : u;
  function img(u, { w = 1200, sizes = "100vw", alt = "", lazy = true, cls = "" } = {}) {
    const i = el("img", cls); i.alt = alt; i.decoding = "async"; if (lazy) i.loading = "lazy";
    if (!u) return i;
    if (isUnsplash(u)) { i.srcset = [480, 800, 1200, 1800, 2400].filter(x => x <= w * 2).map(x => `${src(u, x)} ${x}w`).join(", "); i.sizes = sizes; }
    i.src = src(u, w);
    i.addEventListener("error", () => i.classList.add("is-broken"));
    return i;
  }
  const bgUrl = (u, w) => u ? `url("${src(u, w)}")` : "none";

  /* ---------- static text ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(n => { const v = t(n.dataset.i18n); if (typeof v === "string") n.textContent = v; });
    $$("[data-i18n-aria]").forEach(n => n.setAttribute("aria-label", t(n.dataset.i18nAria)));
    $$(".lang-pill button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.title = lang === "gu" ? "હર્ષ ❤ જાન્હવી · શુભ વિવાહ · ૪ માર્ચ ૨૦૨૭" : "Harsh ❤ Jhanvi · Shubh Vivah · 4 March 2027";
    $("#heroDate").textContent = num("04 · 03 · 2027");
    $("#hostSign").textContent = W.family.nimantrak[lang][0];
    $("#heroInv").textContent = ""; t("invocations").forEach(s => $("#heroInv").append(el("span", null, s)));
  }

  /* =====================================================================
     OPENING
     ===================================================================== */
  const intro = $("#intro");
  function setIntroNames() {
    $("#introG").textContent = t("groom"); $("#introW").textContent = t("openWeds"); $("#introB").textContent = t("bride");
    const g = $("#introGuest");
    if (guest) { g.hidden = false; g.textContent = ""; g.append(el("strong", null, fill(t("greet." + guest.type))), document.createTextNode(t("personal." + guest.type))); }
    else g.hidden = true;
  }
  function playIntro() {
    intro.classList.remove("s1", "s2", "s3"); void intro.offsetWidth;
    const step = (c, ms) => setTimeout(() => intro.classList.add(c), RM ? 0 : ms);
    step("s1", 250); step("s2", 900); step("s3", 3600);
  }
  // golden dust
  (function dust() {
    const c = $("#dust"); if (!c || RM) return; const x = c.getContext("2d");
    let w, h, dpr = Math.min(2, window.devicePixelRatio || 1), parts = [], raf;
    const size = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    const N = Math.min(110, Math.round(w * h / 9000));
    for (let i = 0; i < N; i++) parts.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .3, vx: (Math.random() - .5) * .15, vy: -Math.random() * .35 - .05, a: Math.random() * Math.PI * 2 });
    const loop = () => {
      x.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.a += .02; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        const o = .35 + Math.sin(p.a) * .3;
        x.beginPath(); x.arc(p.x, p.y, p.r * 1.3, 0, 7); x.fillStyle = p.r > 1.2 ? `rgba(201,163,92,${o})` : `rgba(160,70,60,${o})`; x.shadowColor = "rgba(232,150,170,.7)"; x.shadowBlur = 6; x.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    dust.stop = () => cancelAnimationFrame(raf);
    window.__stopDust = () => cancelAnimationFrame(raf);
  })();

  const site = $("#top");
  function openInvitation() {
    if (intro.classList.contains("is-opening")) return;
    intro.classList.add("is-opening");
    playMusic();
    setTimeout(() => {
      document.body.classList.remove("is-locked");
      site.classList.add("is-revealing");
      intro.classList.add("is-gone");
      setTimeout(() => site.classList.add("is-live"), 250);
      startHero();
      setTimeout(() => { site.classList.remove("is-revealing"); site.style.clipPath = "none"; window.__stopDust && window.__stopDust(); onScroll(); }, RM ? 20 : 1900);
    }, RM ? 0 : 550);
  }

  /* =====================================================================
     HERO
     ===================================================================== */
  let heroTimer = null, heroIdx = 0;
  function buildHero() {
    const box = $("#heroSlides"), bars = $("#heroBars");
    if (M.heroVideo && !RM) {
      const v = document.createElement("video"); Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true }); v.setAttribute("muted", ""); v.src = M.heroVideo; box.append(v); return;
    }
    (M.hero || []).forEach((u, i) => { box.append(img(u, { w: 1000, sizes: "(max-width:900px) 80vw, 40vw", lazy: i > 0, alt: "" })); const b = el("i"); b.append(el("b")); bars.append(b); });
    if ((M.hero || []).length < 2) bars.hidden = true;
    // top painting (paper theme): MEDIA.art, or a couple photo softened to look painted
    const art = $("#heroArt");
    if (art) { const src = M.art || (M.hero || [])[0] || (M.photos || [])[0]; if (src) art.src = src; art.classList.toggle("is-photo", !M.art); }
    if (M.art) initHandsMeet();
    // a few drifting petals over the paper background
    const pe = $("#heroPetals");
    if (pe && !RM) for (let i = 0; i < 16; i++) {
      const s = useSvg("petal", "0 0 40 40"); s.setAttribute("class", "h-petal");
      s.style.cssText = `left:${rnd(0, 100)}%;animation-duration:${rnd(11, 19)}s;animation-delay:-${rnd(0, 19)}s;--dx:${rnd(-140, 140)}px;width:${rnd(12, 22)}px;height:${rnd(12, 22)}px;fill:${["#d99aa0", "#e8c1a0", "#c97a62", "#d8b36a"][i % 4]}`;
      pe.append(s);
    }
  }
  // Shiv-Parvati painting: rises out of the paper, then a golden glow and sparks where the hands hold
  function initHandsMeet() {
    const pa = $("#paperArt"), sp = $("#artSparks");
    if (!pa || !sp) return;
    pa.classList.add("has-art");
    for (let i = 0; i < 14; i++) {
      const s = el("i"), a = (i / 14) * Math.PI * 2 + rnd(-.2, .2), d = rnd(60, 150);
      s.style.cssText = `--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d * .7).toFixed(0)}px;--s:${rnd(3, 7).toFixed(1)}px;animation-delay:${rnd(0, .25).toFixed(2)}s`;
      sp.append(s);
    }
    if (RM) return;
    pa.removeAttribute("aria-hidden"); pa.setAttribute("role", "img"); pa.setAttribute("aria-label", "Shiv-Parvati");
    pa.addEventListener("click", () => {     // tap the painting to see it appear again
      $$(".paper-art__img, .paper-art__glow, .paper-art__sparks i").forEach(n => { n.style.animation = "none"; void n.offsetWidth; n.style.animation = ""; });
    });
  }
  // pillar + latkans copied from the first card, so every card looks like it
  function cardDeco() {
    const f = document.createDocumentFragment();
    [".hero__content > .pillar", ".hero__content > .latkans"].forEach(s => { const n = $(s); if (n) f.append(n.cloneNode(true)); });
    return f;
  }
  function showSlide(i) {
    const imgs = $$("#heroSlides img"), bars = $$("#heroBars i"); if (!imgs.length) return;
    heroIdx = (i + imgs.length) % imgs.length;
    imgs.forEach((im, k) => { im.classList.toggle("is-on", k === heroIdx); if (k === heroIdx) { im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; } });
    bars.forEach((b, k) => { b.classList.toggle("is-on", k === heroIdx); b.classList.toggle("is-done", k < heroIdx); if (k === heroIdx) { const f = b.firstChild; f.style.animation = "none"; void f.offsetWidth; f.style.animation = ""; } });
  }
  function startHero() {
    showSlide(0);
    if (heroTimer || RM || $$("#heroSlides img").length < 2) return;
    heroTimer = setInterval(() => { if (!document.hidden) showSlide(heroIdx + 1); }, 7000);
  }
  function renderHeroNames() {
    [["#hnG", "groom"], ["#hnB", "bride"]].forEach(([sel, key], side) => {
      const box = $(sel); box.textContent = ""; const word = t(key);
      // Gujarati letters join into conjuncts, so the whole word animates as one; English animates letter by letter
      const parts = lang === "gu" ? [word] : Array.from(word);
      parts.forEach((ch, i) => { const s = el("span", "ch", ch); s.style.animationDelay = `${(side ? .6 : .25) + i * .08}s, 0s`; box.append(s); });
    });
  }

  /* ---------- countdown ---------- */
  const target = new Date(W.weddingISO).getTime();
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    let d = Math.max(0, target - Date.now());
    if (d <= 0) { $("#countdown").hidden = true; $("#cdDone").hidden = false; return; }
    const D = Math.floor(d / 864e5); d -= D * 864e5; const H = Math.floor(d / 36e5); d -= H * 36e5; const Mi = Math.floor(d / 6e4); const S = Math.floor((d - Mi * 6e4) / 1000);
    [["#cdD", D], ["#cdH", pad(H)], ["#cdM", pad(Mi)], ["#cdS", pad(S)]].forEach(([id, v]) => {
      const n = $(id), txt = num(v); if (n.textContent !== txt) { n.textContent = txt; if (!RM && id !== "#cdD") { n.classList.remove("tick"); void n.offsetWidth; n.classList.add("tick"); } }
    });
  }

  /* =====================================================================
     INVITATION LETTER
     ===================================================================== */
  function splitWords(node) {
    const txt = node.textContent; node.textContent = "";
    txt.split(/(\s+)/).forEach((w, i) => {
      if (/^\s+$/.test(w)) { node.append(document.createTextNode(w)); return; }
      const o = el("span", "split-word"), s = el("span", null, w); s.style.transitionDelay = `${i * .04}s`; o.append(s); node.append(o);
    });
  }
  function renderLetter() {
    const badge = $("#inviteBadge"), pl = $("#personalLine"), cl = $("#closingLine"), g = $("#greeting");
    g.textContent = guest ? fill(t("greet." + guest.type)) : t("genericGreeting");
    // guest's name on the top card, like the printed card's "સ્નેહી શ્રી, ____"
    const hg = $("#heroGuest"); if (hg) { hg.textContent = guest ? fill(t("greet." + guest.type)) : t("genericGreeting"); hg.classList.toggle("is-named", !!guest); }
    splitWords(g); g.classList.remove("is-in"); revealIO && revealIO.observe(g);
    badge.hidden = !guest; pl.hidden = !guest; cl.hidden = !guest;
    if (guest) { badge.textContent = t("inviteBadge." + guest.type); pl.textContent = t("personal." + guest.type); cl.textContent = t("personal.closing"); const rn = $("#rsvpName"); if (!rn.dataset.touched) rn.value = guest.name; }
  }

  /* =====================================================================
     STORY REEL
     ===================================================================== */
  function renderReel() {
    const tr = $("#reelTrack"); tr.textContent = "";
    (M.story || []).forEach((u, i) => {
      const f = el("figure", "frame"); const box = el("div", "frame__img"); box.append(img(u, { w: 800, sizes: "(max-width:700px) 70vw, 30vw", alt: "" }));
      const cap = el("figcaption"); cap.append(el("b", null, String(i + 1).padStart(2, "0")), document.createTextNode((t("storyCaps") || [])[i] || ""));
      f.append(box, cap); f.addEventListener("click", () => { if (!reelDragged) openLbSrc(u); }); tr.append(f);
    });
    initReel(); sizeReel();
  }
  // The reel is a normal horizontal slider: page scroll moves the page,
  // photos move only by swipe (touch), mouse drag, trackpad sideways scroll or the arrows.
  let reelReady = false, reelDragged = false;
  function initReel() {
    if (reelReady) return; reelReady = true;
    const tr = $("#reelTrack");
    const step = () => { const f = tr.querySelector(".frame"); return f ? f.getBoundingClientRect().width + parseFloat(getComputedStyle(tr).columnGap || 0) : tr.clientWidth * .8; };
    $("#reelPrev").addEventListener("click", () => tr.scrollBy({ left: -step(), behavior: "smooth" }));
    $("#reelNext").addEventListener("click", () => tr.scrollBy({ left: step(), behavior: "smooth" }));
    tr.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); tr.scrollBy({ left: step(), behavior: "smooth" }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); tr.scrollBy({ left: -step(), behavior: "smooth" }); }
    });
    tr.addEventListener("scroll", sizeReel, { passive: true });
    // an up/down wheel always scrolls the PAGE, never the photos
    tr.addEventListener("wheel", e => {
      if (e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // sideways trackpad swipe → photos
      e.preventDefault();
      const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      scrollBy({ top: e.deltaY * k, behavior: "instant" });
    }, { passive: false });
    // mouse drag (touch uses the browser's own swipe)
    let down = false, sx = 0, sl = 0;
    tr.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; reelDragged = false; sx = e.clientX; sl = tr.scrollLeft;
    });
    addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (!reelDragged && Math.abs(dx) > 6) { reelDragged = true; tr.classList.add("is-dragging"); }
      if (reelDragged) { e.preventDefault(); tr.scrollLeft = sl - dx; }
    });
    addEventListener("pointerup", () => {
      if (!down) return; down = false; tr.classList.remove("is-dragging");
      setTimeout(() => { reelDragged = false; }, 0);
    });
    tr.addEventListener("dragstart", e => e.preventDefault());
  }
  function sizeReel() {
    const tr = $("#reelTrack"), max = tr.scrollWidth - tr.clientWidth;
    const prog = max > 1 ? tr.scrollLeft / max : 1;
    $("#reelProg").style.transform = `scaleX(${Math.max(.04, prog)})`;
    if (!RM) $(".reel__ghost").style.transform = `translate3d(${-prog * 30}%, -50%, 0)`;
    $("#reelPrev").disabled = tr.scrollLeft < 4;
    $("#reelNext").disabled = tr.scrollLeft > max - 4;
    $(".reel__ctrl").hidden = max <= 1;
  }

  /* =====================================================================
     CHAPTERS
     ===================================================================== */
  const IC = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    nav: '<path d="M3 11l18-8-8 18-2-8-8-2Z"/>'
  };
  // simple line figures for the dress-code cards (men / women / kids)
  const LOOK_IC = {
    men: '<svg viewBox="0 0 48 64"><circle cx="24" cy="10" r="6"/><path d="M14 20h20l3 24h-6l-2 16h-10l-2-16h-6z"/><path d="M24 20v24M18 26h12"/><path d="M17 16c3-3 11-3 14 0"/></svg>',
    women: '<svg viewBox="0 0 48 64"><circle cx="24" cy="10" r="6"/><path d="M18 18c-4 6-4 10-2 14L6 60h36L32 32c2-4 2-8-2-14z"/><path d="M30 18c6 4 10 14 8 28M12 44c8-3 16-3 24 0"/></svg>',
    kids: '<svg viewBox="0 0 48 64"><circle cx="24" cy="20" r="6"/><path d="M16 30h16l2 16h-5l-1 12h-8l-1-12h-5z"/><path d="M24 30v14"/><path d="M38 8l1.5 3 3.5.5-2.5 2.5.6 3.5-3.1-1.6-3.1 1.6.6-3.5L33 11.5l3.5-.5z"/></svg>'
  };
  const svgI = p => { const d = el("span"); d.innerHTML = `<svg viewBox="0 0 24 24">${p}</svg>`; return d.firstChild; };
  const useSvg = (id, vb = "0 0 64 64") => { const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), u = document.createElementNS(ns, "use"); s.setAttribute("viewBox", vb); u.setAttribute("href", "#" + id); s.append(u); return s; };
  const rnd = (a, b) => a + Math.random() * (b - a);

  function decor(theme) {
    const d = el("div", "chapter__decor"); d.setAttribute("aria-hidden", "true");
    const add = (cls, css, child) => { const n = child || el("i", cls); if (child) n.setAttribute("class", cls); n.style.cssText = css; d.append(n); return n; };
    if (theme === "sanji") {
      for (let i = 0; i < 9; i++) { const s = add("d-string", `left:${4 + i * 11.5}%;animation-duration:${rnd(4, 6.5)}s;animation-delay:-${rnd(0, 4)}s`); const n = Math.round(rnd(6, 16)); for (let k = 0; k < n; k++) s.append(el("i")); }
      for (let i = 0; i < 8; i++) add("d-note", `left:${rnd(5, 95)}%;animation-delay:-${rnd(0, 12)}s;animation-duration:${rnd(10, 16)}s`, useSvg("note", "0 0 24 24"));
    }
    if (theme === "dandiya") {
      add("d-mirror", "width:70vmin;height:70vmin;right:-18vmin;top:-12vmin", useSvg("mirror", "0 0 200 200"));
      add("d-mirror d-mirror--b", "width:46vmin;height:46vmin;left:-14vmin;bottom:-10vmin", useSvg("mirror", "0 0 200 200"));
      for (let i = 0; i < 26; i++) add("d-glint", `left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;animation-delay:-${rnd(0, 3)}s;animation-duration:${rnd(2.2, 4.5)}s`);
    }
    if (theme === "mandap") {
      add("d-rays", "");
      const tor = add("d-toran", ""); for (let i = 0; i < 18; i++) { const l = useSvg("leaf", "0 0 30 60"); l.style.animationDelay = `-${rnd(0, 3)}s`; tor.append(l); }
    }
    if (theme === "mameru") {
      add("d-bandhani", "");
      for (let i = 0; i < 14; i++) add("d-petal", `left:${rnd(0, 100)}%;animation-duration:${rnd(9, 16)}s;animation-delay:-${rnd(0, 16)}s;--dx:${rnd(-120, 120)}px;fill:${["#e75480", "#f49ac1", "#ffb38a", "#c9a35c"][i % 4]}`, useSvg("petal", "0 0 40 40"));
    }
    if (theme === "bhojan") {
      add("d-leaf", "");
      for (let i = 0; i < 6; i++) add("d-steam", `left:${10 + i * 15}%;animation-delay:-${rnd(0, 7)}s;animation-duration:${rnd(6, 9)}s`);
    }
    if (theme === "jaan") {
      for (let i = 0; i < 90; i++) add("d-star", `left:${rnd(0, 100)}%;top:${rnd(0, 75)}%;animation-delay:-${rnd(0, 3)}s;opacity:${rnd(.3, 1)}`);
      const cols = ["#f6d98b", "#ff9bb3", "#9be7ff", "#ffd27a"];
      for (let i = 0; i < 5; i++) {
        const c = cols[i % 4], r = rnd(60, 120), sh = [];
        for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; sh.push(`${(Math.cos(a) * r).toFixed(0)}px ${(Math.sin(a) * r).toFixed(0)}px 0 1px ${c}`); }
        add("d-fw", `left:${rnd(8, 92)}%;top:${rnd(6, 45)}%;box-shadow:${sh.join(",")};animation-delay:-${rnd(0, 4.5)}s;animation-duration:${rnd(3.5, 5.5)}s`);
      }
    }
    if (theme === "hastmelap") {
      add("d-agni", "");
      add("d-mandala", "", useSvg("mandala", "0 0 200 200"));
      for (let i = 0; i < 24; i++) add("d-ember", `left:${rnd(15, 85)}%;animation-delay:-${rnd(0, 9)}s;animation-duration:${rnd(6, 11)}s`);
    }
    return d;
  }

  const istStamp = (date, time) => { const d = new Date(`${date}T${time}:00+05:30`); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`; };
  const venueText = v => `${W.venues[v][lang].name}, ${W.venues[v][lang].address}`;
  const mapLink = v => W.venues[v].mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(W.venues[v].mapQuery);
  const mapEmbed = v => "https://maps.google.com/maps?q=" + encodeURIComponent(W.venues[v].mapQuery) + "&z=15&output=embed";
  const evTitle = ev => `${ev[lang].name}${lang === "en" && ev.en.sub ? " (" + ev.en.sub + ")" : ""} · Harsh ❤ Jhanvi`;
  function gcal(day, ev) {
    const s = istStamp(day.date, ev.time);   // the card gives start times only, so no end time is invented
    return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: evTitle(ev), dates: `${s}/${s}`, ctz: W.timezone, details: `${ev[lang].desc}\n${location.origin}${location.pathname}`, location: venueText(ev.venue) });
  }

  function renderChapters() {
    const box = $("#chapters"); box.textContent = "";
    let n = 0;
    W.days.forEach((day, di) => {
      // day cover
      const dc = el("div", "daycover"); dc.id = "day-" + (di + 1);
      const dm = el("div", "daycover__mandala parallax"); dm.dataset.speed = "-0.1"; dm.setAttribute("aria-hidden", "true"); dm.append(useSvg("mandala", "0 0 200 200")); dc.append(dm);
      const di_ = el("div", "daycover__inner");
      di_.append(el("span", "daycover__num", num(di + 1)), el("span", "daycover__label", `${t("dayWord")} ${num(di + 1)} · ${day[lang].weekday}`), el("span", "daycover__date", `${day[lang].day} ${day[lang].month} ${day[lang].year}`));
      di_.dataset.reveal = "up"; dc.append(di_); box.append(dc);

      day.events.forEach(ev => {
        const E = M.events && M.events[ev.id] || {}, dr = W.dress && W.dress[ev.id], mood = W.moods && W.moods[ev.id];
        const ch = el("section", "chapter" + (ev.feature ? " chapter--feature" : "") + (n % 2 ? " chapter--flip" : ""));
        ch.id = "ev-" + ev.id; ch.dataset.theme = ev.id; ch.dataset.idx = n;
        ch.append(decor(ev.id));
        const grid = el("div", "chapter__grid");

        const media = el("div", "chapter__media");
        // a pre-wedding photo beside each function card (MEDIA.eventPhotos, else the 5 photos in turn);
        // with no photos at all, an illustrated emblem in the function's own colours
        const pics = M.photos || [], ph = (M.eventPhotos && M.eventPhotos[ev.id]) || pics[n % (pics.length || 1)];
        if (ph) {
          const fr = el("div", "arch-frame"); fr.dataset.reveal = "mask";
          const pi = img(ph, { w: 900, sizes: "(max-width:900px) 78vw, 420px", alt: "Harsh & Jhanvi" });
          fr.append(pi); fr.addEventListener("click", () => openLbSrc(ph)); media.append(fr);
        } else {
          const em = el("div", "emblem"); em.dataset.reveal = "zoom";
          const core = el("div", "emblem__core");
          core.append(useSvg("ic-" + ev.icon), el("span", "emblem__time", ev[lang].time));
          em.append(el("div", "emblem__ring"), el("div", "emblem__dash"), core);
          media.append(el("span", "chapter__numeral", ROMAN[n]), em);
        }

        // the function's details sit on a paper card like the first one (pillar + latkans)
        const text = el("div", "chapter__text pcard");
        text.append(cardDeco(), useSvg("ic-" + ev.icon, "0 0 64 64"));
        text.lastChild.classList.add("pcard__icon");
        const lab = el("p", "chapter__label", `${t("chapter")} ${num(n + 1)} · ${day[lang].weekday}`); lab.dataset.reveal = "up";
        const h = el("h3", "chapter__name"); h.append(document.createTextNode(ev.gu.name)); h.dataset.reveal = "up";
        const en = el("span", "chapter__en", lang === "en" ? ev.en.sub || ev.en.name : ev.en.name); h.append(en);
        const md = el("p", "chapter__mood", mood ? mood[lang] : ""); md.dataset.reveal = "up";
        const meta = el("dl", "meta"); meta.dataset.reveal = "up";
        [[lang === "gu" ? "તારીખ" : "Date", `${day[lang].day} ${day[lang].month} ${day[lang].year}`], [lang === "gu" ? "સમય" : "Time", ev[lang].time], [t("venueLbl"), venueText(ev.venue)]]
          .forEach(([k, v]) => { const d = el("div"); d.append(el("dt", null, k), el("dd", null, v)); meta.append(d); });
        const desc = el("p", "chapter__desc", ev[lang].desc); desc.dataset.reveal = "up";
        const act = el("div", "chapter__actions"); act.dataset.reveal = "up";
        const a1 = el("a", "btn btn--ghost btn--sm magnetic"); a1.href = gcal(day, ev); a1.target = "_blank"; a1.rel = "noopener"; a1.append(svgI(IC.cal), el("span", null, t("addCal")));
        const a2 = el("a", "btn btn--ghost btn--sm magnetic"); a2.href = mapLink(ev.venue); a2.target = "_blank"; a2.rel = "noopener"; a2.append(svgI(IC.nav), el("span", null, t("directions")));
        act.append(a1, a2);
        text.append(lab, h, md, meta, desc, act);
        grid.append(media, text);

        if (dr && SHOW_DRESS) {
          const dress = el("div", "dress"); dress.dataset.reveal = "up";
          const head = el("div", "dress__head");
          head.append(el("h4", null, t("dressTitle")), el("p", "dress__theme", dr[lang].theme));
          const looks = el("div", "looks");
          ["men", "women", "kids"].forEach(k => {
            const f = el("figure", "look");
            const band = el("div", "look__band");
            const ic = el("span", "look__ic"); ic.innerHTML = LOOK_IC[k];
            const cap = el("figcaption"); cap.append(el("b", null, t(k)), document.createTextNode(dr[lang][k]));
            f.append(band, ic, cap); looks.append(f);
          });
          dress.append(head, looks); grid.append(dress);
        }
        ch.append(grid); box.append(ch); n++;
      });
    });
    renderRail();
  }

  /* ---------- timeline rail ---------- */
  function renderRail() {
    const r = $("#rail"); r.textContent = "";
    W.days.forEach((day, di) => {
      r.append(el("span", "rail__day", `${day.en.day} MAR`));
      day.events.forEach(ev => { const a = el("a"); a.href = "#ev-" + ev.id; a.dataset.go = ""; a.dataset.label = `${ev[lang].name} · ${ev[lang].time}`; a.setAttribute("aria-label", a.dataset.label); a.append(useSvg("ic-" + ev.icon)); r.append(a); });
    });
  }

  /* ---------- dress code at a glance ---------- */
  function renderGlance() {
    const row = $("#glanceRow"); row.textContent = "";
    W.days.forEach(day => day.events.forEach(ev => {
      const dr = W.dress[ev.id]; if (!dr) return;
      const a = el("a", "g-card"); a.href = "#ev-" + ev.id; a.dataset.go = ""; a.dataset.reveal = "up";
      const ic = el("span", "g-card__ic"); ic.append(useSvg("ic-" + ev.icon));
      a.append(ic,el("b", null, ev.gu.name), el("small", null, `${day[lang].day} ${day[lang].month} · ${ev[lang].time}`));
      row.append(a);
    }));
  }

  /* ---------- journey + tickets ---------- */
  function renderTickets() {
    const box = $("#tickets"); box.textContent = "";
    ["hall", "wadi", "home"].forEach(k => {
      const V = W.venues[k], tk = el("article", "ticket" + (k === "home" ? " ticket--home" : "")); tk.dataset.reveal = "up";
      if (k !== "home") {
        const im = el("div", "ticket__img"); const mo = useSvg(k === "hall" ? "ic-mandap" : "ic-hastmelap"); mo.setAttribute("class", "ticket__motif");
        im.append(mo, el("span", "ticket__label", V[lang].label), el("span", "ticket__city", k === "hall" ? t("cityA") : t("cityB"))); tk.append(im);
      }
      const b = el("div", "ticket__body");
      if (k === "home") b.append(el("p", "ticket__use", V[lang].label));
      b.append(el("h3", null, V[lang].name), el("p", null, V[lang].address), el("p", "ticket__use", t("venueUsedFor." + k)));
      if (k !== "home") {
        const map = el("div", "ticket__map"); map.dataset.src = mapEmbed(k); map.dataset.title = V[lang].name;
        const ld = el("button", null, "Google Maps"); ld.type = "button"; ld.addEventListener("click", () => loadMap(map)); map.append(ld); b.append(map); mapIO && mapIO.observe(map);
      }
      const a = el("a", "btn btn--gold btn--sm magnetic"); a.href = mapLink(k); a.target = "_blank"; a.rel = "noopener"; a.append(svgI(IC.nav), el("span", null, t("getDirections"))); b.append(a);
      tk.append(b); box.append(tk);
    });
  }
  function loadMap(m) { if (m.querySelector("iframe")) return; const f = document.createElement("iframe"); f.src = m.dataset.src; f.loading = "lazy"; f.title = m.dataset.title; f.referrerPolicy = "no-referrer-when-downgrade"; m.append(f); }
  const mapIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { loadMap(e.target); mapIO.unobserve(e.target); } }), { rootMargin: "400px" }) : null;

  /* ---------- gallery ---------- */
  // the lightbox shows the same 5 pre-wedding photos; no separate gallery grid
  const gal = (M.gallery || M.photos || []).map(g => typeof g === "string" ? { src: g } : g).filter(g => g && g.src);
  function renderGallery() {
    const box = $("#mosaic"); box.textContent = "";
    (M.gallery || []).length && gal.forEach((g, i) => {
      const f = el("figure", "tile"); f.dataset.reveal = "zoom"; f.style.transitionDelay = `${(i % 6) * .06}s`; f.tabIndex = 0;
      const im = img(g.src, { w: 900, sizes: "(max-width:760px) 50vw, 33vw", alt: (g.caption && g.caption[lang]) || "Harsh & Jhanvi" });
      im.addEventListener("error", () => f.classList.add("is-broken")); f.append(im);
      f.addEventListener("click", () => openLb(i)); f.addEventListener("keydown", e => { if (e.key === "Enter") openLb(i); });
      box.append(f);
    });
    const vids = (M.videos || []).filter(v => v && (v.src || v.youtube));
    $("#videos").hidden = !vids.length; const vg = $("#videoGrid"); vg.textContent = "";
    $("#moments").hidden = !vids.length && !(M.gallery || []).length;
    vids.forEach(v => {
      const w = el("div", "vid");
      if (v.youtube) { const id = (v.youtube.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1]; if (!id) return; const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`; f.loading = "lazy"; f.title = "Pre-wedding film"; f.allowFullscreen = true; w.append(f); }
      else { const vd = document.createElement("video"); vd.controls = true; vd.preload = "none"; vd.playsInline = true; if (v.poster) vd.poster = v.poster; vd.src = v.src; vd.addEventListener("play", () => { if (music && !music.paused) music.pause(); }); w.append(vd); }
      vg.append(w);
    });
  }
  let lbI = 0, lbList = gal.map(g => g.src);
  function openLb(i, list) {
    if (list) lbList = list; else lbList = gal.map(g => g.src);
    lbI = i; buildStrip(); showLb(true); $("#lightbox").hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
  }
  function openLbSrc(u) { const all = gal.map(g => g.src); const k = all.indexOf(u); if (k >= 0) openLb(k); else openLb(0, [u]); }
  function closeLb() { $("#lightbox").hidden = true; document.body.style.overflow = ""; }
  function buildStrip() { const s = $("#lbStrip"); s.textContent = ""; lbList.forEach((u, i) => { const b = el("button"); b.type = "button"; b.append(img(u, { w: 120, alt: "" })); b.addEventListener("click", () => { lbI = i; showLb(); }); s.append(b); }); }
  function showLb(first) {
    const a = $("#lbImg"), b = $("#lbImg2"), u = src(lbList[lbI], 2000);
    if (first) { a.src = u; a.style.opacity = 1; b.style.opacity = 0; }
    else { b.src = u; b.style.transform = "scale(1.04)"; b.onload = () => { b.style.opacity = 1; b.style.transform = "scale(1)"; a.style.opacity = 0; setTimeout(() => { a.src = u; a.style.opacity = 1; b.style.opacity = 0; }, 800); }; }
    $("#lbCount").textContent = `${num(lbI + 1)} / ${num(lbList.length)}`;
    $$("#lbStrip button").forEach((x, k) => x.classList.toggle("is-on", k === lbI));
    const on = $("#lbStrip .is-on"); on && on.scrollIntoView({ inline: "center", block: "nearest" });
  }
  const stepLb = d => { lbI = (lbI + d + lbList.length) % lbList.length; showLb(); };

  /* ---------- family ---------- */
  let famTab = "snehadhin";
  function renderFamily() {
    const F = W.family;
    const h = $("#hosts"); h.textContent = ""; F.nimantrak[lang].forEach(n => h.append(el("p", null, n))); h.append(el("small", null, W.venues.home[lang].address));
    const groups = [["snehadhin", F.snehadhin[lang].flat()], ["mameru", F.mameru[lang].flat()], ["faiFuva", F.faiFuva[lang].flat()], ["darshan", F.darshan[lang]], ["jamai", F.jamai[lang].flat()]];
    const tabs = $("#famTabs"), panels = $("#famPanels"); tabs.textContent = ""; panels.textContent = "";
    groups.forEach(([k, list]) => {
      const b = el("button", "tab", t(k)); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(k === famTab)); b.id = "tab-" + k; b.setAttribute("aria-controls", "panel-" + k);
      b.addEventListener("click", () => { famTab = k; $$(".tab").forEach(x => x.setAttribute("aria-selected", String(x === b))); $$(".tabpanel").forEach(p => (p.hidden = p.id !== "panel-" + k)); });
      tabs.append(b);
      const p = el("div", "tabpanel"); p.id = "panel-" + k; p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", "tab-" + k); p.hidden = k !== famTab;
      const names = el("div", "names"); list.forEach(n => names.append(el("p", /^(સ્વ\.|Late)/.test(n) ? "late" : null, n))); p.append(names); panels.append(p);
    });
    const k = $("#kalrav"); k.textContent = ""; k.dataset.reveal = "up";
    k.append(el("h3", null, t("kalrav")), el("blockquote", null, F.kalrav[lang].text), el("figcaption", null, F.kalrav[lang].names));
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const box = $("#footerCols"); box.textContent = "";
    ["hall", "wadi"].forEach(k => { const c = el("div"); c.append(el("h4", null, W.venues[k][lang].label), el("p", null, venueText(k))); box.append(c); });
    const c = el("div"), p = el("p"); c.append(el("h4", null, t("contact")), el("p", null, W.family.nimantrak[lang][0]));
    W.hosts.phones.forEach((ph, i) => { if (i) p.append(document.createTextNode(" · ")); const a = el("a", null, num(ph.replace(/(\d{5})(\d{5})/, "$1 $2"))); a.href = "tel:+91" + ph; p.append(a); });
    c.append(p); box.append(c);
    const usesPh = JSON.stringify(M).includes("images.unsplash.com");
    $("#photoCredit").textContent = usesPh ? (lang === "gu" ? "હાલની તસવીરો કામચલાઉ છે (Unsplash)." : "Temporary placeholder photos via Unsplash.") : "";
  }

  /* ---------- backgrounds ---------- */
  function setBackgrounds() {
    const sd = M.saveDate || (M.hero || [])[0];
    $("#saveBig").style.backgroundImage = bgUrl(sd, 1400);
    $("#closingBg").style.backgroundImage = bgUrl(M.closing || (M.hero || [])[0], 1200);
    const ci = $("#closingImg"), C = M.closing || (M.hero || [])[0]; if (ci && C) ci.src = src(C, 900);
    $("#menuPhoto").style.backgroundImage = bgUrl((M.hero || [])[1] || (M.hero || [])[0], 1200);
    const li = $("#letterImg"); const L = M.letter || (M.hero || [])[0];
    if (L) { li.src = src(L, 900); if (isUnsplash(L)) { li.srcset = `${src(L, 600)} 600w, ${src(L, 900)} 900w, ${src(L, 1300)} 1300w`; li.sizes = "(max-width:860px) 78vw, 440px"; } li.loading = "lazy"; }
  }

  /* =====================================================================
     SCROLL ENGINE (one rAF per frame, transforms only)
     ===================================================================== */
  let ticking = false, lastY = 0;
  const nav = $("#nav");
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight, docH = document.documentElement.scrollHeight - vh;
    $("#navProg").style.transform = `scaleX(${docH > 0 ? y / docH : 0})`;
    nav.classList.toggle("is-solid", y > 60);
    if (!menuOpen) nav.classList.toggle("is-hidden", y > lastY + 4 && y > vh * .8);
    if (y < lastY - 4) nav.classList.remove("is-hidden");
    lastY = y;

    if (!RM) $$(".parallax").forEach(p => {
      const r = p.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      const c = (r.top + r.height / 2 - vh / 2); p.style.transform = `translate3d(0, ${(-c * parseFloat(p.dataset.speed || .1)).toFixed(1)}px, 0)`;
    });

    // save the date digits drift apart
    const sd = $("#savedate").getBoundingClientRect();
    if (sd.top < vh && sd.bottom > 0 && !RM) { const p = (vh - sd.top) / (vh + sd.height) - .5; $$("#saveBig span").forEach((s, i) => s.style.setProperty("--y", `${(i - 1) * p * 120}px`)); }

    // journey route
    const jr = $("#route").getBoundingClientRect();
    if (jr.top < vh && jr.bottom > 0) {
      const p = Math.min(1, Math.max(0, (vh - jr.top) / (vh * .75)));
      const path = $("#routePath"), L = path.getTotalLength(), pt = path.getPointAtLength(L * p);
      const rd = $(".route__draw"); rd.style.strokeDasharray = `${L} ${L}`; rd.style.strokeDashoffset = L - L * p;
      $("#routeRider").setAttribute("transform", `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`);
    }

    // rail visibility
    const cel = $("#chapters").getBoundingClientRect();
    $("#rail").classList.toggle("is-on", cel.top < vh * .5 && cel.bottom > vh * .5);
  }

  /* ---------- observers ---------- */
  const revealIO = "IntersectionObserver" in window && !RM ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    (e.target.__reveals || [e.target]).forEach(n => n.classList.add("is-in"));
    revealIO.unobserve(e.target);
  }), { rootMargin: "0px 0px -10% 0px", threshold: .05 }) : null;
  function observeReveals() {
    $$("[data-reveal]:not(.is-in), [data-split]:not(.is-in)").forEach(n => {
      if (!revealIO) { n.classList.add("is-in"); return; }
      // a fully clipped element counts as invisible to IntersectionObserver, so watch its parent instead
      if (/mask|wipe/.test(n.dataset.reveal || "")) { const p = n.parentElement; (p.__reveals = p.__reveals || []).includes(n) || p.__reveals.push(n); revealIO.observe(p); }
      else revealIO.observe(n);
    });
  }
  const liveIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("is-live", e.isIntersecting);
    if (e.isIntersecting && e.target.classList.contains("chapter")) {
      const id = e.target.id.slice(3), idx = EVENT_ORDER.indexOf(id);
      $$("#rail a").forEach((a, k) => { a.classList.toggle("is-active", k === idx); a.classList.toggle("is-done", k < idx); });
    }
  }), { rootMargin: "-35% 0px -35% 0px" }) : null;
  function observeLive() { $$(".chapter").forEach(c => liveIO ? liveIO.observe(c) : c.classList.add("is-live")); }
  const envIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-open"); envIO.unobserve(e.target); } }), { threshold: .35 }) : null;

  /* ---------- page transitions (curtain) ---------- */
  const curtain = $("#curtain");
  function goTo(hash) {
    const target = hash === "#top" ? document.body : document.querySelector(hash); if (!target) return;
    closeMenu();
    if (RM) { target.scrollIntoView(); return; }
    curtain.className = "curtain is-in";
    setTimeout(() => {
      const top = hash === "#top" ? 0 : target.getBoundingClientRect().top + scrollY - (target.classList.contains("chapter") ? 0 : 0);
      window.scrollTo(0, top);
      curtain.className = "curtain is-out"; onScroll();
      setTimeout(() => (curtain.className = "curtain"), 800);
    }, 620);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    const h = a.getAttribute("href"); if (!h || h[0] !== "#") return;
    e.preventDefault(); goTo(h);
  });

  /* ---------- menu ---------- */
  let menuOpen = false;
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  function closeMenu() { menuOpen = false; menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => { menuOpen = !menuOpen; menu.classList.toggle("is-open", menuOpen); menu.setAttribute("aria-hidden", String(!menuOpen)); menuBtn.setAttribute("aria-expanded", String(menuOpen)); nav.classList.remove("is-hidden"); });

  /* ---------- cursor + magnetic ---------- */
  if (FINE && !RM) {
    const cur = $("#cursor"); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; cur.classList.add("is-on"); }, { passive: true });
    document.addEventListener("pointerover", e => cur.classList.toggle("is-hover", !!e.target.closest("a, button, .tile, .frame, .swatch, .look, label.choice")));
    (function lerp() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(lerp); })();
    document.addEventListener("pointermove", e => {
      const m = e.target.closest(".magnetic"); $$(".magnetic.is-mag").forEach(x => { if (x !== m) { x.style.transform = ""; x.classList.remove("is-mag"); } });
      if (!m) return; const r = m.getBoundingClientRect(); m.classList.add("is-mag");
      m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .25).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .35).toFixed(1)}px)`;
    }, { passive: true });
  }

  /* ---------- music ---------- */
  const music = M.music ? $("#bgMusic") : null;
  function setMusicUi() { const b = $("#musicBtn"); if (!b || !music) return; const on = !music.paused; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", t(on ? "muteOff" : "muteOn")); }
  function playMusic() { if (!music) return; let p = "on"; try { p = sessionStorage.getItem("hj27-music") || "on"; } catch (e) {} if (p === "on") music.play().catch(() => {}); }
  if (music) {
    music.src = M.music; music.volume = .5; $("#musicBtn").hidden = false;
    music.addEventListener("error", () => ($("#musicBtn").hidden = true)); music.addEventListener("play", setMusicUi); music.addEventListener("pause", setMusicUi);
    $("#musicBtn").addEventListener("click", () => { if (music.paused) music.play().catch(() => {}); else music.pause(); try { sessionStorage.setItem("hj27-music", music.paused ? "off" : "on"); } catch (e) {} });
  }

  /* ---------- share / print / ics ---------- */
  const shareUrl = () => location.origin + location.pathname + location.search;
  function toast(m) { const x = $("#toast"); x.textContent = m; x.classList.add("is-on"); clearTimeout(toast.t); toast.t = setTimeout(() => x.classList.remove("is-on"), 2200); }
  $("#shareWa").addEventListener("click", () => window.open("https://wa.me/?text=" + encodeURIComponent(`${t("shareMsg")}\n${shareUrl()}`), "_blank", "noopener"));
  $("#copyLink").addEventListener("click", async () => { try { await navigator.clipboard.writeText(shareUrl()); } catch (e) { const ta = el("textarea"); ta.value = shareUrl(); document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); } toast(t("copied")); });
  $("#printBtn").addEventListener("click", () => { $$("[data-reveal]").forEach(n => n.classList.add("is-in")); window.print(); });
  $("#icsAll").addEventListener("click", () => {
    const esc = s => s.replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n"), now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Harsh Jhanvi Wedding//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    W.days.forEach(day => day.events.forEach(ev => { const s = istStamp(day.date, ev.time); L.push("BEGIN:VEVENT", `UID:${ev.id}-2027@harsh-jhanvi`, `DTSTAMP:${now}`, `DTSTART:${s}`, `DTEND:${s}`, `SUMMARY:${esc(evTitle(ev))}`, `LOCATION:${esc(venueText(ev.venue))}`, `DESCRIPTION:${esc(ev[lang].desc)}`, "END:VEVENT"); }));
    L.push("END:VCALENDAR");
    const a = el("a"); a.href = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" })); a.download = "harsh-jhanvi-wedding.ics"; document.body.append(a); a.click(); a.remove();
  });

  /* ---------- RSVP ---------- */
  (function rsvp() {
    const f = $("#rsvpForm"), err = $("#rsvpError"), cnt = $("#countField");
    $("#rsvpName").addEventListener("input", e => (e.target.dataset.touched = "1"));
    f.addEventListener("change", () => { const a = f.ans.value; cnt.hidden = a === "no"; if (a === "family" && +f.count.value < 2) f.count.value = 2; });
    f.addEventListener("submit", e => {
      e.preventDefault(); err.textContent = "";
      const ans = f.ans.value, name = f.name.value.trim(), wish = f.wish.value.trim(), count = Math.max(1, Math.min(30, parseInt(f.count.value, 10) || 1));
      if (!ans) { err.textContent = t("rsvpPick"); return; }
      if (!name) { err.textContent = t("rsvpNeedName"); f.name.focus(); return; }
      const lines = [`*${t("rsvpMsgHead")}*`, `${t("rsvpMsgName")}: ${name}`, `${t("rsvpMsgAns")}: ${{ yes: t("rsvpYes"), no: t("rsvpNo"), family: t("rsvpFamily") }[ans]}`];
      if (ans !== "no") lines.push(`${t("rsvpMsgCount")}: ${count}`);
      if (wish) lines.push(`${t("rsvpMsgWish")}: ${wish}`);
      if (API_BASE) fetch(API_BASE + "/rsvp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ g: params.get("g"), name, ans, count, wish }) }).catch(() => {});
      window.open(`https://wa.me/${W.hosts.rsvpWhatsApp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  })();

  /* ---------- lightbox controls ---------- */
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => stepLb(-1));
  $("#lbNext").addEventListener("click", () => stepLb(1));
  document.addEventListener("keydown", e => {
    if (!$("#lightbox").hidden) { if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") stepLb(-1); if (e.key === "ArrowRight") stepLb(1); return; }
    if (e.key === "Escape" && menuOpen) closeMenu();
  });
  let sx = null;
  $("#lightbox").addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
  $("#lightbox").addEventListener("touchend", e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1); sx = null; });

  /* =====================================================================
     RENDER + INIT
     ===================================================================== */
  function renderAll() {
    applyStatic(); setIntroNames(); renderHeroNames(); renderLetter(); renderReel(); renderChapters(); renderGlance(); renderTickets(); renderGallery(); renderFamily(); renderFooter();
    tick(); observeReveals(); observeLive(); envIO && envIO.observe($("#envelope"));
    if (site.classList.contains("is-live")) $$(".hn .ch").forEach(c => (c.style.animationDelay = "0s, 0s"));
    requestAnimationFrame(() => { sizeReel(); onScroll(); });
  }
  function setLang(l) {
    if (l === lang) return; lang = l; try { localStorage.setItem(LS, l); } catch (e) {}
    const y = scrollY; renderAll();
    if (!intro.classList.contains("is-opening")) playIntro();
    requestAnimationFrame(() => window.scrollTo(0, y));
    $$("[data-reveal]").forEach(n => { const r = n.getBoundingClientRect(); if (r.top < innerHeight) n.classList.add("is-in"); });
  }
  document.addEventListener("click", e => { const b = e.target.closest(".lang-pill button"); if (b) setLang(b.dataset.lang); });
  $("#seal").addEventListener("click", openInvitation);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { sizeReel(); onScroll(); });

  buildHero(); setBackgrounds(); renderAll();
  setInterval(tick, 1000);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(playIntro);
  if (RM) { intro.classList.add("s1", "s2", "s3"); }
})();

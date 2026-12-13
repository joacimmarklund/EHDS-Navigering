/* EHDS-kurs och navigator – ren JavaScript utan beroenden, för GitHub Pages. */
(function () {
  "use strict";
  const D = window.EHDS, K = window.KURS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const main = $("#main");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ART = {}; D.articles.forEach(a => ART[a.n] = a);
  const CH = {}; D.chapters.forEach(c => CH[c.id] = c);
  const ANN = {}; D.annexes.forEach(a => ANN[a.id] = a);
  const REC = {}; D.recitals.forEach(r => REC[r.n] = r);
  const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9 };

  /* ---------- lagring (frivillig) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ehds:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("ehds:" + k, JSON.stringify(v)); } catch (e) { } }
  };

  /* ---------- dokumentmodell ---------- */
  // id-format: a68 (artikel), s54 (skäl), bII (bilaga)
  function doc(id) {
    id = String(id).trim();
    let m;
    if ((m = id.match(/^a?(\d{1,3})$/i)) && ART[+m[1]]) { const a = ART[+m[1]]; return { id: "a" + a.n, type: "artikel", label: "Artikel " + a.n, title: a.title, paras: a.paras, href: "#/artikel/" + a.n, art: a }; }
    if ((m = id.match(/^s(\d{1,3})$/i)) && REC[+m[1]]) { const r = REC[+m[1]]; return { id: "s" + r.n, type: "skäl", label: "Skäl " + r.n, title: firstWords(r.paras[0], 9), paras: r.paras, href: "#/skal/" + r.n }; }
    if ((m = id.match(/^b(?:ilaga)?\s*([IV]+)$/i)) && ANN[m[1].toUpperCase()]) { const b = ANN[m[1].toUpperCase()]; return { id: "b" + b.id, type: "bilaga", label: "Bilaga " + b.id, title: b.title, paras: b.paras, href: "#/bilaga/" + b.id, ann: b }; }
    return null;
  }
  function firstWords(t, n) { const w = t.split(" "); return w.slice(0, n).join(" ") + (w.length > n ? " …" : ""); }
  function chapterLabel(a) { const c = CH[a.chapter]; let s = "Kapitel " + a.chapter + " · " + c.title; if (a.section) { const sec = c.sections.find(x => x.n === a.section); s += " · Avsnitt " + a.section + (sec ? " · " + sec.title : ""); } return s; }

  /* ---------- länkning av hänvisningar i lagtext ---------- */
  const EXT = /^[\s\d.,a-zåäö()–-]{0,40}?\s+i\s+(förordning|direktiv|EUF|fördraget|rådets|kommissionens|bilagan|Europaparlamentets|genomförandebeslut|beslut)\b/i;
  function linkify(text) {
    let html = esc(text);
    html = html.replace(/\b(artik(?:eln|el|larna))(\s+)((?:\d+(?:\.\d+[a-z]?)?(?:\s*[a-z]{1,3}\))?(?:\s*(?:,|och|respektive|–|-)\s*)?)+)/gi, (all, w, sp, nums, off, str) => {
      const tail = str.slice(off + all.length, off + all.length + 70);
      if (EXT.test(tail)) return all;
      const linked = nums.replace(/(^|[^\d.])(\d{1,3})((?:\.\d+[a-z]?)?)/g, (m0, pre, n, sub) => {
        const k = +n; if (k < 1 || k > 105) return m0;
        return pre + '<a class="ref" href="#/artikel/' + k + '" title="' + esc("Artikel " + k + ": " + ART[k].title) + '">' + n + sub + "</a>";
      });
      return w + sp + linked;
    });
    html = html.replace(/\b(bilaga|bilagorna)\s+([IV]{1,3})\b/gi, (m0, w, r) => ANN[r] ? w + ' <a class="ref" href="#/bilaga/' + r + '">' + r + "</a>" : m0);
    return html;
  }
  function paraClass(t, state) {
    if (/^—/.test(t)) return "l1";
    if (/^(i|ii|iii|iv|v|vi|vii)\)\s/.test(t) && !(t.startsWith("i)") && state.last === "h") && !(t.startsWith("v)") && state.last === "u")) { return "l2"; }
    const m = t.match(/^([a-z]{1,2})\)\s/); if (m) { state.last = m[1]; return "l1"; }
    if (/^\d+\.\s/.test(t)) state.last = null;
    return "";
  }
  function renderParas(paras, hl) {
    const st = { last: null };
    return paras.map((p, i) => { const c = paraClass(p, st); let h = linkify(p); if (hl) h = hl(h); return '<p data-i="' + i + '" class="' + c + '">' + h + "</p>"; }).join("");
  }

  /* ---------- uppläsning (Web Speech API) ---------- */
  const tts = {
    ok: "speechSynthesis" in window, voices: [], voice: null, rate: store.get("rate", 1), queue: [], paused: false, active: false, onEnd: null, token: 0,
    init() {
      if (!this.ok) return;
      const load = () => {
        this.voices = speechSynthesis.getVoices();
        const sv = this.voices.filter(v => /^sv/i.test(v.lang));
        const saved = store.get("voice", null);
        this.voice = this.voices.find(v => v.name === saved) || sv[0] || null;
        const sel = $("#pVoice"); sel.innerHTML = "";
        const list = sv.length ? sv : this.voices;
        list.forEach(v => { const o = document.createElement("option"); o.value = v.name; o.textContent = v.name.replace(/Microsoft |Google /, "") + " (" + v.lang + ")"; if (this.voice && v.name === this.voice.name) o.selected = true; sel.appendChild(o); });
      };
      load(); speechSynthesis.onvoiceschanged = load;
      $("#pVoice").onchange = e => { this.voice = this.voices.find(v => v.name === e.target.value); store.set("voice", e.target.value); };
      $("#pRate").value = String(this.rate);
      $("#pRate").onchange = e => { this.rate = +e.target.value; store.set("rate", this.rate); };
      $("#pStop").onclick = () => this.stop();
      $("#pPause").onclick = () => { if (this.paused) { speechSynthesis.resume(); this.paused = false; $("#pPause").textContent = "⏸"; } else { speechSynthesis.pause(); this.paused = true; $("#pPause").textContent = "▶"; } };
    },
    hasSwedish() { return this.voices.some(v => /^sv/i.test(v.lang)); },
    prep(t) {
      return t.replace(/(\d+)\.(\d+)/g, "$1 punkt $2").replace(/@EU/g, " E U").replace(/\bt\.ex\./g, "till exempel").replace(/\bm\.fl\./g, "med flera").replace(/\bm\.m\./g, "med mera")
        .replace(/\bMEUR\b/g, "miljoner euro").replace(/(\d)\s*%/g, "$1 procent").replace(/(\d)\s*[–-]\s*(\d)/g, "$1 till $2").replace(/\bEHR\b/g, "E H R").replace(/\bEHDS\b/g, "E H D S")
        .replace(/\bEU\b/g, "E U").replace(/\bGDPR\b/g, "G D P R").replace(/\bAI\b/g, "A I").replace(/\bSaaS\b/g, "SaaS").replace(/—/g, ", ");
    },
    chunks(t) {
      const out = []; const sents = this.prep(t).match(/[^.!?;:]+[.!?;:]?\s*/g) || [t];
      let cur = ""; sents.forEach(s => { if ((cur + s).length > 220 && cur.trim().length > 12) { out.push(cur); cur = s; } else cur += s; }); if (cur.trim()) out.push(cur);
      return out;
    },
    // items: [{text, onStart}]
    play(items, label, onEnd) {
      if (!this.ok) { toast("Din webbläsare stöder inte uppläsning."); return; }
      this.stop(true);
      const tok = ++this.token;
      this.queue = []; items.forEach(it => this.chunks(it.text).forEach((c, j) => this.queue.push({ text: c, onStart: j === 0 ? it.onStart : null })));
      this.onEnd = onEnd || null; this.active = true; this.paused = false;
      $("#playerLabel").textContent = label || "Läser upp"; $("#player").hidden = false; $("#pPause").textContent = "⏸";
      if (!this.hasSwedish()) toast("Ingen svensk röst hittades i webbläsaren – texten läses med standardrösten.");
      const next = () => {
        if (tok !== this.token) return;
        const it = this.queue.shift();
        if (!it) { this.active = false; $("#player").hidden = true; clearSpeaking(); const f = this.onEnd; this.onEnd = null; if (f) f(); return; }
        if (it.onStart) it.onStart();
        const u = new SpeechSynthesisUtterance(it.text); u.lang = "sv-SE"; if (this.voice) u.voice = this.voice; u.rate = this.rate;
        u.onend = next; u.onerror = (e) => { if (e.error !== "interrupted" && e.error !== "canceled") next(); };
        speechSynthesis.speak(u);
      };
      next();
    },
    stop(silent) { this.token++; this.queue = []; this.onEnd = null; this.active = false; if (this.ok) speechSynthesis.cancel(); if (!silent) { $("#player").hidden = true; clearSpeaking(); } }
  };
  function clearSpeaking() { $$(".speaking").forEach(e => e.classList.remove("speaking")); $$(".speaking-now").forEach(e => e.classList.remove("speaking-now")); }
  function speakDoc(d) {
    const items = [{ text: d.label + ". " + (d.type === "skäl" ? "" : d.title + ".") }];
    const ps = d.ann && d.ann.table ? d.ann.paras : d.paras;
    ps.forEach((p, i) => items.push({ text: p, onStart: () => { clearSpeaking(); const el = $('.lawtext[data-doc="' + d.id + '"] p[data-i="' + i + '"]'); if (el) { el.classList.add("speaking"); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } } }));
    tts.play(items, "Läser: " + d.label);
  }

  /* ---------- jämförelsekorg ---------- */
  let cmp = store.get("cmp", []).filter(x => doc(x));
  function setCmp(list) { cmp = list.slice(0, 3); store.set("cmp", cmp); const b = $("#cmpCount"); b.textContent = cmp.length; b.hidden = !cmp.length; }
  function addCmp(id) {
    const d = doc(id); if (!d) return;
    if (cmp.includes(d.id)) { toast(d.label + " finns redan i jämförelsen."); return; }
    const l = cmp.concat(d.id); if (l.length > 3) l.shift(); setCmp(l);
    toast(d.label + " har lagts till i jämförelsen (" + cmp.length + "/3).", "#/jamfor?ids=" + cmp.join(","));
  }
  let toastT;
  function toast(msg, href) { const t = $("#toast"); t.innerHTML = esc(msg) + (href ? ' <a href="' + href + '" style="color:#fff;font-weight:700">Visa</a>' : ""); t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3500); }

  /* ---------- sökindex ---------- */
  const IDX = [];
  D.articles.forEach(a => IDX.push({ id: "a" + a.n, type: "a", label: "Artikel " + a.n, title: a.title, text: a.paras.join(" "), href: "#/artikel/" + a.n, ch: a.chapter }));
  D.recitals.forEach(r => IDX.push({ id: "s" + r.n, type: "s", label: "Skäl " + r.n, title: firstWords(r.paras[0], 10), text: r.paras.join(" "), href: "#/skal/" + r.n }));
  D.annexes.forEach(b => IDX.push({ id: "b" + b.id, type: "b", label: "Bilaga " + b.id, title: b.title, text: b.paras.join(" "), href: "#/bilaga/" + b.id }));
  K.modules.forEach(m => m.slides.forEach((s, i) => IDX.push({ id: "k" + m.id + "-" + i, type: "k", label: "Modul " + m.id + ", bild " + (i + 1), title: s.title, text: s.bullets.join(" ") + " " + s.notes, href: "#/kurs/" + m.id + "?s=" + i })));
  IDX.forEach(d => { d.lt = d.text.toLowerCase(); d.ltt = d.title.toLowerCase(); });
  function parseQuery(q) { const terms = []; q.replace(/"([^"]+)"|(\S+)/g, (m, ph, w) => { const t = (ph || w).toLowerCase().replace(/[^\wåäöé@.\- ]/g, ""); if (t.length > 1) terms.push(t); }); return terms; }
  function countOcc(h, t) { let c = 0, i = 0; while ((i = h.indexOf(t, i)) !== -1) { c++; i += t.length; } return c; }
  function search(q, types, ch) {
    const terms = parseQuery(q); if (!terms.length) return { terms, hits: [] };
    const hits = [];
    IDX.forEach(d => {
      if (!types.includes(d.type)) return; if (ch && d.ch !== ch) return;
      let score = 0;
      for (const t of terms) { const c = countOcc(d.lt, t) + 3 * countOcc(d.ltt, t); if (!c) return; score += c; }
      const n = terms.length > 1 ? (d.lt.indexOf(terms.join(" ")) !== -1 ? 5 : 0) : 0;
      hits.push({ d, score: score + n });
    });
    hits.sort((a, b) => b.score - a.score);
    return { terms, hits };
  }
  function hlTerms(html, terms, cls) {
    if (!terms.length) return html;
    const re = new RegExp("(" + terms.map(t => esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    return html.split(/(<[^>]+>)/).map(part => part.startsWith("<") ? part : part.replace(re, '<mark' + (cls ? ' class="' + cls + '"' : "") + ">$1</mark>")).join("");
  }
  function snippet(d, terms) {
    const i = Math.max(0, d.lt.indexOf(terms[0]));
    const s = Math.max(0, i - 110), e = Math.min(d.text.length, i + 190);
    return (s > 0 ? "… " : "") + hlTerms(esc(d.text.slice(s, e)), terms) + (e < d.text.length ? " …" : "");
  }

  /* ---------- kursframsteg ---------- */
  const done = () => store.get("done", {});
  function markDone(id, v) { const d = done(); if (v) d[id] = true; else delete d[id]; store.set("done", d); }
  const modulesFor = n => K.modules.filter(m => (m.articles || []).includes(n) || m.slides.some(s => (s.refs || []).includes(n)));

  /* ---------- vyer ---------- */
  function viewStart() {
    const nDone = Object.keys(done()).length;
    main.innerHTML = `
    <section class="hero">
      <div>
        <div class="kicker">Kurs och navigeringsverktyg</div>
        <h1>${esc(K.title)}</h1>
        <p class="lead">${esc(K.intro)}</p>
        <div class="row" style="margin-top:16px">
          <a class="btn primary" href="#/kurs">Starta kursen</a>
          <a class="btn" href="#/forordning">Bläddra i förordningen</a>
          <a class="btn" href="#/sok">Sök i texten</a>
          <a class="btn" href="#/app">📲 Installera som app</a>
        </div>
        ${nDone ? `<p class="small muted" style="margin-top:12px">Du har slutfört ${nDone} av ${K.modules.length} moduler i den här webbläsaren.</p>` : ""}
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="ring" style="width:260px;height:260px;right:-80px;top:-90px"></div>
        <div class="ring" style="width:160px;height:160px;right:30px;bottom:-70px"></div>
        <div class="stat">
          <div><b>105</b><span>artiklar i 9 kapitel</span></div>
          <div><b>115</b><span>skäl</span></div>
          <div><b>${K.modules.length}</b><span>kursmoduler</span></div>
          <div><b>4</b><span>bilagor</span></div>
        </div>
        <p style="position:relative;margin:18px 0 0;font-size:.9rem;opacity:.9">Tillämpas från 26 mars 2027 · stegvis 2029 och 2031</p>
      </div>
    </section>
    <section class="grid g3">
      <a class="card feature" href="#/kurs" style="text-decoration:none;color:inherit"><div class="icon">🎓</div><h3>Utbildning</h3><p>Tio moduler med presentationer, manus, reflektionsfrågor och kunskapskontroller. Visa bilderna i helskärm när du håller kursen.</p></a>
      <div class="card feature"><div class="icon">🔊</div><h3>Lyssna</h3><p>Alla bilder, artiklar och skäl kan läsas upp med webbläsarens svenska talsyntes. Välj röst och hastighet i spelaren.</p></div>
      <a class="card feature" href="#/jamfor" style="text-decoration:none;color:inherit"><div class="icon">⚖️</div><h3>Sök och jämför</h3><p>Fritextsök i hela förordningen och kursen. Lägg upp till tre artiklar, skäl eller bilagor sida vid sida.</p></a>
    </section>
    <div class="notice small">Kursmaterialet är en pedagogisk sammanfattning och ingen juridisk rådgivning. Endast den version av förordningen som publicerats i Europeiska unionens officiella tidning är autentisk. <a href="#/om">Om källor och upphovsrätt</a>.</div>`;
  }

  function viewKurs() {
    const d = done();
    const pct = Math.round(100 * Object.keys(d).length / K.modules.length);
    main.innerHTML = `<div class="kicker">Kursen</div><h1>${esc(K.title)}</h1><p class="lead">${esc(K.subtitle)}</p>
      <div class="card" style="margin:16px 0"><div class="row" style="justify-content:space-between"><b>Ditt framsteg</b><span class="muted small">${pct} %</span></div><div class="progress" style="margin-top:8px"><span style="width:${pct}%"></span></div></div>
      <div class="modlist">${K.modules.map(m => `
        <a class="card mod ${d[m.id] ? "done" : ""}" href="#/kurs/${m.id}">
          <div class="num">${d[m.id] ? "✓" : m.id}</div>
          <div><h3>${esc(m.title)}</h3><div class="small muted">${m.slides.length} bilder · ${esc(m.time)} · ${m.quiz.length} kontrollfrågor</div></div>
          <span class="btn ghost">Öppna →</span>
        </a>`).join("")}</div>`;
  }

  let deckState = null;
  function viewModul(id, q) {
    const m = K.modules.find(x => x.id === +id); if (!m) return notFound();
    const start = Math.min(+(q.get("s") || 0), m.slides.length - 1);
    const prev = K.modules.find(x => x.id === m.id - 1), next = K.modules.find(x => x.id === m.id + 1);
    const artChips = (m.articles || []).map(n => `<a class="chip" href="#/artikel/${n}" title="${esc(ART[n].title)}">Art. ${n}</a>`).join(" ");
    const annChips = (m.annexes || []).map(b => `<a class="chip" href="#/bilaga/${b}">Bilaga ${b}</a>`).join(" ");
    const recs = [...new Set([].concat(m.recitals || [], ...m.slides.map(s => s.recitals || [])))].sort((a, b) => a - b);
    main.innerHTML = `
      <div class="crumbs small muted"><a href="#/kurs">Kursen</a> › Modul ${m.id}</div>
      <div class="kicker">Modul ${m.id} · ${esc(m.time)}</div>
      <h1>${esc(m.title)}</h1>
      <div class="two-col">
        <div>
          <div class="deck" id="deck">
            <div class="slide" id="slide" aria-live="polite"></div>
            <div class="deck-ctrl">
              <button class="btn" id="dPrev" aria-label="Föregående bild">←</button>
              <button class="btn" id="dNext" aria-label="Nästa bild">→</button>
              <span class="count" id="dCount"></span>
              <button class="btn" id="dSpeak">🔊 Lyssna på bilden</button>
              <button class="btn" id="dAuto">▶ Spela hela</button>
              <button class="btn" id="dNotes" aria-pressed="false">Manus</button>
              <button class="btn" id="dFull" title="Presentationsläge (F)">⛶ Presentera</button>
            </div>
            <div class="notes" id="dNotesBox" hidden></div>
          </div>
          <div class="dots" id="dots" style="margin:10px 2px" aria-label="Bilder"></div>
          ${m.timeline ? `<h2>Tidslinje</h2><ol class="timeline">${m.timeline.map(t => `<li><b>${esc(t.date)}</b>${esc(t.text)} <a class="chip alt" href="#/artikel/${t.ref}">Art. ${t.ref}</a></li>`).join("")}</ol>` : ""}
          ${m.exercise ? `<h2>${esc(m.exercise.title)}</h2><ol>${m.exercise.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
          <h2>Reflektion</h2><ul>${m.reflect.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
          <h2>Kunskapskontroll</h2>
          <form class="card quiz" id="quiz">${m.quiz.map((qq, i) => `
            <fieldset class="q" style="border:0;padding:0"><legend><b>${i + 1}. ${esc(qq.q)}</b></legend>
              <div class="opts">${qq.opts.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> <span>${esc(o)}</span></label>`).join("")}</div>
              <div class="why" hidden>${esc(qq.why)}</div></fieldset>`).join("")}
            <div class="row"><button class="btn primary" type="submit">Rätta</button><span id="qRes" class="muted"></span></div>
          </form>
          <div class="row" style="margin-top:22px;justify-content:space-between">
            ${prev ? `<a class="btn" href="#/kurs/${prev.id}">← Modul ${prev.id}</a>` : "<span></span>"}
            <label class="row"><input type="checkbox" id="doneBox" ${done()[m.id] ? "checked" : ""}> Markera modulen som klar</label>
            ${next ? `<a class="btn primary" href="#/kurs/${next.id}">Modul ${next.id} →</a>` : `<a class="btn primary" href="#/kurs">Till kursöversikten</a>`}
          </div>
        </div>
        <aside class="grid" style="align-content:start">
          <div class="card"><h3 style="margin-top:0">Lärandemål</h3><ul class="goals">${m.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
          <div class="card"><h3 style="margin-top:0">Läs i förordningen</h3><div class="row">${artChips} ${annChips}</div></div>
          ${recs.length ? `<div class="card"><h3 style="margin-top:0">Skäl att läsa</h3><div class="row">${recs.map(r => `<a class="chip alt" href="#/skal/${r}">Skäl ${r}</a>`).join(" ")}</div></div>` : ""}
          <div class="card small muted">Tips: använd piltangenterna för att byta bild och F för helskärm. Uppläsningen använder webbläsarens talsyntes.</div>
        </aside>
      </div>`;
    deckState = { m, i: start, auto: false, notes: store.get("notes", false) };
    const show = (i, fromAuto) => {
      deckState.i = i; const s = m.slides[i];
      $("#slide").innerHTML = `<div class="bar"></div><div class="kicker">Modul ${m.id} · Bild ${i + 1} av ${m.slides.length}</div><h2>${esc(s.title)}</h2>
        <ul>${s.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
        <div class="refs row">${(s.refs || []).map(n => `<a class="chip" href="#/artikel/${n}" title="${esc(ART[n].title)}">Art. ${n}</a>`).join(" ")}${(s.annexes || []).map(b => `<a class="chip" href="#/bilaga/${b}">Bilaga ${b}</a>`).join(" ")}${(s.recitals || []).map(r => `<a class="chip alt" href="#/skal/${r}">Skäl ${r}</a>`).join(" ")}</div>`;
      $("#dCount").textContent = (i + 1) + " / " + m.slides.length;
      $("#dPrev").disabled = i === 0; $("#dNext").disabled = i === m.slides.length - 1;
      $("#dNotesBox").innerHTML = "<b>Manus:</b> " + esc(s.notes); $("#dNotesBox").hidden = !deckState.notes;
      $("#dNotes").setAttribute("aria-pressed", deckState.notes);
      $$("#dots button").forEach((b, j) => b.classList.toggle("on", j === i));
      history.replaceState(null, "", "#/kurs/" + m.id + (i ? "?s=" + i : ""));
      if (!fromAuto && deckState.auto) { deckState.auto = false; tts.stop(); $("#dAuto").textContent = "▶ Spela hela"; }
    };
    const speakSlide = (i, cont) => {
      const s = m.slides[i];
      $("#slide").classList.add("speaking-now");
      tts.play([{ text: s.title + "." }, { text: s.notes }], "Modul " + m.id + " · bild " + (i + 1), () => {
        $("#slide").classList.remove("speaking-now");
        if (cont && deckState.auto && deckState.m === m) { if (i < m.slides.length - 1) { show(i + 1, true); setTimeout(() => speakSlide(i + 1, true), 500); } else { deckState.auto = false; $("#dAuto").textContent = "▶ Spela hela"; } }
      });
    };
    $("#dots").innerHTML = m.slides.map((s, i) => `<button aria-label="Bild ${i + 1}: ${esc(s.title)}" title="${esc(s.title)}"></button>`).join("");
    $$("#dots button").forEach((b, i) => b.onclick = () => show(i));
    $("#dPrev").onclick = () => deckState.i > 0 && show(deckState.i - 1);
    $("#dNext").onclick = () => deckState.i < m.slides.length - 1 && show(deckState.i + 1);
    $("#dSpeak").onclick = () => { deckState.auto = false; $("#dAuto").textContent = "▶ Spela hela"; speakSlide(deckState.i, false); };
    $("#dAuto").onclick = () => {
      if (deckState.auto) { deckState.auto = false; tts.stop(); $("#dAuto").textContent = "▶ Spela hela"; return; }
      deckState.auto = true; $("#dAuto").textContent = "■ Stoppa"; speakSlide(deckState.i, true);
    };
    $("#dNotes").onclick = () => { deckState.notes = !deckState.notes; store.set("notes", deckState.notes); $("#dNotesBox").hidden = !deckState.notes; $("#dNotes").setAttribute("aria-pressed", deckState.notes); };
    $("#dFull").onclick = () => { const d = $("#deck"); if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen(); };
    $("#doneBox").onchange = e => markDone(m.id, e.target.checked);
    $("#quiz").onsubmit = e => {
      e.preventDefault(); let right = 0;
      m.quiz.forEach((qq, i) => {
        const fs = $$("fieldset", e.target)[i]; const sel = $(`input[name=q${i}]:checked`, fs);
        $$("label", fs).forEach((l, j) => { l.classList.remove("right", "wrong"); if (j === qq.a) l.classList.add("right"); else if (sel && +sel.value === j) l.classList.add("wrong"); });
        $(".why", fs).hidden = false; if (sel && +sel.value === qq.a) right++;
      });
      $("#qRes").textContent = `${right} av ${m.quiz.length} rätt.` + (right === m.quiz.length ? " Bra jobbat!" : "");
      if (right === m.quiz.length) { markDone(m.id, true); $("#doneBox").checked = true; }
    };
    show(start, true);
  }

  function treeHtml(cur) {
    return `<input type="search" id="treeFilter" placeholder="Filtrera artiklar …" aria-label="Filtrera artiklar">` +
      D.chapters.map(c => {
        const open = cur && cur.startsWith("a") && ART[+cur.slice(1)] && ART[+cur.slice(1)].chapter === c.id;
        const link = n => `<a href="#/artikel/${n}" data-t="${esc((n + " " + ART[n].title).toLowerCase())}" class="${cur === "a" + n ? "cur" : ""}">${n}. ${esc(ART[n].title)}</a>`;
        let inner = "";
        if (c.sections.length) inner = c.sections.map(s => `<div class="sec">Avsnitt ${s.n}: ${esc(s.title)}</div>` + s.articles.map(link).join("")).join("");
        else inner = c.articles.map(link).join("");
        return `<details ${open ? "open" : ""}><summary>Kapitel ${c.id}. ${esc(c.title)}</summary>${inner}</details>`;
      }).join("") +
      `<details ${cur && cur.startsWith("s") ? "open" : ""}><summary>Skäl 1–115</summary><a href="#/skal" class="${cur === "slist" ? "cur" : ""}">Alla skäl</a></details>` +
      `<details ${cur && cur.startsWith("b") ? "open" : ""}><summary>Bilagor</summary>${D.annexes.map(b => `<a href="#/bilaga/${b.id}" class="${cur === "b" + b.id ? "cur" : ""}">Bilaga ${b.id}. ${esc(b.title)}</a>`).join("")}</details>`;
  }
  function wireTree() {
    const f = $("#treeFilter"); if (!f) return;
    f.oninput = () => { const v = f.value.toLowerCase().trim(); $$(".tree details").forEach(d => { let any = false; $$("a[data-t]", d).forEach(a => { const ok = !v || a.dataset.t.includes(v); a.hidden = !ok; any = any || ok; }); if (v) d.open = any; }); };
    const c = $(".tree a.cur"); if (c) c.scrollIntoView({ block: "center" });
  }
  function navLayout(cur, inner) {
    main.innerHTML = `<div class="nav-layout"><nav class="card tree" aria-label="Förordningens struktur">${treeHtml(cur)}</nav><article class="reader">${inner}</article></div>`;
    wireTree();
  }
  function docToolbar(d, prevHref, nextHref) {
    return `<div class="toolbar">
      <button class="btn primary" data-speak="${d.id}">🔊 Lyssna</button>
      <button class="btn" data-cmp="${d.id}">+ Jämför</button>
      <button class="btn" data-copy="${d.href}">🔗 Kopiera länk</button>
      ${prevHref ? `<a class="btn" href="${prevHref}">← Föregående</a>` : ""}${nextHref ? `<a class="btn" href="${nextHref}">Nästa →</a>` : ""}
    </div>`;
  }
  function viewForordning() {
    navLayout(null, `<div class="kicker">Förordningen</div><h1>${esc(D.meta.title)}</h1>
      <p class="muted">${esc(D.meta.date)} · ${esc(D.meta.oj)} · <a href="${esc(D.meta.eli)}" target="_blank" rel="noopener">ELI-länk</a></p>
      <p>Välj ett kapitel och en artikel i menyn. Hänvisningar till andra artiklar i texten är klickbara, och för varje artikel ser du vilka artiklar den hänvisar till och vilka som hänvisar till den.</p>
      <h2>Kapitel</h2>
      <div class="grid g2">${D.chapters.map(c => `<a class="card" style="text-decoration:none;color:inherit" href="#/artikel/${c.articles[0]}"><div class="kicker">Kapitel ${c.id} · artikel ${c.articles[0]}–${c.articles[c.articles.length - 1]}</div><h3 style="margin:.2em 0">${esc(c.title)}</h3>${c.sections.length ? `<div class="small muted">${c.sections.length} avsnitt</div>` : ""}</a>`).join("")}</div>
      <h2>Ingress</h2><div class="lawtext">${D.meta.preamble.map(p => `<p>${esc(p)}</p>`).join("")}</div>`);
  }
  function viewArtikel(n) {
    const a = ART[+n]; if (!a) return notFound(); const d = doc("a" + a.n);
    const mods = modulesFor(a.n);
    const chips = list => list.length ? list.map(r => typeof r === "number" ? `<a class="chip" href="#/artikel/${r}" title="${esc(ART[r].title)}">Art. ${r}</a>` : `<a class="chip" href="#/bilaga/${r.slice(1)}">Bilaga ${r.slice(1)}</a>`).join(" ") : '<span class="muted small">Inga</span>';
    navLayout("a" + a.n, `<div class="crumbs">${esc(chapterLabel(a))}</div>
      <h1>Artikel ${a.n}<br><span style="font-weight:400">${esc(a.title)}</span></h1>
      ${docToolbar(d, a.n > 1 ? "#/artikel/" + (a.n - 1) : null, a.n < 105 ? "#/artikel/" + (a.n + 1) : null)}
      <div class="lawtext" data-doc="${d.id}">${renderParas(a.paras)}</div>
      <div class="meta-box">
        <div class="card"><h3>Hänvisar till</h3><div class="row">${chips(a.refs)}</div></div>
        <div class="card"><h3>Hänvisas från</h3><div class="row">${chips(a.citedBy)}</div></div>
        ${mods.length ? `<div class="card"><h3>Behandlas i kursen</h3><div class="row">${mods.map(m => `<a class="chip alt" href="#/kurs/${m.id}">Modul ${m.id}: ${esc(m.title)}</a>`).join(" ")}</div></div>` : ""}
      </div>`);
  }
  function viewSkal(n) {
    if (!n) {
      navLayout("slist", `<div class="kicker">Ingressen</div><h1>Skäl 1–115</h1><p class="muted">Skälen förklarar syftet med bestämmelserna och används vid tolkning. De är inte bindande på samma sätt som artiklarna.</p>
        <div class="results">${D.recitals.map(r => `<div class="card result"><h3><a href="#/skal/${r.n}">Skäl ${r.n}</a></h3><div class="snip small">${esc(firstWords(r.paras[0], 34))}</div></div>`).join("")}</div>`);
      return;
    }
    const r = REC[+n]; if (!r) return notFound(); const d = doc("s" + r.n);
    navLayout("s" + r.n, `<div class="crumbs">Ingressen · skäl</div><h1>Skäl ${r.n}</h1>
      ${docToolbar(d, r.n > 1 ? "#/skal/" + (r.n - 1) : null, r.n < 115 ? "#/skal/" + (r.n + 1) : null)}
      <div class="lawtext" data-doc="${d.id}">${renderParas(r.paras)}</div>`);
  }
  function viewBilaga(id) {
    const b = ANN[id]; if (!b) return notFound(); const d = doc("b" + b.id);
    const order = D.annexes.map(x => x.id); const i = order.indexOf(b.id);
    let body;
    if (b.table) {
      body = `<div class="lawtext" data-doc="${d.id}" style="display:none">${renderParas(b.paras)}</div>
        <table class="annex"><thead><tr><th style="width:32%">Kategori av elektroniska hälsodata</th><th>Huvudsakliga egenskaper för elektroniska hälsodata som ingår i kategorin</th></tr></thead><tbody>
        ${b.table.map((r, k) => `<tr><td><b>${k + 1}. ${esc(r.cat)}</b></td><td>${esc(r.desc)}${r.items.length ? `<ol>${r.items.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}</td></tr>`).join("")}</tbody></table>`;
    } else body = `<div class="lawtext" data-doc="${d.id}">${renderParas(b.paras)}</div>`;
    const cited = D.articles.filter(a => a.refs.includes("B" + b.id)).map(a => a.n);
    navLayout("b" + b.id, `<div class="crumbs">Bilagor</div><h1>Bilaga ${b.id}<br><span style="font-weight:400">${esc(b.title)}</span></h1>
      ${docToolbar(d, i > 0 ? "#/bilaga/" + order[i - 1] : null, i < order.length - 1 ? "#/bilaga/" + order[i + 1] : null)}
      ${body}
      <div class="meta-box"><div class="card"><h3>Hänvisas från</h3><div class="row">${cited.map(n => `<a class="chip" href="#/artikel/${n}">Art. ${n}</a>`).join(" ") || '<span class="muted small">Inga</span>'}</div></div></div>`);
  }

  function viewSok(q) {
    const query = q.get("q") || ""; const types = (q.get("t") || "a,s,b,k").split(","); const ch = q.get("ch") || "";
    main.innerHTML = `<div class="kicker">Sök</div><h1>Sök i förordningen och kursen</h1>
      <form class="searchbar" id="sForm" role="search"><input type="search" id="sQ" value="${esc(query)}" placeholder="t.ex. säker behandlingsmiljö, opt-out, &quot;europeiska formatet&quot;" aria-label="Sökord" autofocus><button class="btn primary">Sök</button></form>
      <div class="filters">
        <label><input type="checkbox" value="a" ${types.includes("a") ? "checked" : ""}> Artiklar</label>
        <label><input type="checkbox" value="s" ${types.includes("s") ? "checked" : ""}> Skäl</label>
        <label><input type="checkbox" value="b" ${types.includes("b") ? "checked" : ""}> Bilagor</label>
        <label><input type="checkbox" value="k" ${types.includes("k") ? "checked" : ""}> Kursmaterial</label>
        <label>Kapitel <select id="sCh"><option value="">Alla</option>${D.chapters.map(c => `<option value="${c.id}" ${ch === c.id ? "selected" : ""}>${c.id}. ${esc(c.title)}</option>`).join("")}</select></label>
      </div>
      <p class="small muted">Alla ord måste finnas med. Sökningen hittar även delar av sammansatta ord (”hälsodata” träffar ”hälsodatainnehavare”). Använd citattecken för en exakt fras.</p>
      <div id="sOut"></div>`;
    const go = () => {
      const t = $$(".filters input:checked").map(i => i.value).join(","); const c = $("#sCh").value;
      location.hash = "#/sok?q=" + encodeURIComponent($("#sQ").value) + "&t=" + t + (c ? "&ch=" + c : "");
    };
    $("#sForm").onsubmit = e => { e.preventDefault(); go(); };
    $$(".filters input, #sCh").forEach(i => i.onchange = go);
    const out = $("#sOut");
    if (!query.trim()) {
      out.innerHTML = `<h2>Förslag</h2><div class="row">${["säker behandlingsmiljö", "datatillstånd", "patientöversikt", "motsätta sig", "europeiska formatet", "loggning", "anonymiserade", "sanktionsavgifter", "hälsoapplikation", "MinHälsa@EU"].map(s => `<a class="chip" href="#/sok?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join(" ")}</div>`;
      return;
    }
    const { terms, hits } = search(query, types, ch);
    const gl = K.glossary.filter(g => terms.every(t => (g.term + " " + g.def).toLowerCase().includes(t)));
    const label = { a: "Artikel", s: "Skäl", b: "Bilaga", k: "Kurs" };
    out.innerHTML = (gl.length ? `<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">Begrepp</h3><dl class="gloss" style="margin:0">${gl.map(g => `<dt>${hlTerms(esc(g.term), terms)}</dt><dd>${hlTerms(esc(g.def), terms)} <a class="chip alt" href="#/artikel/${g.ref}">Art. ${g.ref}</a></dd>`).join("")}</dl></div>` : "") +
      `<p><b>${hits.length}</b> träffar${hits.length > 60 ? " – visar de 60 mest relevanta" : ""}.</p>
      <div class="results">${hits.slice(0, 60).map(h => `<div class="card result">
        <h3><span class="typetag">${label[h.d.type]}</span><a href="${h.d.href}">${esc(h.d.label)}</a> <span class="muted" style="font-weight:400">– ${hlTerms(esc(h.d.title), terms)}</span></h3>
        <div class="snip">${snippet(h.d, terms)}</div>
        <div class="row" style="margin-top:8px"><a class="btn" href="${h.d.href}">Öppna</a>${h.d.type !== "k" ? `<button class="btn" data-cmp="${h.d.id}">+ Jämför</button><button class="btn" data-speak="${h.d.id}">🔊</button>` : ""}<span class="small muted">Relevans ${h.score}</span></div>
      </div>`).join("")}</div>`;
  }

  const STOP = new Set("denna detta dessa eller också andra samma sådana sådan sådant enligt avses artikel artikeln artiklarna punkt punkten förordning förordningen ska skall får kunna under genom mellan efter innan inom utan till från medlemsstaterna medlemsstat medlemsstaten kommissionen tillämpliga relevanta respektive gäller gälla vilka vilken vilket fråga avseende samband föreskriva föreskriver föreskrivs synnerhet möjlighet särskilda särskild särskilt fastställa fastställs nödvändiga nödvändigt".split(" "));
  function words(text) { return new Set((text.toLowerCase().match(/[a-zåäöé@-]{6,}/g) || []).filter(w => !STOP.has(w))); }
  function viewJamfor(q) {
    let ids = (q.get("ids") || "").split(",").filter(Boolean).map(x => (doc(x) || {}).id).filter(Boolean);
    if (!ids.length) ids = cmp.slice(); else setCmp(ids);
    const docs = ids.map(doc);
    const common = q.get("c") === "1"; const term = q.get("term") || "";
    let commonWords = [];
    if (docs.length >= 2) { const sets = docs.map(d => words(d.paras.join(" "))); commonWords = [...sets[0]].filter(w => sets.every(s => s.has(w))).sort((a, b) => b.length - a.length); }
    const ov = (() => { if (docs.length < 2) return ""; const s = docs.map(d => words(d.paras.join(" "))); const inter = commonWords.length; const uni = new Set([].concat(...s.map(x => [...x]))).size; return Math.round(100 * inter / Math.max(1, uni)); })();
    const url = (o) => { const p = new URLSearchParams({ ids: ids.join(",") }); if (o.c ?? common) p.set("c", "1"); if (o.term ?? term) p.set("term", o.term ?? term); return "#/jamfor?" + p.toString(); };
    const hl = h => { let r = h; if (common && commonWords.length) r = hlTerms(r, commonWords.slice(0, 80), "common"); if (term) r = hlTerms(r, parseQuery(term)); return r; };
    main.innerHTML = `<div class="kicker">Jämför</div><h1>Jämför artiklar, skäl och bilagor</h1>
      <p class="muted">Lägg upp till tre texter sida vid sida. Skriv till exempel <b>68</b> för artikel 68, <b>s54</b> för skäl 54 eller <b>bII</b> för bilaga II.</p>
      <form class="cmp-tools" id="cAdd"><input type="text" id="cId" placeholder="Lägg till: 68, s54, bII" aria-label="Lägg till text att jämföra">
        <select id="cSel" aria-label="Välj artikel"><option value="">… eller välj artikel</option>${D.articles.map(a => `<option value="a${a.n}">${a.n}. ${esc(a.title.slice(0, 70))}</option>`).join("")}</select>
        <button class="btn primary">Lägg till</button>
        ${ids.length ? `<a class="btn" href="#/jamfor?ids=">Töm</a>` : ""}
      </form>
      ${docs.length >= 2 ? `<div class="cmp-tools">
        <a class="btn ${common ? "primary" : ""}" href="${url({ c: !common })}">${common ? "✓ " : ""}Markera gemensamma begrepp</a>
        <form id="cTerm" class="row"><input type="text" id="cTermQ" value="${esc(term)}" placeholder="Markera ett ord i alla kolumner" aria-label="Markera ord"><button class="btn">Markera</button></form>
        <span class="overlap">Ordöverlapp: ${ov} % · ${commonWords.length} gemensamma begrepp</span>
      </div>` : ""}
      ${docs.length ? `<div class="cmp-cols" style="--n:${docs.length}">${docs.map(d => `<section class="cmp-col">
        <header><div><div class="kicker">${esc(d.type)}${d.art ? " · kapitel " + d.art.chapter : ""}</div><h3><a href="${d.href}">${esc(d.label)}</a></h3><div class="small muted">${esc(d.title)}</div></div>
        <div class="row" style="flex-wrap:nowrap"><button class="btn" data-speak="${d.id}" aria-label="Lyssna">🔊</button><a class="btn" aria-label="Ta bort" href="#/jamfor?ids=${ids.filter(x => x !== d.id).join(",")}">✕</a></div></header>
        <div class="lawtext" data-doc="${d.id}">${d.ann && d.ann.table ? d.ann.paras.map((p, i) => `<p data-i="${i}">${hl(esc(p))}</p>`).join("") : renderParas(d.paras, hl)}</div>
        ${d.art ? `<div class="small muted" style="margin-top:10px">Hänvisar till: ${d.art.refs.map(r => typeof r === "number" ? r : "bilaga " + r.slice(1)).join(", ") || "–"}</div>` : ""}
      </section>`).join("")}</div>` : `<div class="card"><p>Inget valt ännu. Använd <b>+ Jämför</b> i navigatorn eller sökresultaten, eller börja med ett förslag nedan.</p></div>`}
      <h2>Förslag på jämförelser</h2>
      <div class="grid g2">${K.compareSuggestions.map(s => `<a class="card" style="text-decoration:none;color:inherit" href="#/jamfor?ids=a${s.a},a${s.b}&c=1"><b>Artikel ${s.a} och ${s.b}</b><div class="small muted">${esc(s.why)}</div></a>`).join("")}</div>`;
    $("#cAdd").onsubmit = e => {
      e.preventDefault(); const v = $("#cId").value || $("#cSel").value; const d = doc(v);
      if (!d) { toast("Hittade inte ”" + v + "”. Skriv t.ex. 68, s54 eller bII."); return; }
      if (ids.includes(d.id)) return; const n = ids.concat(d.id).slice(-3); location.hash = "#/jamfor?ids=" + n.join(",") + (common ? "&c=1" : "");
    };
    const tf = $("#cTerm"); if (tf) tf.onsubmit = e => { e.preventDefault(); location.hash = url({ term: $("#cTermQ").value }); };
  }

  function viewBegrepp(q) {
    const f = (q.get("f") || "").toLowerCase();
    main.innerHTML = `<div class="kicker">Begrepp</div><h1>Begreppslista</h1><p class="muted">Förenklade förklaringar. Läs alltid definitionen i artikeln.</p>
      <input type="search" id="gF" value="${esc(f)}" placeholder="Filtrera begrepp …" style="padding:10px 12px;border:1px solid var(--line);border-radius:8px;width:100%;max-width:420px;background:var(--paper)" aria-label="Filtrera begrepp">
      <dl class="gloss card" id="gL" style="margin-top:14px"></dl>`;
    const render = () => { const v = $("#gF").value.toLowerCase(); $("#gL").innerHTML = K.glossary.slice().sort((a, b) => a.term.localeCompare(b.term, "sv")).filter(g => !v || (g.term + g.def).toLowerCase().includes(v)).map(g => `<dt>${esc(g.term)}</dt><dd>${esc(g.def)} <a class="chip alt" href="#/artikel/${g.ref}">Art. ${g.ref}</a></dd>`).join("") || "<p>Inga träffar.</p>"; };
    $("#gF").oninput = render; render();
  }

  function viewOm() {
    main.innerHTML = `<div class="kicker">Om verktyget</div><h1>Om kursen och navigatorn</h1>
      <div class="grid g2">
        <div class="card"><h3 style="margin-top:0">Källa</h3><p>${esc(D.meta.title)}, ${esc(D.meta.date)}. ${esc(D.meta.oj)}. <a href="${esc(D.meta.eli)}" target="_blank" rel="noopener">${esc(D.meta.eli)}</a></p>
          <p class="small">Texten har strukturerats automatiskt från den svenska PDF-versionen i EUT. Fotnoter har tagits bort och avstavningar har slagits ihop. Endast den version som publicerats i Europeiska unionens officiella tidning är autentisk. Återanvändning av EU-lagstiftning är tillåten med angivande av källa: © Europeiska unionen, <a href="https://eur-lex.europa.eu" target="_blank" rel="noopener">EUR-Lex</a>.</p></div>
        <div class="card"><h3 style="margin-top:0">Kursmaterialet</h3><p>Moduler, manus, övningar och frågor är pedagogiska sammanfattningar. De är inte juridisk rådgivning. Kontrollera tolkningar mot förordningstexten, kommande genomförandeakter och nationella beslut.</p></div>
        <div class="card"><h3 style="margin-top:0">Uppläsning</h3><p>Uppläsningen använder webbläsarens inbyggda talsyntes (Web Speech API). Vilka svenska röster som finns beror på operativsystem och webbläsare. Finns ingen svensk röst kan du lägga till en via operativsystemets språkinställningar.</p><p class="small">Status: ${tts.ok ? (tts.hasSwedish() ? "svensk röst hittad ✓" : "ingen svensk röst hittad i den här webbläsaren") : "talsyntes stöds inte i den här webbläsaren"}.</p></div>
        <div class="card"><h3 style="margin-top:0">Integritet</h3><p>Sidan har inga spårare och skickar inga data. Kursframsteg, valda jämförelser och röstval sparas bara lokalt i din webbläsare.</p></div>
      </div>
      <footer class="site">Hänvisningar mellan artiklar har tagits fram automatiskt och kan innehålla enstaka fel. Kortkommandon: / = sök, ← → = byt bild, F = helskärm.</footer>`;
  }
  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; const b = $("#doInstall"); if (b) b.hidden = false; });
  window.addEventListener("appinstalled", () => { deferredInstall = null; toast("EHDS-kursen är installerad som app."); });
  function viewApp() {
    const installed = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    main.innerHTML = `<div class="kicker">App</div><h1>Installera EHDS-kursen som app</h1>
      <p class="lead">Kursen kan installeras på dator, surfplatta och mobil. Den får då en egen ikon, öppnas i ett eget fönster och fungerar även utan internet.</p>
      ${installed ? `<div class="notice">✓ Du använder redan den installerade appen.</div>` : `<div class="row" style="margin:14px 0"><button class="btn primary" id="doInstall" ${deferredInstall ? "" : "hidden"}>📲 Installera nu</button></div>`}
      ${location.protocol === "file:" ? `<div class="notice">Installation fungerar bara när sidan öppnas via https, till exempel på GitHub Pages – inte när index.html öppnas som lokal fil.</div>` : ""}
      <div class="grid g2">
        <div class="card"><h3 style="margin-top:0">Dator – Edge och Chrome</h3><ol><li>Klicka på <b>Installera nu</b> ovan, eller på installationsikonen till höger i adressfältet.</li><li>Bekräfta med <b>Installera</b>.</li><li>Appen hamnar på Start-menyn (Windows) eller i Program (Mac).</li></ol></div>
        <div class="card"><h3 style="margin-top:0">Android – Chrome</h3><ol><li>Tryck på <b>Installera nu</b>, eller öppna menyn ⋮.</li><li>Välj <b>Installera app</b> eller <b>Lägg till på startskärmen</b>.</li></ol></div>
        <div class="card"><h3 style="margin-top:0">iPhone och iPad – Safari${ios ? " (din enhet)" : ""}</h3><ol><li>Tryck på dela-knappen <b>⬆︎</b> längst ned.</li><li>Välj <b>Lägg till på hemskärmen</b>.</li><li>Tryck på <b>Lägg till</b>.</li></ol></div>
        <div class="card"><h3 style="margin-top:0">Offline och uppdateringar</h3><p>All text, kursen, sök och jämför fungerar utan nät. Uppläsningen använder enhetens egna röster och fungerar oftast också offline. När kursen uppdateras på GitHub hämtar appen den nya versionen nästa gång du är uppkopplad.</p></div>
      </div>`;
    const b = $("#doInstall");
    if (b) b.onclick = async () => { if (!deferredInstall) return; deferredInstall.prompt(); const r = await deferredInstall.userChoice; deferredInstall = null; b.hidden = true; if (r.outcome === "accepted") toast("Appen installeras."); };
  }
  function notFound() { main.innerHTML = `<h1>Sidan hittades inte</h1><p><a href="#/">Till startsidan</a></p>`; }

  /* ---------- router ---------- */
  function route() {
    if (tts.active && !(deckState && deckState.auto && location.hash.startsWith("#/kurs/" + deckState.m.id))) tts.stop();
    const h = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = h.split("?"); const q = new URLSearchParams(qs || "");
    const p = path.split("/").filter(Boolean);
    const sect = p[0] || "start";
    const navKey = { kurs: "kurs", forordning: "forordning", artikel: "forordning", skal: "forordning", bilaga: "forordning", sok: "sok", jamfor: "jamfor", begrepp: "begrepp", om: "om", app: "app" }[sect] || "start";
    $$(".mainnav a").forEach(a => a.classList.toggle("active", a.dataset.nav === navKey));
    $("#mainnav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false");
    deckState = sect === "kurs" && p[1] ? deckState : null;
    switch (sect) {
      case "kurs": p[1] ? viewModul(p[1], q) : viewKurs(); break;
      case "forordning": viewForordning(); break;
      case "artikel": viewArtikel(p[1]); break;
      case "skal": viewSkal(p[1]); break;
      case "bilaga": viewBilaga(p[1]); break;
      case "sok": viewSok(q); break;
      case "jamfor": viewJamfor(q); break;
      case "begrepp": viewBegrepp(q); break;
      case "om": viewOm(); break;
      case "app": viewApp(); break;
      default: viewStart();
    }
    const titles = { kurs: "Kursen", forordning: "Förordningen", artikel: "Artikel " + (p[1] || ""), skal: "Skäl " + (p[1] || ""), bilaga: "Bilaga " + (p[1] || ""), sok: "Sök", jamfor: "Jämför", begrepp: "Begrepp", om: "Om", app: "Installera app" };
    document.title = (titles[sect] ? titles[sect] + " – " : "") + "EHDS – kurs och navigator";
    if (!(sect === "kurs" && p[1] && q.get("s"))) window.scrollTo(0, 0);
  }

  /* ---------- globala händelser ---------- */
  document.addEventListener("click", e => {
    const sp = e.target.closest("[data-speak]"); if (sp) { const d = doc(sp.dataset.speak); if (d) speakDoc(d); return; }
    const c = e.target.closest("[data-cmp]"); if (c) { addCmp(c.dataset.cmp); return; }
    const cp = e.target.closest("[data-copy]"); if (cp) { const u = location.href.split("#")[0] + cp.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast("Länken är kopierad."), () => toast(u)); return; }
  });
  document.addEventListener("keydown", e => {
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "/") { e.preventDefault(); location.hash = "#/sok"; return; }
    if (deckState) {
      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && document.fullscreenElement)) { e.preventDefault(); $("#dNext").click(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); $("#dPrev").click(); }
      if (e.key === "f" || e.key === "F") $("#dFull").click();
    }
  });
  $("#menuBtn").onclick = () => { const o = $("#mainnav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); };
  window.addEventListener("hashchange", route);
  tts.init(); setCmp(cmp); route();
})();

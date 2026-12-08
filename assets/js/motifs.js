/* Motif animasi latar untuk slide lirik, dipilih dari makna kata dalam lirik.
   Bisa dipaksa manual dengan menulis #nama di label, contoh: [Reff #ombak]
   Nama motif: bintang, surga, bumi, mahkota, salib, ombak, sorak, turun, menara, hati, polos */
(function () {
  "use strict";

  // urutan = prioritas bila skor sama; kata kunci dicocokkan pada huruf kecil
  const RULES = [
    ["ombak", ["gunung", "laut", "bergelora", "samudra", "ombak"]],
    ["salib", ["mati", "bangkit", "salib", "darah", "penebus"]],
    ["turun", ["turun ke bumi", "menjadi manusia", "jadi manusia", "jadi sama dengan manusia", "firman"]],
    ["menara", ["menara", "pelindung", "kekuatan", "penghibur", "benteng", "perisai"]],
    ["bumi", ["pulau", "benua", "dunia", "bumi", "semesta", "bangsa"]],
    ["mahkota", ["raja", "panglima", "almasih", "mulia", "kuasa"]],
    ["sorak", ["sorak", "serukan", "hei", "rayakan", "bahagia", "sukacita", "bersuka", "glory"]],
    ["bintang", ["lahir", "terang", "bintang", "ilahi", "damai", "putra tunggal"]],
    ["surga", ["surga", "sorga", "gloria", "excelsis", "tent'ra", "laskar", "kudus", "puji", "sembah", "khalik"]],
    ["hati", ["kasih", "kasihi", "hati", "sobat", "janji"]]
  ];

  function pick(lines, label) {
    const forced = (label || "").match(/#([a-z-]+)/i);
    if (forced) return forced[1].toLowerCase();
    const text = " " + lines.join(" ").toLowerCase() + " ";
    let best = "surga", bestScore = 0;
    RULES.forEach(([name, keys], idx) => {
      let score = 0;
      keys.forEach(k => {
        const re = new RegExp("(^|[^a-z'])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z])", "g");
        score += (text.match(re) || []).length;
      });
      // sedikit bobot untuk aturan yang lebih spesifik (lebih atas)
      const weighted = score ? score + (RULES.length - idx) * 0.01 : 0;
      if (weighted > bestScore) { bestScore = weighted; best = name; }
    });
    return best;
  }

  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const rnd = i => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1; // acak tapi tetap

  const STAR8 = (cx, cy, R, r) => {
    const p = [];
    for (let k = 0; k < 16; k++) { const a = -Math.PI / 2 + k * Math.PI / 8, q = k % 2 ? r : (k % 4 ? R * .62 : R); p.push((cx + q * Math.cos(a)).toFixed(1) + "," + (cy + q * Math.sin(a)).toFixed(1)); }
    return p.join(" ");
  };

  const SCENES = {
    polos: () => "",

    // Bintang Betlehem: bintang bersinar, sinar berputar, berkas cahaya turun
    bintang: () => `
      <div class="m-beam"></div>
      <div class="m-sunrays" style="left:960px;top:200px"></div>
      <div class="m-glow" style="left:960px;top:200px;--s:420px"></div>
      <svg class="m-star" viewBox="0 0 1920 1080"><polygon points="${STAR8(960, 200, 80, 16)}"/></svg>
      ${rep(16, i => `<i class="m-twinkle" style="left:${(rnd(i) * 1800 + 60) | 0}px;top:${(rnd(i + 40) * 520 + 30) | 0}px;--dl:${(rnd(i + 9) * 3).toFixed(2)}s;--sz:${(6 + rnd(i + 3) * 10) | 0}px"></i>`)}`,

    // Surga: sinar dari atas, awan berarak, kilau naik
    surga: () => `
      <div class="m-heaven"></div>
      ${rep(5, i => `<i class="m-cloud" style="top:${780 + (i % 3) * 70}px;--w:${520 + i * 90}px;--dl:${-i * 7}s;--t:${38 + i * 6}s"></i>`)}
      ${rep(24, i => `<i class="m-rise" style="left:${(rnd(i) * 1880 + 20) | 0}px;--dl:${(rnd(i + 5) * 8).toFixed(2)}s;--t:${(7 + rnd(i + 2) * 6).toFixed(1)}s;--sz:${(4 + rnd(i + 7) * 7) | 0}px"></i>`)}`,

    // Bumi: bola dunia berputar di bawah layar
    bumi: () => `
      <div class="m-glow" style="left:960px;top:1150px;--s:1300px;opacity:.55"></div>
      <svg class="m-globe" viewBox="-500 -500 1000 1000" style="left:460px;top:640px;width:1000px;height:1000px">
        <circle r="470" class="g-edge"/>
        ${rep(5, i => { const f = (i - 2) * Math.PI / 7, rx = 470 * Math.cos(f); return `<ellipse cy="${(-470 * Math.sin(f)) | 0}" rx="${rx | 0}" ry="${(rx * .14) | 0}" class="g-lat"/>`; })}
        ${rep(8, i => `<ellipse rx="470" ry="470" class="g-mer" style="--dl:${(-i * 2.5).toFixed(1)}s"/>`)}
        ${rep(14, i => `<circle r="${(5 + rnd(i) * 6) | 0}" cx="${((rnd(i + 1) - .5) * 760) | 0}" cy="${(-rnd(i + 2) * 380) | 0}" class="g-city" style="--dl:${(rnd(i + 3) * 3).toFixed(2)}s"/>`)}
      </svg>
      ${rep(6, i => `<i class="m-orbit" style="--dl:${(-i * 2).toFixed(1)}s"></i>`)}`,

    // Mahkota: digambar garis demi garis, permata berkilau
    mahkota: () => `
      <div class="m-glow" style="left:960px;top:540px;--s:900px;opacity:.5"></div>
      <div class="m-sunrays" style="left:960px;top:560px;opacity:.45"></div>
      <svg class="m-crown" viewBox="0 0 1920 1080">
        <path class="c-line" d="M620 780 L570 330 L780 520 L960 250 L1140 520 L1350 330 L1300 780 Z"/>
        <path class="c-line c-band" d="M620 780 L1300 780 L1285 860 L635 860 Z"/>
        <circle class="c-gem" cx="570" cy="330" r="20" style="--dl:2.2s"/><circle class="c-gem" cx="960" cy="250" r="26" style="--dl:2.4s"/>
        <circle class="c-gem" cx="1350" cy="330" r="20" style="--dl:2.6s"/>
      </svg>`,

    // Salib & matahari terbit (mati dan bangkit)
    salib: () => `
      <div class="m-sunrise"></div>
      <div class="m-sunrays slow" style="left:960px;top:1040px;width:2200px;height:2200px;opacity:.55"></div>
      <svg class="m-cross" viewBox="0 0 1920 1080">
        <path d="M0 1080 Q 960 860 1920 1080 Z" class="x-hill"/>
        <rect x="946" y="800" width="28" height="180" rx="4" class="x-wood"/><rect x="892" y="838" width="136" height="24" rx="4" class="x-wood"/>
      </svg>`,

    // Gunung tunduk, laut bergelora
    ombak: () => `
      <svg class="m-mount" viewBox="0 0 1920 1080" preserveAspectRatio="none">
        <polygon class="mt1" points="0,1080 0,760 240,600 430,720 640,540 900,760 1100,620 1320,780 1540,580 1760,720 1920,640 1920,1080"/>
        <polygon class="mt2" points="0,1080 0,860 300,720 520,840 780,700 1040,860 1280,730 1560,850 1800,740 1920,800 1920,1080"/>
      </svg>
      ${rep(3, i => `<svg class="m-wave w${i}" viewBox="0 0 3840 200" preserveAspectRatio="none"><path d="${(() => { let d = "M0 100"; for (let x = 0; x < 3840; x += 240) d += ` Q ${x + 60} ${40 + i * 10} ${x + 120} 100 T ${x + 240} 100`; return d + " L3840 200 L0 200 Z"; })()}"/></svg>`)}`,

    // Sorak-sorai: konfeti dan letupan cahaya
    sorak: () => `
      ${rep(3, i => `<i class="m-burst" style="left:${[420, 1500, 960][i]}px;top:${[300, 260, 860][i]}px;--dl:${i * 1.1}s"></i>`)}
      ${rep(46, i => `<i class="m-confetti c${i % 4}" style="left:${(rnd(i) * 1900) | 0}px;--dl:${(rnd(i + 11) * 6).toFixed(2)}s;--t:${(5 + rnd(i + 4) * 4).toFixed(1)}s;--r:${(rnd(i + 8) * 720 - 360) | 0}deg;--x:${((rnd(i + 6) - .5) * 260) | 0}px"></i>`)}`,

    // Firman turun ke bumi: berkas cahaya dari atas sampai cakrawala
    turun: () => `
      <div class="m-descend"></div>
      <div class="m-horizon"></div>
      ${rep(14, i => `<i class="m-fall" style="left:${(930 + (rnd(i) - .5) * 120) | 0}px;--dl:${(rnd(i + 1) * 4).toFixed(2)}s;--t:${(3 + rnd(i + 2) * 2.5).toFixed(1)}s"></i>`)}
      <div class="m-glow" style="left:960px;top:1010px;--s:900px;opacity:.6"></div>`,

    // Menara kekuatan / pelindung: perisai bercahaya dengan riak
    menara: () => `
      <svg class="m-shield" viewBox="0 0 1920 1080">
        <path d="M960 150 L1260 250 L1240 560 Q1220 790 960 930 Q700 790 680 560 L660 250 Z"/>
        <path class="inner" d="M960 210 L1200 290 L1185 560 Q1170 750 960 865 Q750 750 735 560 L720 290 Z"/>
      </svg>
      ${rep(3, i => `<i class="m-ripple" style="--dl:${i * 1.4}s"></i>`)}`,

    // Kasih: hati berdenyut dan hati kecil melayang
    hati: () => `
      <svg class="m-heart" viewBox="0 0 1920 1080"><path d="M960 930 C 600 700 560 460 680 340 C 790 230 920 270 960 380 C 1000 270 1130 230 1240 340 C 1360 460 1320 700 960 930 Z"/></svg>
      ${rep(14, i => `<svg class="m-mini-heart" viewBox="0 0 24 24" style="left:${(rnd(i) * 1860 + 20) | 0}px;--dl:${(rnd(i + 3) * 8).toFixed(2)}s;--t:${(8 + rnd(i + 1) * 5).toFixed(1)}s;--sz:${(22 + rnd(i + 5) * 26) | 0}px"><path d="M12 21s-7.5-4.6-9.3-9.3A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.3 4.6C19.5 16.4 12 21 12 21z"/></svg>`)}`
  };

  function html(name) {
    const f = SCENES[name] || SCENES.surga;
    return `<div class="motif m-${name}" aria-hidden="true">${f()}</div>`;
  }

  window.MOTIF = { pick, html, names: Object.keys(SCENES) };
})();

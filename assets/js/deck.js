/* Mesin presentasi Natal Dosen & Tendik ITERA 2026
   Dipakai bersama oleh index.html (layar proyektor) dan presenter.html. */
(function () {
  "use strict";
  const A = window.ACARA;
  const W = 1920, H = 1080;

  /* ---------------- helpers ---------------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const jam = t => (t || "").replace(":", ".");
  const an = (anim, d, extra, css) => `class="a${extra ? " " + extra : ""}" data-a="${anim}" style="--d:${d}s${css ? ";" + css : ""}"`;
  const chars = (text, d) => [...String(text)].map((c, i) => `<span class="ch" style="--i:${i};--d:${d}s">${esc(c)}</span>`).join("");
  const words = (text, d) => String(text).split(/\s+/).map((w, i) => `<span class="w" style="--i:${i};--d:${d}s">${esc(w)}</span>`).join("");

  /* ---------------- pohon logo (SVG) ---------------- */
  const ROWS = ["L", "MD", "DLM", "LMDL", "MDLMD", "DLMDLR"];
  const COL = { L: "#d4b660", M: "#bf9f44", D: "#9e7f2f", R: "#d7262b", K: "#5b4524" };
  function tree(d = 0, cls = "") {
    let i = 0, out = "";
    ROWS.forEach((row, r) => {
      [...row].forEach((c, k) => {
        const x = 300 - row.length * 50 + k * 100 + 8, y = 250 + r * 100;
        out += `<rect class="blk${c === "R" ? " red" : ""}" style="--i:${i++}" x="${x}" y="${y}" width="84" height="84" rx="18" fill="${COL[c]}"/>`;
      });
    });
    out += `<rect class="blk" style="--i:${i++}" x="258" y="850" width="84" height="92" rx="18" fill="${COL.K}"/>`;
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const R = k % 2 ? 30 : 74, a = -Math.PI / 2 + k * Math.PI / 5;
      pts.push((300 + R * Math.cos(a)).toFixed(1) + "," + (122 + R * Math.sin(a)).toFixed(1));
    }
    return `<svg class="tree ${cls}" viewBox="0 0 600 960" style="--d:${d}s" aria-hidden="true">
      <circle class="halo" cx="300" cy="122" r="118" fill="rgba(243,232,200,.10)"/>
      <circle cx="300" cy="122" r="92" fill="rgba(243,232,200,.14)"/>
      <polygon class="star" points="${pts.join(" ")}" fill="#d9b84f"/>${out}</svg>`;
  }

  /* ---------------- lirik ---------------- */
  function parseLyrics(txt) {
    if (!txt || !txt.trim()) return [];
    const out = [];
    txt.replace(/\r/g, "").trim().split(/\n[ \t]*\n/).forEach(block => {
      let lines = block.split("\n").map(l => l.trim()).filter(Boolean);
      let label = "";
      const m = lines[0] && lines[0].match(/^\[(.+)\]$/);
      if (m) { label = m[1]; lines.shift(); }
      if (!lines.length) return;
      if (lines.length <= 5) { out.push({ label, lines }); return; }
      const n = Math.ceil(lines.length / 4), per = Math.ceil(lines.length / n);
      for (let k = 0; k < lines.length; k += per) out.push({ label, lines: lines.slice(k, k + per) });
    });
    return out;
  }
  function lyricSize(lines) {
    const maxLen = Math.max(...lines.map(l => l.length));
    // baris yang sangat panjang dibiarkan membungkus; huruf tidak dikecilkan di bawah 64px
    const byW = 1790 / (maxLen * 0.56), byH = 780 / (lines.length * 1.18 * 1.32);
    return Math.round(Math.min(100, byH, Math.max(56, byW)));
  }

  /* ---------------- daftar slide ---------------- */
  function build() {
    const S = [];
    const P = Object.assign({}, A.petugas);
    const PA = A.praAcara || {};
    const SHOW = Object.assign({ jam: false, namaPelayan: false, creditPelayan: false }, A.tampilkan);
    if (!SHOW.namaPelayan) ["wl", "firman", "mc"].forEach(k => { P[k] = ""; });
    const push = o => S.push(Object.assign({ steps: 0, tone: "", fx: "dust", notes: "" }, o));

    push({ type: "flyer", seg: -1, loop: true, dur: 14, name: "Flyer · Selamat Datang", fx: "festive",
      notes: "Flyer ucapan selamat datang. Slide pra-acara berputar otomatis; tekan \"Mulai Ibadah\" untuk masuk ke rundown." });
    push({ type: "standby", seg: -1, loop: true, dur: 12, name: "Pra-acara · hitung mundur", fx: "festive",
      notes: "Tampilkan sebelum ibadah dimulai. Hitung mundur menuju pukul " + jam(A.pukulMulai) + " WIB." });
    push({ type: "cover", seg: -1, loop: true, dur: 11, name: "Judul acara", fx: "festive", notes: "Slide pembuka / judul acara." });
    push({ type: "ayat", seg: -1, loop: true, dur: 13, name: "Ayat tema · " + A.ayat.ref, fx: "holy", tone: "rays", notes: "Ayat tema: " + A.ayat.ref });
    if ((PA.info || []).length) push({ type: "info", seg: -1, loop: true, dur: 11, name: "Info sebelum ibadah", fx: "dust", notes: "Pengumuman singkat sebelum ibadah." });

    const pushSongs = (it, base, time, eyebrow) => {
      const songs = (it.lagu || []).map(id => Object.assign({ id }, A.lagu[id]));
      push(Object.assign({}, base, { type: "song", name: "Judul lagu · " + songs.map(s => s.judul).join(" / "), fx: "dust", tone: "wine",
        d: { songs, time, eyebrow } }));
      songs.forEach(song => {
        const parts = parseLyrics(song.lirik);
        if (!parts.length) {
          push(Object.assign({}, base, { type: "lirik", name: "Lirik · " + song.judul + " (BELUM DIISI)", fx: "calm", tone: "calm", empty: true,
            notes: "⚠ Lirik \"" + song.judul + "\" belum diisi di content.js.", d: { song, part: { label: "", lines: [] }, k: 0, n: 1 } }));
          return;
        }
        parts.forEach((part, k) => push(Object.assign({}, base, {
          type: "lirik", fx: "calm", tone: "calm", lyric: part.lines,
          motif: window.MOTIF ? window.MOTIF.pick(part.lines, part.label) : "",
          name: `Lirik · ${song.judul}${part.label ? " · " + part.label.replace(/#[a-z-]+/gi, "").trim() : ""} (${k + 1}/${parts.length})`,
          notes: it.ket, d: { song, part, k, n: parts.length } })));
      });
    };

    A.rundown.forEach((it, r) => {
      const base = { seg: r, notes: it.ket };
      const time = SHOW.jam ? `${jam(it.mulai)} – ${jam(it.selesai)}` : "";
      switch (it.jenis) {
        case "pembukaan":
          push(Object.assign({}, base, { type: "sec", name: "Selamat Datang", fx: "festive",
            d: { eyebrow: it.sesi, time, big: "Selamat Datang", sub: "Dosen, Tendik & tamu undangan", whoLabel: "Worship Leader", who: P.wl } }));
          push(Object.assign({}, base, { type: "sec", name: "Doa Pembuka", fx: "holy", tone: "holy",
            d: { eyebrow: it.sesi, time, big: "Doa Pembuka", sub: "Mari kita tenangkan hati di hadapan Tuhan", whoLabel: "Dipimpin oleh", who: P.wl } }));
          break;
        case "pujian":
        case "doa": {
          if (it.jenis === "doa") {
            push(Object.assign({}, base, { type: "sec", name: "Doa Syafaat", fx: "holy", tone: "holy",
              d: { eyebrow: it.sesi, time, big: "Doa Syafaat", sub: "Bagi bangsa, ITERA, keluarga, dan sesama" } }));
            push(Object.assign({}, base, { type: "sec", name: "Doa Berkat", fx: "holy", tone: "holy",
              d: { eyebrow: it.sesi, time, big: "Doa Berkat", sub: "Terimalah berkat Tuhan", whoLabel: "Pembawa Firman", who: P.firman } }));
          }
          pushSongs(it, base, time, it.jenis === "doa" ? "Doksologi" : it.kegiatan);
          break;
        }
        case "lilin":
          push(Object.assign({}, base, { type: "lilin", name: "Penyalaan Lilin", fx: "ember", tone: "dark", steps: A.jumlahLilin || 5, d: { time } }));
          if ((it.lagu || []).length) pushSongs(it, base, time, it.kegiatan);
          break;
        case "firman":
          push(Object.assign({}, base, { type: "firman", name: "Firman Tuhan", fx: "holy", tone: "rays", d: { time, who: P.firman } }));
          break;
        case "mc":
          push(Object.assign({}, base, { type: "sec", name: "Ramah Tamah", fx: "festive",
            d: { eyebrow: "Sesi Kedua", time, big: "Ramah Tamah", sub: "Bersukacita bersama dalam kasih Natal", whoLabel: "Master of Ceremony", who: P.mc } }));
          break;
        case "sambutan":
          push(Object.assign({}, base, { type: "speaker", name: it.kegiatan, fx: "dust",
            d: { time, role: it.kegiatan.replace(/^Kata Sambutan\s*/i, ""), who: P[it.peran] || "" } }));
          break;
        case "makan":
          push(Object.assign({}, base, { type: "sec", name: "Makan Malam Bersama", fx: "festive",
            d: { eyebrow: it.sesi, time, big: "Makan Malam Bersama", sub: "Silakan menikmati hidangan dengan tertib. Selamat bersekutu!" } }));
          break;
        case "foto":
          push(Object.assign({}, base, { type: "foto", name: "Foto Bersama (tekan lanjut = hitung mundur)", fx: "festive", steps: 1, d: { time } }));
          push(Object.assign({}, base, { type: "end", name: "Selamat Natal (penutup)", fx: "fire", notes: "Slide penutup dengan kembang api." }));
          if (SHOW.creditPelayan) push(Object.assign({}, base, { type: "credits", name: "Tim Pelayan (credit roll)", fx: "festive", notes: "Daftar Tim Pelayan bergulir otomatis." }));
          break;
      }
    });
    return S;
  }

  /* ---------------- renderer per jenis slide ---------------- */
  const MIC = `<svg viewBox="0 0 24 24" fill="none" stroke="#f3dc93" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/></svg>`;
  const ICON = {
    kursi: '<path d="M7 11V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V11"/><path d="M5 11h14v3.5H5z"/><path d="M6.5 14.5V21M17.5 14.5V21"/>',
    hp: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/><path d="M3 3l18 18" stroke="#d7262b"/>',
    hati: '<path d="M12 20.5s-7.5-4.6-9.3-9.3A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.3 4.6c-1.8 4.7-9.3 9.3-9.3 9.3z"/>',
    jam: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    lokasi: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>'
  };
  const icon = (k, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ICON.hati}</svg>`;

  const R = {
    flyer: () => {
      const PA = A.praAcara || {};
      const facts = [["jam", "Pukul " + jam(A.pukulMulai) + " WIB"], A.tanggal && ["kalender", A.tanggal], A.tempat && ["lokasi", A.tempat]].filter(Boolean);
      return `
      <div class="card-wrap a" data-a="flip" style="--d:.2s">
        <div class="card">
          <i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>
          <img src="assets/logo-natal-itera-2026.png" alt="Logo Natal ITERA 2026">
          <div class="card-theme">“${esc(A.tema)}”</div>
          <div class="card-ref">${esc(A.ayat.ref)}</div>
          <span class="sheen"></span>
        </div>
      </div>
      <div class="txt">
        <div ${an("left", 0.6, "eyebrow")}>Ibadah Natal ${esc(A.tahun)}</div>
        <div class="welcome"><span class="l1">${chars("Selamat", 0.9)}</span><span ${an("blur", 1.5, "l2")}><span class="shine">Datang</span></span></div>
        <div ${an("line", 2.0, "rule")}></div>
        <div ${an("up", 2.2, "greet")}>${esc(PA.sapaan || "Bapak & Ibu sekalian")}</div>
        <div ${an("up", 2.45, "sub")}>Kristen Protestan · ITERA</div>
        <div class="facts">${facts.map(([k, t], i) => `<span ${an("up", 2.8 + i * 0.15, "chip")}>${icon(k)}${esc(t)}</span>`).join("")}</div>
        <div ${an("fade", 3.4, "hint")}><span class="dot"></span>Silakan mengambil tempat, ibadah akan segera dimulai</div>
      </div>`;
    },

    info: () => {
      const list = (A.praAcara && A.praAcara.info) || [];
      return `
      <div style="width:110px;margin-bottom:34px">${tree(0)}</div>
      <div ${an("track", 0.4, "eyebrow")}>Sebelum ibadah dimulai</div>
      <div class="h2" style="margin-top:26px">${chars("Mari bersiap bersama", 0.8)}</div>
      <div class="cards">${list.map((it, i) => `
        <div ${an("pop", 1.6 + i * 0.25, "icard")}>
          <div class="ib" style="--k:${i}">${icon(it.ikon)}</div>
          <div class="num">${String(i + 1).padStart(2, "0")}</div>
          <p>${esc(it.teks)}</p>
        </div>`).join("")}</div>`;
    },

    standby: () => `
      <div style="width:150px;margin-bottom:34px">${tree(0)}</div>
      <div ${an("track", 1.2, "eyebrow")}>${esc(A.judul)} ITERA ${esc(A.tahun)}</div>
      <div class="h2" style="margin-top:34px">${chars("Ibadah akan segera dimulai", 1.6)}</div>
      <div ${an("line", 2.6, "rule")}></div>
      <div ${an("up", 2.8, "kicker")}>Dimulai pukul ${jam(A.pukulMulai)} WIB</div>
      <div ${an("zoom", 3.0, "clock js-cd")}>--:--</div>
      ${A.tanggal || A.tempat ? `<div ${an("up", 3.3, "meta", "margin-top:30px")}>${esc([A.tanggal, A.tempat].filter(Boolean).join(" · "))}</div>` : ""}`,

    cover: () => `
      ${tree(0.2)}
      <div class="txt">
        <div ${an("left", 0.6, "eyebrow")}>${esc(A.judul)}</div>
        <div class="natal" style="margin-top:26px">${chars("NATAL", 1.0)}</div>
        <div ${an("track", 1.6, "yr")}>${esc(A.tahun)}</div>
        <div ${an("line", 2.3, "rule", "margin:40px 0 0;width:300px")}></div>
        <div ${an("blur", 2.6, "theme")}><span class="shine">“${esc(A.tema)}”</span></div>
        <div ${an("up", 3.2, "", "margin-top:48px;display:flex;gap:36px;align-items:center")}>
          <span class="chip">${esc(A.ayat.ref)}</span><span class="meta" style="letter-spacing:.18em;text-transform:uppercase;font-size:24px">${esc(A.instansi)}</span></div>
      </div>`,

    ayat: () => `
      <div ${an("zoom", 0.2, "mark")}>“</div>
      <div class="q" style="--d:.6s">${words(A.ayat.teks, 0.6)}</div>
      <div ${an("line", 3.2, "rule", "margin-top:56px")}></div>
      <div ${an("up", 3.4, "ref", "margin-top:0")}>${esc(A.ayat.ref)}</div>`,

    sec: s => {
      const d = s.d;
      return `
      ${d.time ? `<div ${an("right", 0.3, "time chip")}><span class="dot"></span>${esc(d.time)}</div>` : ""}
      <div style="width:110px;margin-bottom:40px">${tree(0)}</div>
      <div ${an("track", 0.5, "eyebrow")}>${esc(d.eyebrow)}</div>
      <div class="big" style="margin-top:30px">${chars(d.big, 0.9)}</div>
      <div ${an("line", 1.8, "rule")}></div>
      <div ${an("up", 2.0, "lead")}>${esc(d.sub)}</div>
      ${d.who ? `<div ${an("up", 2.4, "who meta")}>${esc(d.whoLabel)}<b>${esc(d.who)}</b></div>` : ""}`;
    },

    song: s => {
      const d = s.d, [first, ...rest] = d.songs;
      const notes = Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 7.3 + 3) % 100}%;--dl:${(i * 0.83) % 9}s;--t:${8 + (i % 5)}s;--s:${40 + (i * 13) % 50}px">${i % 3 ? "♪" : "♫"}</i>`).join("");
      return `
      <div class="notes-float">${notes}</div>
      <div ${an("pop", 0.2, "eq")}>${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
      <div ${an("track", 0.5, "eyebrow")}>${esc(d.eyebrow)}${d.time ? " · " + esc(d.time) : ""}</div>
      <div class="h1" style="margin-top:34px">${chars(first ? first.judul : "", 0.9)}</div>
      ${rest.length ? `<div ${an("blur", 1.9, "medley")}><span>medley</span> ${rest.map(r => esc(r.judul)).join(", ")}</div>` : ""}
      <div ${an("line", 2.2, "rule")}></div>
      <div ${an("up", 2.4, "meta")}>${esc([first && first.keterangan && first.keterangan !== "Medley" ? first.keterangan : "", "Mari memuji Tuhan bersama"].filter(Boolean).join(" · "))}</div>`;
    },

    lirik: s => {
      const d = s.d;
      const dots = d.n > 1 ? `<span class="pager">${Array.from({ length: d.n }, (_, i) => `<i class="${i === d.k ? "cur" : ""}"></i>`).join("")}</span>` : "";
      if (s.empty) return `
        <div class="lines a" data-a="blur" style="--d:.2s">Lirik “${esc(d.song.judul)}” belum diisi</div>
        <div class="foot"><b>${esc(d.song.judul)}</b></div>`;
      const size = lyricSize(d.part.lines);
      const label = d.part.label.replace(/#[a-z-]+/gi, "").trim();
      return `
        ${window.MOTIF ? window.MOTIF.html(s.motif) : ""}
        ${label ? `<div ${an("down", 0.1, "label")}>${esc(label)}</div>` : ""}
        <div class="lines" style="font-size:${size}px">${d.part.lines.map((l, i) => `<div ${an("lyric", 0.15 + i * 0.11)}>${esc(l)}</div>`).join("")}</div>
        <div ${an("fade", 0.4, "foot")}><b>${esc(d.song.judul)}</b>${dots}</div>
        <div class="mini-tree">${tree(0)}</div>`;
    },

    lilin: s => {
      const n = s.steps;
      return `
      <div ${an("track", 0.3, "eyebrow")}>Penyalaan Lilin${s.d.time ? " · " + esc(s.d.time) : ""}</div>
      <div class="h1" style="margin-top:30px">${chars("Terang di Tengah Kita", 0.7)}</div>
      <div ${an("blur", 1.6, "lead", "font-family:var(--serif);font-style:italic;font-size:36px;max-width:1300px;color:var(--muted);margin-top:24px")}>“Terang itu bercahaya di dalam kegelapan dan kegelapan itu tidak menguasainya.” — Yohanes 1:5</div>
      <div class="row">${Array.from({ length: n }, (_, i) => `<div ${an("up", 1.8 + i * 0.15, "candle")}><span class="glow"></span><span class="flame"></span><span class="wick"></span><span class="wax"></span></div>`).join("")}</div>`;
    },

    firman: s => `
      ${s.d.time ? `<div ${an("right", 0.3, "chip", "position:absolute;right:120px;top:90px")}><span class="dot"></span>${esc(s.d.time)}</div>` : ""}
      <div ${an("track", 0.4, "eyebrow")}>Firman Tuhan</div>
      <div class="h1" style="margin-top:34px"><span ${an("blur", 0.9)}><span class="shine">${esc(A.tema)}</span></span></div>
      <div class="bible">${words("“" + A.ayat.teks + "”", 1.6)}</div>
      <div ${an("up", 3.6, "ref", "font:600 30px/1 var(--sans);letter-spacing:.3em;color:var(--gold);margin-top:34px")}>${esc(A.ayat.ref.toUpperCase())}</div>
      <div ${an("line", 3.8, "rule")}></div>
      ${s.d.who ? `<div ${an("up", 4.0, "meta")}>Pembawa Firman<b style="display:block;font:600 44px/1.3 var(--serif);color:var(--gold-hi);margin-top:12px">${esc(s.d.who)}</b></div>` : ""}`,

    speaker: s => `
      ${s.d.time ? `<div ${an("right", 0.3, "chip", "position:absolute;right:120px;top:90px")}><span class="dot"></span>${esc(s.d.time)}</div>` : ""}
      <div ${an("pop", 0.2, "mic")}>${MIC}</div>
      <div ${an("track", 0.6, "eyebrow")}>Kata Sambutan</div>
      <div class="big" style="margin-top:30px;font-size:${s.d.role.length > 16 ? 120 : 150}px">${chars(s.d.role, 1.0)}</div>
      <div ${an("line", 2.0, "rule")}></div>
      ${s.d.who ? `<div ${an("up", 2.2, "lead", "font-family:var(--serif);font-size:52px;color:var(--gold-hi)")}>${esc(s.d.who)}</div>`
                : `<div ${an("up", 2.2, "lead", "color:var(--muted)")}>${esc(A.instansi)}</div>`}`,

    foto: s => `
      <div class="frame"><i></i><i></i><i></i><i></i></div>
      <div class="rec a" data-a="fade" style="--d:.5s"><span class="dot"></span>REC · FOTO BERSAMA</div>
      <div class="content">
        <div ${an("track", 0.4, "eyebrow")}>${esc(s.d.time || "Momen Natal " + A.tahun)}</div>
        <div class="big" style="margin-top:30px">${chars("Foto Bersama", 0.8)}</div>
        <div ${an("line", 1.8, "rule")}></div>
        <div ${an("up", 2.0, "lead")}>Mari berkumpul ke depan. Senyum terbaik untuk Natal ${esc(A.tahun)}!</div>
      </div>
      <div class="cd"><span>3</span><span>2</span><span>1</span></div>
      <div class="flash"></div>`,

    end: () => `
      <div style="width:170px;margin-bottom:30px">${tree(0)}</div>
      <div class="h1"><span ${an("blur", 1.6)}><span class="shine">Selamat Natal ${esc(A.tahun)}</span></span></div>
      <div ${an("up", 2.4, "ny")}>& Tahun Baru ${Number(A.tahun) + 1}</div>
      <div ${an("line", 2.9, "rule")}></div>
      <div ${an("up", 3.1, "lead", "font-family:var(--serif);font-style:italic")}>“${esc(A.tema)}”</div>
      <div ${an("up", 3.4, "meta", "margin-top:22px;letter-spacing:.2em;text-transform:uppercase;font-size:24px")}>Kristen Protestan · ${esc(A.instansi)}</div>`,

    credits: () => `
      <div class="roll">
        <div style="width:130px">${tree(0)}</div>
        <div class="eyebrow">Tim Pelayan Natal</div>
        <div class="h2" style="margin-top:-30px">${esc(A.judul)} ITERA</div>
        ${A.tim.map(([role, name]) => `<div><div class="role">${esc(role)}</div><div class="name">${esc(name)}</div></div>`).join("")}
        <div class="rule"></div>
        <div class="h2 shine" style="font-style:italic">Tuhan Yesus memberkati</div>
      </div>`
  };

  function slideHTML(s) { return (R[s.type] || (() => ""))(s); }
  function slideEl(s, i) {
    const el = document.createElement("section");
    el.className = "slide t-" + s.type + (s.empty ? " empty" : "");
    if (s.type === "sec" || s.type === "song") el.classList.add("t-sec");
    el.dataset.i = i;
    el.innerHTML = slideHTML(s);
    return el;
  }
  function applyStep(el, s, step, animate) {
    if (s.type === "lilin") {
      el.querySelectorAll(".candle").forEach((c, k) => c.classList.toggle("lit", k < step));
      el.toggleAttribute("data-allLit", step >= s.steps);
    }
    if (s.type === "foto") {
      if (step >= 1 && animate && !el.classList.contains("shoot")) { void el.offsetWidth; }
      el.classList.toggle("shoot", step >= 1);
    }
  }

  /* ---------------- stage ---------------- */
  function makeStage(host, opts = {}) {
    const st = document.createElement("div");
    st.className = "stage" + (opts.nofx ? " nofx" : "");
    st.innerHTML = `<div class="bg bg-base"></div><div class="bg bg-glow"></div><div class="bg bg-rays"></div>
      ${opts.nofx ? "" : '<canvas class="fx" width="1920" height="1080"></canvas>'}<div class="bg vignette"></div>
      <div class="slides"></div>
      <div class="ov ov-black"></div><div class="ov ov-logo"><img src="assets/logo-natal-itera-2026.png" alt="Logo Natal ITERA 2026"></div>`;
    host.appendChild(st);
    const fit = () => {
      const r = host.getBoundingClientRect();
      const k = Math.min(r.width / W, r.height / H);
      st.style.transform = `translate(-50%,-50%) scale(${k})`;
    };
    fit();
    new ResizeObserver(fit).observe(host);
    return st;
  }

  /* ---------------- efek latar (canvas) ---------------- */
  function FX(canvas) {
    const ctx = canvas.getContext("2d");
    const sprite = (r, stops) => {
      const c = document.createElement("canvas"); c.width = c.height = r * 2;
      const g = c.getContext("2d"), gr = g.createRadialGradient(r, r, 0, r, r, r);
      stops.forEach(([o, col]) => gr.addColorStop(o, col));
      g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return c;
    };
    const SP = {
      gold: sprite(32, [[0, "rgba(255,240,190,1)"], [.25, "rgba(243,210,120,.8)"], [1, "rgba(212,182,96,0)"]]),
      white: sprite(32, [[0, "rgba(255,255,255,1)"], [.3, "rgba(255,248,230,.7)"], [1, "rgba(255,248,230,0)"]]),
      ember: sprite(32, [[0, "rgba(255,250,210,1)"], [.3, "rgba(255,170,60,.8)"], [1, "rgba(255,120,20,0)"]]),
      bokeh: sprite(64, [[0, "rgba(243,220,147,.55)"], [.7, "rgba(212,182,96,.25)"], [1, "rgba(212,182,96,0)"]]),
      red: sprite(32, [[0, "rgba(255,230,230,1)"], [.3, "rgba(240,70,70,.8)"], [1, "rgba(215,38,43,0)"]])
    };
    const MODES = {
      festive: { dust: 130, dir: 1, sp: 0.9, bokeh: 16, star: 1, kind: "white" },
      dust: { dust: 80, dir: -1, sp: 0.6, bokeh: 12, star: .8, kind: "gold" },
      calm: { dust: 36, dir: 1, sp: 0.35, bokeh: 7, star: .5, kind: "gold" },
      holy: { dust: 60, dir: -1, sp: 0.35, bokeh: 10, star: .9, kind: "white" },
      ember: { dust: 70, dir: -1, sp: 0.7, bokeh: 6, star: .4, kind: "ember" },
      fire: { dust: 70, dir: 1, sp: 0.6, bokeh: 10, star: 1, kind: "white", fireworks: true }
    };
    let mode = MODES.festive, P = [], B = [], F = [], t0 = performance.now(), nextBurst = 0;
    const stars = Array.from({ length: 110 }, () => ({ x: Math.random() * W, y: Math.random() * H * .8, r: Math.random() * 1.6 + .4, ph: Math.random() * 6.3, sp: .6 + Math.random() * 1.8 }));
    const rnd = (a, b) => a + Math.random() * (b - a);
    function newDust(init) {
      const m = mode;
      return { x: rnd(0, W), y: init ? rnd(0, H) : (m.dir > 0 ? -20 : H + 20), r: rnd(2, 7), vy: m.dir * rnd(.3, 1.2) * m.sp, vx: rnd(-.2, .2),
        sw: rnd(.5, 2), ph: rnd(0, 6.3), a: rnd(.35, .9), kind: m.kind, life: init ? 1 : 0, dying: false };
    }
    function newBokeh() { return { x: rnd(0, W), y: rnd(0, H), r: rnd(40, 150), vx: rnd(-.15, .15), vy: rnd(-.12, .12), a: rnd(.05, .16), ph: rnd(0, 6.3), life: 0, dying: false }; }
    function burst() {
      const x = rnd(250, W - 250), y = rnd(140, 520), n = 90, hue = Math.random() < .25 ? "red" : (Math.random() < .5 ? "gold" : "white");
      for (let k = 0; k < n; k++) {
        const ang = (k / n) * Math.PI * 2 + rnd(-.05, .05), v = rnd(2, 7.5);
        F.push({ x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, life: 1, r: rnd(3, 7), kind: hue, decay: rnd(.008, .016) });
      }
    }
    function setMode(name) {
      mode = MODES[name] || MODES.dust;
      // partikel lama memudar, partikel baru menyesuaikan mode
      P.forEach(p => { if (Math.random() < .6) p.dying = true; });
      B.forEach((b, i) => { if (i >= mode.bokeh) b.dying = true; });
      nextBurst = performance.now() + 900;
    }
    for (let i = 0; i < mode.dust; i++) P.push(newDust(true));
    for (let i = 0; i < mode.bokeh; i++) B.push(newBokeh());
    let raf;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      // bintang
      for (const s of stars) {
        const a = mode.star * (.25 + .75 * (.5 + .5 * Math.sin(t * s.sp + s.ph)));
        ctx.globalAlpha = a * .8;
        ctx.drawImage(SP.white, s.x - s.r * 3, s.y - s.r * 3, s.r * 6, s.r * 6);
      }
      // bokeh
      while (B.filter(b => !b.dying).length < mode.bokeh) B.push(newBokeh());
      B = B.filter(b => {
        b.life = b.dying ? b.life - .01 : Math.min(1, b.life + .006);
        if (b.life <= 0) return false;
        b.x += b.vx; b.y += b.vy;
        if (b.x < -200) b.x = W + 200; if (b.x > W + 200) b.x = -200; if (b.y < -200) b.y = H + 200; if (b.y > H + 200) b.y = -200;
        ctx.globalAlpha = b.a * b.life * (.7 + .3 * Math.sin(t * .5 + b.ph));
        ctx.drawImage(SP.bokeh, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
        return true;
      });
      // debu / salju / bara
      let alive = 0;
      P = P.filter(p => {
        if (p.dying) { p.life -= .015; if (p.life <= 0) return false; } else { alive++; if (p.life < 1) p.life = Math.min(1, p.life + .02); }
        p.y += p.vy; p.x += p.vx + Math.sin(t * p.sw + p.ph) * .35;
        if (p.y > H + 30 || p.y < -30) { if (p.dying) return false; Object.assign(p, newDust(false)); }
        ctx.globalAlpha = p.a * p.life * (.6 + .4 * Math.sin(t * 2 + p.ph));
        const s = p.r * 3;
        ctx.drawImage(SP[p.kind] || SP.gold, p.x - s, p.y - s, s * 2, s * 2);
        return true;
      });
      for (let k = alive; k < mode.dust; k++) { const p = newDust(alive < mode.dust * .3); p.life = 0; P.push(p); }
      // kembang api
      if (mode.fireworks && now > nextBurst) { burst(); nextBurst = now + rnd(700, 1600); }
      F = F.filter(f => {
        f.vx *= .985; f.vy = f.vy * .985 + .05; f.x += f.vx; f.y += f.vy; f.life -= f.decay;
        if (f.life <= 0) return false;
        ctx.globalAlpha = Math.min(1, f.life * 1.4);
        const s = f.r * 2.5 * (.5 + f.life * .5);
        ctx.drawImage(SP[f.kind], f.x - s, f.y - s, s * 2, s * 2);
        return true;
      });
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    raf = requestAnimationFrame(frame);
    return { setMode, burst };
  }

  /* ---------------- sinkronisasi antar-jendela ---------------- */
  function Sync(onMsg) {
    const id = Math.random().toString(36).slice(2);
    const peers = new Set();
    let bc = null;
    try { bc = new BroadcastChannel("natal-dosen-itera-2026"); bc.onmessage = e => recv(e.data); } catch (e) { }
    function recv(m) { if (m && m.src !== id) onMsg(m); }
    window.addEventListener("message", e => {
      if (!e.data || !e.data.natal) return;
      if (e.source && e.source !== window) peers.add(e.source);
      recv(e.data.natal);
    });
    if (window.opener) peers.add(window.opener);
    function send(m) {
      m.src = id;
      try { bc && bc.postMessage(m); } catch (e) { }
      peers.forEach(w => { try { if (w.closed) peers.delete(w); else w.postMessage({ natal: m }, "*"); } catch (e) { peers.delete(w); } });
    }
    return { send, addPeer: w => peers.add(w) };
  }

  /* ---------------- controller ---------------- */
  function Controller(slides) {
    const KEY = "natal-dosen-itera-2026:state";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
    const PA = A.praAcara || {};
    const st = { i: Math.min(saved.i || 0, slides.length - 1), step: saved.step || 0, black: false, logo: false, auto: PA.putarOtomatis !== false, t: 0 };
    const subs = [];
    const sync = Sync(m => {
      if (m.type === "state" && m.t > st.t) { Object.assign(st, m.state, { t: m.t }); emit(false); }
      else if (m.type === "hello") send();
      else if (m.type === "fx") subs.forEach(f => f(st, "fx", m));
    });
    function send() { sync.send({ type: "state", state: { i: st.i, step: st.step, black: st.black, logo: st.logo, auto: st.auto }, t: st.t }); }
    function emit(local) {
      try { localStorage.setItem(KEY, JSON.stringify({ i: st.i, step: st.step })); } catch (e) { }
      subs.forEach(f => f(st, local ? "local" : "remote"));
    }
    function commit() { st.t = Math.max(Date.now(), st.t + 1); emit(true); send(); }
    const api = {
      state: st, slides, sync,
      on: f => subs.push(f),
      go(i, step = 0) { st.i = Math.max(0, Math.min(slides.length - 1, i)); st.step = step; st.black = false; st.logo = false; commit(); },
      next() {
        if (st.black || st.logo) { st.black = st.logo = false; return commit(); }
        const s = slides[st.i];
        if (st.step < s.steps) { st.step++; return commit(); }
        if (st.i < slides.length - 1) api.go(st.i + 1, 0);
      },
      prev() {
        if (st.black || st.logo) { st.black = st.logo = false; return commit(); }
        if (st.step > 0) { st.step--; return commit(); }
        if (st.i > 0) api.go(st.i - 1, slides[st.i - 1].steps);
      },
      black() { st.black = !st.black; st.logo = false; commit(); },
      logo() { st.logo = !st.logo; st.black = false; commit(); },
      hello() { sync.send({ type: "hello" }); },
      toggleAuto() { st.auto = !st.auto; commit(); },
      // pindah ke slide pertama rundown (keluar dari putaran pra-acara)
      start() { const k = slides.findIndex(s => s.seg >= 0); api.go(k < 0 ? 0 : k); },
      // sisa detik sebelum slide pra-acara berikutnya (null bila tidak berputar)
      autoLeft() {
        const s = slides[st.i];
        if (!st.auto || !s.loop || st.black || st.logo) return null;
        return Math.max(0, (s.dur || PA.detik || 12) - (Date.now() - changedAt) / 1000);
      }
    };
    // putaran otomatis pra-acara; idempoten bila beberapa jendela memicunya bersamaan
    let changedAt = Date.now(), lastI = st.i;
    subs.push(s => { if (s.i !== lastI) { lastI = s.i; changedAt = Date.now(); } });
    const loopIdx = slides.map((s, i) => s.loop ? i : -1).filter(i => i >= 0);
    setInterval(() => {
      const left = api.autoLeft();
      if (left === null || left > 0) return;
      const k = loopIdx.indexOf(st.i);
      api.go(loopIdx[(k + 1) % loopIdx.length]);
    }, 400);
    setTimeout(api.hello, 50);
    return api;
  }

  /* ---------------- keyboard / clicker ---------------- */
  function bindKeys(ctl, extra = {}) {
    let buf = "", bufT;
    window.addEventListener("keydown", e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (/^[0-9]$/.test(k)) { buf += k; clearTimeout(bufT); bufT = setTimeout(() => buf = "", 2500); extra.onBuffer && extra.onBuffer(buf); return; }
      if (k === "Enter" && buf) { ctl.go(parseInt(buf, 10) - 1); buf = ""; extra.onBuffer && extra.onBuffer(""); e.preventDefault(); return; }
      const map = {
        ArrowRight: ctl.next, ArrowDown: ctl.next, PageDown: ctl.next, " ": ctl.next, Enter: ctl.next, n: ctl.next,
        ArrowLeft: ctl.prev, ArrowUp: ctl.prev, PageUp: ctl.prev, Backspace: ctl.prev,
        Home: () => ctl.go(0), End: () => ctl.go(ctl.slides.length - 1),
        b: ctl.black, B: ctl.black, ".": ctl.black, w: ctl.logo, W: ctl.logo, l: ctl.logo, L: ctl.logo,
        f: toggleFS, F: toggleFS
      };
      const fn = extra[k] || map[k];
      if (fn) { e.preventDefault(); fn(); }
    });
  }
  function toggleFS() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { });
  }

  /* ---------------- jam & hitung mundur ---------------- */
  function tick(root) {
    const upd = () => {
      const now = new Date();
      root.querySelectorAll(".js-cd").forEach(el => {
        const [h, m] = (A.pukulMulai || "17:00").split(":").map(Number);
        const tgt = new Date(now); tgt.setHours(h, m, 0, 0);
        let s = Math.round((tgt - now) / 1000);
        if (s <= 0 || s > 6 * 3600) { el.textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(":", "."); return; }
        const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
        el.textContent = (hh ? hh + ":" + String(mm).padStart(2, "0") : String(mm).padStart(2, "0")) + ":" + String(ss).padStart(2, "0");
      });
    };
    upd(); setInterval(upd, 1000);
  }

  /* ---------------- layar proyektor ---------------- */
  function mountAudience(host) {
    const slides = build();
    const stage = makeStage(host);
    const wrap = stage.querySelector(".slides");
    const els = slides.map((s, i) => { const el = slideEl(s, i); wrap.appendChild(el); return el; });
    const fx = FX(stage.querySelector("canvas.fx"));
    const ctl = Controller(slides);
    let cur = -1, curStep = -1;
    function render(st) {
      const s = slides[st.i], el = els[st.i];
      if (cur !== st.i) {
        if (cur >= 0) { els[cur].classList.remove("on"); els[cur].classList.add("gone"); const old = els[cur]; setTimeout(() => old.classList.remove("gone"), 1000); }
        el.classList.remove("gone", "shoot");
        void el.offsetWidth;
        el.classList.add("on");
        stage.dataset.tone = s.tone || "";
        fx.setMode(s.fx);
        cur = st.i; curStep = -1;
      }
      if (curStep !== st.step) { applyStep(el, s, st.step, true); curStep = st.step; }
      stage.querySelector(".ov-black").classList.toggle("show", st.black);
      stage.querySelector(".ov-logo").classList.toggle("show", st.logo);
    }
    ctl.on(render);
    const qs = new URLSearchParams(location.search);
    if (qs.get("s")) { ctl.state.i = Math.max(0, Math.min(slides.length - 1, parseInt(qs.get("s"), 10) - 1)); ctl.state.step = parseInt(qs.get("step") || "0", 10); }
    render(ctl.state);
    tick(stage);
    bindKeys(ctl, { p: openPresenter, P: openPresenter });
    host.addEventListener("click", () => ctl.next());
    host.addEventListener("contextmenu", e => { e.preventDefault(); ctl.prev(); });
    function openPresenter() {
      const w = window.open("presenter.html", "natal-presenter", "width=1400,height=860");
      if (w) ctl.sync.addPeer(w);
    }
    return ctl;
  }

  /* ---------------- pratinjau (presenter) ---------------- */
  function Preview(host) {
    const stage = makeStage(host, { nofx: true });
    tick(stage);
    const wrap = stage.querySelector(".slides");
    return {
      show(slides, i, step, flags = {}) {
        wrap.innerHTML = "";
        stage.querySelector(".ov-black").classList.toggle("show", !!flags.black);
        stage.querySelector(".ov-logo").classList.toggle("show", !!flags.logo);
        if (i == null || i < 0 || i >= slides.length) { stage.dataset.tone = "dark"; return; }
        const s = slides[i], el = slideEl(s, i);
        el.classList.add("on"); wrap.appendChild(el);
        applyStep(el, s, step, false);
        stage.dataset.tone = s.tone || "";
      }
    };
  }

  window.Deck = { icon, build, mountAudience, Preview, Controller, bindKeys, toggleFS, parseLyrics, jam };
})();

(function () {
  "use strict";
  const A = window.ACARA;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slides = Deck.build();
  const ctl = Deck.Controller(slides);
  const pvNow = Deck.Preview($("pvNow"));
  const pvNext = Deck.Preview($("pvNext"));
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${String(m).padStart(2, "0")}:${x}`; };

  /* ---------- daftar rundown + slide ---------- */
  const list = $("list");
  const groups = new Map();
  slides.forEach((s, i) => {
    if (!groups.has(s.seg)) {
      const it = A.rundown[s.seg];
      const li = document.createElement("li");
      li.className = "grp"; li.dataset.seg = s.seg;
      li.innerHTML = it ? `${esc(it.kegiatan)}<span>${Deck.jam(it.mulai)}–${Deck.jam(it.selesai)}</span>` : `Pra-acara · berputar otomatis ⟳<span>sebelum ${Deck.jam(A.pukulMulai)}</span>`;
      li.onclick = () => ctl.go(i);
      list.appendChild(li); groups.set(s.seg, li);
    }
    const li = document.createElement("li");
    li.className = "it" + (s.empty ? " empty" : ""); li.dataset.i = i;
    li.innerHTML = `<b>${i + 1}</b><span>${esc(s.name)}</span>`;
    li.onclick = () => ctl.go(i);
    list.appendChild(li);
  });

  /* ---------- timer segmen ---------- */
  let seg = null, segStart = Date.now();
  function segInfo() {
    const it = A.rundown[seg];
    const el = (Date.now() - segStart) / 1000;
    if (!it) {
      const left = ctl.autoLeft(), s = slides[ctl.state.i], d = s.dur || (A.praAcara && A.praAcara.detik) || 12;
      $("segBar").style.width = left === null ? "0" : ((1 - left / d) * 100) + "%";
      $("segBar").classList.remove("late");
      $("segStatus").className = "idle";
      $("segStatus").textContent = left !== null ? `Putar otomatis · pindah dalam ${Math.ceil(left)} dtk` : (s.loop ? "Putar otomatis: mati" : "Belum masuk rundown");
      $("segSched").style.display = "none";
      return;
    }
    const dur = (toMin(it.selesai) - toMin(it.mulai)) * 60;
    const now = new Date(), nowS = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const endS = toMin(it.selesai) * 60;
    const bar = $("segBar");
    bar.style.width = Math.min(100, el / dur * 100) + "%";
    bar.classList.toggle("late", el > dur);
    const st = $("segStatus");
    const left = dur - el;
    // status: sisa durasi segmen + posisi terhadap jadwal jam
    const sched = endS - nowS;
    st.className = left < 0 ? "late" : "";
    st.textContent = left >= 0 ? `Segmen berjalan ${fmt(el)} / ${fmt(dur)}` : `Lewat ${fmt(-left)} dari durasi ${fmt(dur)}`;
    const sc = $("segSched");
    sc.style.display = "";
    sc.className = sched >= 0 ? "idle" : "late";
    sc.textContent = sched >= 0 ? `Menurut jam: selesai ${fmt(sched)} lagi` : `Menurut jam: lewat ${fmt(-sched)}`;
  }

  /* ---------- render ---------- */
  function render(st) {
    const s = slides[st.i], n = slides[st.i + 1];
    // preview "berikutnya": langkah berikutnya pada slide yang sama bila ada
    pvNow.show(slides, st.i, st.step, st);
    if (st.step < s.steps) pvNext.show(slides, st.i, st.step + 1);
    else pvNext.show(slides, n ? st.i + 1 : -1, 0);
    $("nowName").textContent = s.name + (s.steps ? `  ·  langkah ${st.step}/${s.steps}` : "");
    $("nowNo").textContent = `${st.i + 1} / ${slides.length}`;
    $("nextName").textContent = st.step < s.steps ? (s.type === "lilin" ? `Nyalakan lilin ke-${st.step + 1}` : "Mulai hitung mundur 3-2-1") : (n ? n.name : "— akhir presentasi —");

    if (s.seg !== seg) { seg = s.seg; segStart = Date.now(); }
    const it = A.rundown[s.seg];
    $("segSesi").textContent = it ? `${it.sesi} · ${s.seg + 1} dari ${A.rundown.length}` : "Pra-acara";
    $("segTitle").textContent = it ? it.kegiatan : "Sebelum ibadah dimulai (slide berputar)";
    $("segWho").textContent = it ? "Pengisi: " + it.pengisi : "Ibadah dimulai pukul " + Deck.jam(A.pukulMulai) + " WIB";
    $("segWindow").textContent = it ? `${Deck.jam(it.mulai)} – ${Deck.jam(it.selesai)}` : "";
    let notes = esc(s.notes || "");
    if (s.d && s.d.song && s.d.song.video) notes += ` <br><a href="${esc(s.d.song.video)}" target="_blank" rel="noopener">Referensi lagu ↗</a>`;
    if (s.empty) notes = `<span class="warn">${notes}</span>`;
    $("segNotes").innerHTML = notes;

    const lb = $("lyricBox");
    if (s.lyric || (n && n.lyric && s.type !== "lirik")) {
      const cur = s.lyric ? `<div><span class="lbl">Lirik di layar</span><p>${s.lyric.map(esc).join("<br>")}</p></div>` : "<div><span class=lbl>Lirik di layar</span><p>—</p></div>";
      const nx = n && n.lyric ? `<div class="nx"><span class="lbl">Lirik berikutnya${n.d.song !== (s.d && s.d.song) ? " · " + esc(n.d.song.judul) : ""}</span><p>${n.lyric.map(esc).join("<br>")}</p></div>` : `<div class="nx"><span class="lbl">Berikutnya</span><p>${n ? esc(n.name) : "—"}</p></div>`;
      lb.innerHTML = cur + nx;
    } else lb.innerHTML = "";

    $("autoState").textContent = st.auto ? "ON" : "OFF";
    $("autoState").classList.toggle("off", !st.auto);
    $("bStart").style.display = s.seg < 0 ? "" : "none";
    $("bBlack").classList.toggle("on", st.black);
    $("bLogo").classList.toggle("on", st.logo);
    list.querySelectorAll(".cur").forEach(e => e.classList.remove("cur"));
    const li = list.querySelector(`.it[data-i="${st.i}"]`);
    if (li) { li.classList.add("cur"); li.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    const g = groups.get(s.seg); if (g) g.classList.add("cur");
    segInfo();
  }
  ctl.on(render);
  render(ctl.state);

  /* ---------- jam & stopwatch ---------- */
  let wRun = false, wAcc = 0, wFrom = 0;
  try { const w = JSON.parse(localStorage.getItem("natal-dosen-itera-2026:watch")); if (w) { wAcc = w.acc; wRun = w.run; wFrom = w.from; } } catch (e) { }
  const saveW = () => localStorage.setItem("natal-dosen-itera-2026:watch", JSON.stringify({ acc: wAcc, run: wRun, from: wFrom }));
  function tick() {
    const now = new Date();
    $("clock").textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).replace(/:/g, ".");
    const s = Math.floor((wAcc + (wRun ? Date.now() - wFrom : 0)) / 1000);
    $("watch").textContent = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(v => String(v).padStart(2, "0")).join(":");
    $("wStart").textContent = wRun ? "Jeda" : (s ? "Lanjut" : "Mulai");
    segInfo();
  }
  $("wStart").onclick = () => { if (wRun) { wAcc += Date.now() - wFrom; wRun = false; } else { wFrom = Date.now(); wRun = true; } saveW(); tick(); };
  $("wReset").onclick = () => { wAcc = 0; wRun = false; saveW(); tick(); };
  tick(); setInterval(tick, 1000);
  setInterval(() => { if (seg === -1) segInfo(); }, 250);

  /* ---------- tombol ---------- */
  $("next").onclick = () => ctl.next();
  $("prev").onclick = () => ctl.prev();
  $("bBlack").onclick = () => ctl.black();
  $("bLogo").onclick = () => ctl.logo();
  $("bFull").onclick = Deck.toggleFS;
  $("bAuto").onclick = () => ctl.toggleAuto();
  $("bStart").onclick = () => ctl.start();
  $("openScreen").onclick = async () => {
    let feat = "width=1280,height=720";
    // Chrome/Edge: coba buka langsung di layar kedua (proyektor) bila diizinkan
    try {
      if ("getScreenDetails" in window) {
        const d = await window.getScreenDetails();
        const other = d.screens.find(sc => sc !== d.currentScreen);
        if (other) feat = `left=${other.availLeft},top=${other.availTop},width=${other.availWidth},height=${other.availHeight}`;
      }
    } catch (e) { }
    const w = window.open("index.html", "natal-layar", feat);
    if (w) ctl.sync.addPeer(w);
  };
  document.querySelectorAll("button").forEach(b => b.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") e.preventDefault(); }));
  Deck.bindKeys(ctl, { onBuffer: b => $("buffer").textContent = b ? "→ " + b : "" });
})();

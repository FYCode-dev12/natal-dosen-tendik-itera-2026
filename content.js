/* =====================================================================
   DATA ACARA — IBADAH NATAL DOSEN & TENDIK ITERA 2026
   ---------------------------------------------------------------------
   Semua isi slide diambil dari file ini. Cukup ubah teks di sini,
   simpan, lalu tekan F5 (refresh) di jendela presentasi.

   CARA MENULIS LIRIK
   - Tulis lirik di antara tanda ` ... ` pada bagian `lirik`.
   - Satu BARIS KOSONG = pindah ke slide berikutnya.
   - Baris pertama berbentuk [Nama Bagian] akan tampil sebagai label kecil,
     contoh: [Bait 1], [Reff], [Bridge], [Coda].
   - Bila satu blok lebih dari 5 baris, otomatis dipecah jadi beberapa slide.
   - Bagian yang diulang (misal Reff 2x) cukup ditulis ulang di urutan
     nyanyiannya, supaya operator tinggal tekan "lanjut".
   ===================================================================== */

window.ACARA = {
  judul: "Ibadah Natal Dosen & Tendik",
  instansi: "Institut Teknologi Sumatera",
  tahun: "2026",
  tema: "Ia Diam di Antara Kita",
  ayat: {
    ref: "Yohanes 1:14",
    teks: "Firman itu telah menjadi manusia, dan diam di antara kita, dan kita telah melihat kemuliaan-Nya, yaitu kemuliaan yang diberikan kepada-Nya sebagai Anak Tunggal Bapa, penuh kasih karunia dan kebenaran."
  },

  // Kosongkan ("") bila belum tahu; slide akan menyesuaikan.
  tanggal: "",            // contoh: "Jumat, 18 Desember 2026"
  tempat: "",             // contoh: "Aula Gedung E ITERA"
  pukulMulai: "17:00",    // dipakai untuk hitung mundur di slide pembuka
  jumlahLilin: 5,         // jumlah lilin pada slide Penyalaan Lilin

  /* Apa saja yang tampil di layar jemaat (presenter view tetap lengkap). */
  tampilkan: {
    jam: false,           // chip jam sesi, misal "17.00 – 17.10"
    namaPelayan: false,   // nama WL, Pembawa Firman, MC di slide sesi
    creditPelayan: false  // slide daftar Tim Pelayan (credit roll) di akhir
  },

  /* Slide pra-acara berputar otomatis (Selamat Datang → hitung mundur →
     judul → ayat tema → info) sampai operator menekan "Mulai Ibadah". */
  praAcara: {
    putarOtomatis: true,  // true = berputar sendiri saat pra-acara
    detik: 12,            // lama tiap slide (detik)
    sapaan: "Bapak & Ibu Dosen, Tendik, dan Asisten Dosen",
    info: [
      { ikon: "kursi", teks: "Silakan mengambil tempat duduk yang tersedia" },
      { ikon: "hp",    teks: "Mohon atur ponsel dalam mode senyap" },
      { ikon: "hati",  teks: "Mari mempersiapkan hati untuk beribadah" }
    ]
  },

  petugas: {
    wl: "Edlyn Yoadan Nathania, S.T., M.T.",
    firman: "Prof. Pdt. Dr.Eng. Drs. Alamta Singarimbun, M.Si., S.Pd.K., D.Min., Ph.D.",
    mc: "Dion Manurung",
    ketuaPelaksana: "",   // isi nama Ketua Pelaksana bila ingin ditampilkan
    pimpinan: ""          // isi nama/jabatan perwakilan Pimpinan ITERA
  },

  tim: [
    ["Worship Leader", "Edlyn Yoadan Nathania, S.T., M.T."],
    ["Pembawa Firman", "Prof. Pdt. Dr.Eng. Drs. Alamta Singarimbun, M.Si., S.Pd.K., D.Min., Ph.D."],
    ["Master of Ceremony", "Dion Manurung"],
    ["Keyboard", "Pedrik Sinaga"],
    ["Gitar", "Masta Lature"],
    ["Bass", "Anderson Gulo"],
    ["Drum", "Bintang Ruben Marcellino"]
  ],

  /* ---------------- RUNDOWN ----------------
     jenis: pembukaan | pujian | lilin | firman | doa | mc | sambutan | makan | foto
     lagu : daftar id lagu (lihat bagian LAGU di bawah)                       */
  rundown: [
    { sesi: "Ibadah Natal", mulai: "17:00", selesai: "17:10", jenis: "pembukaan",
      kegiatan: "Pembukaan & Doa Pembuka", pengisi: "Worship Leader",
      ket: "WL membuka acara dengan sambutan, menyapa peserta ibadah (dosen, tendik, dan tamu undangan), mengarahkan suasana hati jemaat, serta memimpin doa pembuka." },

    { sesi: "Ibadah Natal", mulai: "17:10", selesai: "17:15", jenis: "pujian",
      kegiatan: "Pujian Pembuka", pengisi: "WL, Tim Praise & Worship",
      lagu: ["dari-pulau", "nyanyi-glori"],
      ket: "WL bersama Tim Praise & Worship memimpin pujian pembuka untuk mengajak jemaat mempersiapkan hati beribadah." },

    { sesi: "Ibadah Natal", mulai: "17:15", selesai: "17:20", jenis: "pujian",
      kegiatan: "Pujian", pengisi: "WL, Tim Praise & Worship",
      lagu: ["dia-lahir"],
      ket: "WL bersama Tim Praise & Worship melanjutkan pujian ibadah bersama jemaat." },

    { sesi: "Ibadah Natal", mulai: "17:20", selesai: "17:30", jenis: "lilin",
      kegiatan: "Penyalaan Lilin", pengisi: "WL, Tim Praise & Worship",
      lagu: ["silent-night"],
      ket: "WL memandu Tim Praise & Worship untuk prosesi penyalaan lilin. Operator: tekan LANJUT sekali untuk tiap lilin yang dinyalakan, lalu lanjut ke lirik Silent Night." },

    { sesi: "Ibadah Natal", mulai: "17:30", selesai: "17:35", jenis: "pujian",
      kegiatan: "Pujian", pengisi: "WL, Tim Praise & Worship",
      lagu: ["nyanyi-bersorak", "sembah-puji"],
      ket: "WL bersama Tim Praise & Worship melanjutkan pujian ibadah bersama jemaat. (Di rundown asli tertulis 17.20–17.35, bentrok dengan penyalaan lilin; di sini dipakai 17.30–17.35.)" },

    { sesi: "Ibadah Natal", mulai: "17:35", selesai: "18:05", jenis: "firman",
      kegiatan: "Firman Tuhan", pengisi: "Pembawa Firman",
      ket: "Pembawa Firman menyampaikan Firman Tuhan kepada jemaat. Biarkan slide ini tampil selama khotbah; tekan B untuk layar hitam bila diminta." },

    { sesi: "Ibadah Natal", mulai: "18:05", selesai: "18:10", jenis: "pujian",
      kegiatan: "Pujian Respons", pengisi: "WL, Tim Praise & Worship",
      lagu: ["juruselamat-dunia"],
      ket: "Pujian respons setelah Firman Tuhan." },

    { sesi: "Ibadah Natal", mulai: "18:10", selesai: "18:15", jenis: "doa",
      kegiatan: "Doa Syafaat, Berkat & Doksologi", pengisi: "WL, Tim P&W, Pembawa Firman",
      lagu: ["doksologi"],
      ket: "WL, Tim Praise & Worship, dan Pembawa Firman melayani doa syafaat dan doa berkat penutup ibadah, lalu Doksologi." },

    { sesi: "Ramah Tamah", mulai: "18:15", selesai: "18:25", jenis: "mc",
      kegiatan: "Pembukaan Ramah Tamah", pengisi: "MC",
      ket: "MC membuka sesi ramah tamah setelah ibadah selesai, menyapa hadirin, dan memandu alur awal ramah tamah." },

    { sesi: "Ramah Tamah", mulai: "18:25", selesai: "18:35", jenis: "sambutan", peran: "ketuaPelaksana",
      kegiatan: "Kata Sambutan Ketua Pelaksana", pengisi: "Ketua Pelaksana",
      ket: "MC memandu dan mempersilakan Ketua Pelaksana untuk menyampaikan kata sambutan." },

    { sesi: "Ramah Tamah", mulai: "18:35", selesai: "18:45", jenis: "sambutan", peran: "pimpinan",
      kegiatan: "Kata Sambutan Pimpinan ITERA", pengisi: "Pimpinan ITERA",
      ket: "MC memandu dan mempersilakan perwakilan Pimpinan ITERA untuk menyampaikan kata sambutan." },

    { sesi: "Ramah Tamah", mulai: "18:45", selesai: "19:45", jenis: "makan",
      kegiatan: "Makan Malam Bersama", pengisi: "MC",
      ket: "MC mengarahkan peserta untuk mengikuti sesi makan malam bersama secara tertib." },

    { sesi: "Ramah Tamah", mulai: "19:45", selesai: "20:00", jenis: "foto",
      kegiatan: "Foto Bersama & Penutup", pengisi: "MC, Tim Dokumentasi",
      ket: "MC mengarahkan sesi foto bersama. Operator: tekan LANJUT untuk hitung mundur 3-2-1 + kilatan kamera. Setelah itu slide Penutup dan daftar Tim Pelayan." }
  ],

  /* ---------------- LAGU ----------------
     Isi `lirik` dengan teks lirik. Bila kosong, slide lirik menampilkan
     penanda "lirik belum diisi" dan catatan di presenter view.            */
  lagu: {
    "dari-pulau": {
      judul: "Dari Pulau dan Benua",
      keterangan: "Medley",
      video: "https://youtu.be/Q_9Jmy_jbRU",
      lirik: `[Bait 1]
Dari pulau dan benua
Terdengar selalu t'rus
Lagu pujian semua
Bagi nama Penebus

[Reff]
Gloria, muliakan Tuhan
Gloria, in excelsis Deo
Gloria, muliakan Tuhan
Gloria, in excelsis Deo

[Bait 2]
Tinggi tinggi dalam surga
Tent'ra Tuhan yang kudus
Tak lelah menyanyi juga
Di hadapan Penebus

[Reff]
Gloria, muliakan Tuhan
Gloria, in excelsis Deo
Gloria, muliakan Tuhan
Gloria, in excelsis Deo

[Bait 3 #mahkota]
Laskar Tuhan yang perkasa
Tinggikan Panglimanya
Pujian surga dan dunia
S'mua diterima-Nya

[Reff]
Gloria, muliakan Tuhan
Gloria, in excelsis Deo
Gloria, muliakan Tuhan
Gloria, in excelsis Deo`
    },
    "nyanyi-glori": {
      judul: "Nyanyi Glory",
      keterangan: "Medley",
      video: "https://youtu.be/Q_9Jmy_jbRU",
      lirik: `[Reff 1 #mahkota]
Nyanyi glory, glory, glory bagi Sang Raja
Oh nyanyi glory, glory, glory bagi Sang Raja
Nyanyi glory, glory, glory bagi Sang Raja
Mari rayakan dan nyanyi

[Reff 2]
Mari serukan hei!, serukan hei! Bahwa Yesuslah Raja
Oh mari serukan hei!, serukan hei! Bahwa Yesuslah Raja
Mari serukan hei!, serukan hei! Bahwa Yesuslah Raja
Mari rayakan dan nyanyi

[Bridge]
Kita akan merasa bahagia
Bila kita menyembah Dia
Kita akan merasa sukacita
Bila kita semua

[Reff 3]
Nyanyi glory, glory, glory bagi Sang Raja
Oh nyanyi glory, glory, glory bagi Sang Raja
Nyanyi glory, glory, glory bagi Sang Raja
Mari rayakan dan nyanyi`
    },
    "dia-lahir": {
      judul: "Dia Lahir untuk Kami",
      keterangan: "",
      video: "https://youtu.be/1CKn6RwpL98",
      lirik: `[Bait #bintang]
Dia lahir untuk kami, Dia mati untuk kami
Dia bangkit bagi kami semua
Dia itu Tuhan kami, Dia itu Allah kami
Dia Raja di atas s'gala raja

[Reff]
Dia itu Firman Allah yang turun ke bumi
Dan jadi sama dengan manusia
Dia Yesus sobat kami, Dia Yesus Tuhan kami
Sang Penebus Jurus'lamat dunia

[Bait]
Dia lahir untuk kami, Dia mati untuk kami
Dia bangkit bagi kami semua
Dia itu Tuhan kami, Dia itu Allah kami
Dia Raja di atas s'gala raja

[Reff]
Dia itu Firman Allah yang turun ke bumi
Dan jadi sama dengan manusia
Dia Yesus sobat kami, Dia Yesus Tuhan kami
Sang Penebus Jurus'lamat dunia`
    },
    "silent-night": {
      judul: "Silent Night",
      keterangan: "Penyalaan Lilin",
      video: "",
      lirik: `[Chorus 1 #bintang]
Silent night, holy night,
All is calm, all is bright
Round yon virgin mother and child.

[Chorus 1 #bintang]
Holy infant so tender and mild,
Sleep in heavenly peace.
Sleep in heavenly peace.

[Chorus 2 #surga]
Malam kudus sunyi senyap
Kabar baik menggegap
Bala surga menyanyikannya

[Chorus 2 #mahkota]
Kaum gembala menyaksikannya
Lahir Raja shalom
Lahir Raja shalom

[Chorus 3 #bintang]
Malam kudus, sunyi senyap
BintangMu gemerlap
Jurus'lamat manusia

[Chorus 3 #turun]
Ada datang di dunia
Kristus Anak Daud
Kristus Anak Daud

[Chorus 4 #hati]
Anak kecil, Anak kudus
Tuhanku Penebus
Tent'ra surga menyanyi merdu

[Chorus 4 #surga]
Bawa kabar kedatanganMu
Kristus Anak Daud
Kristus Anak Daud`
    },
    "nyanyi-bersorak": {
      judul: "Nyanyi dan Bersoraklah",
      keterangan: "Medley",
      video: "",
      lirik: `[Bait]
Yesusku, Penyelamatku
Tiada yang s'perti Engkau
Setiap hari ku memuji
Keajaiban kasih-Mu

[Bait]
Penghibur, Pelindung
Menara Kekuatan
Biarlah semua yang bernafas
Tak berhenti menyembah-Mu

[Reff]
Nyanyi dan bersoraklah bagi Dia
Pujian, hormat, kuasa bagi Raja
Gunung tunduk, laut bergelora
Mendengar nama-Mu

[Reff]
Ku bersuka atas perbuatan-Mu
S'lamanya ku kasihi Engkau, Tuhan
Tiada janji s'perti yang ada pada-Mu

[Reff]
Nyanyi dan bersoraklah bagi Dia
Pujian, hormat, kuasa bagi Raja
Gunung tunduk, laut bergelora
Mendengar nama-Mu

[Reff]
Ku bersuka atas perbuatan-Mu
S'lamanya ku kasihi Engkau, Tuhan
Tiada janji s'perti yang ada pada-Mu`
    },
    "sembah-puji": {
      judul: "Sembah dan Puji Dia",
      keterangan: "Medley",
      video: "",
      lirik: `[Reff #mahkota]
Sembah dan puji Dia
Sembah dan puji Dia
Sembah dan puji Dia
Sang Raja`
    },
    "juruselamat-dunia": {
      judul: "Juruselamat Dunia",
      keterangan: "Sari Simorangkir",
      video: "https://youtu.be/1jikdwBEoXY",
      lirik: `[Bait 1]
Dalam terang yang ilahi
Raja damai telah lahir
Genap rencana-Nya di dalam dunia

[Bait 2 #bumi]
Putra tunggal maha kudus
Satu-satunya penebus
Datang ke dunia sebagai jawaban

[Reff]
Jurus'lamat dunia, Kristus Tuhan
Dia Firman yang jadi manusia
Bawa pengharapan bagi kita
T'rima kehidupan yang kekal

[Bait 3]
Almasih yang maha mulia
Penuh kuasa sempurna
Sungguh layak t'rima segala pujian

[Reff]
Jurus'lamat dunia, Kristus Tuhan
Dia Firman yang jadi manusia
Bawa pengharapan bagi kita
T'rima kehidupan yang kekal

[Coda]
T'rima kehidupan yang kekal
T'rima kemuliaan yang besar`
    },
    "doksologi": {
      judul: "Pujilah Khalik Semesta",
      keterangan: "Doksologi · KJ 303",
      video: "https://youtu.be/G4nOmKjk2EY",
      lirik: `[KJ 303]
Pujilah Khalik semesta,
Sumber segala kurnia;
Sorga dan bumi, puji t'rus
Sang Bapa, Putra, Roh Kudus!`
    }
  }
};

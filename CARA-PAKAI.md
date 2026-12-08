# Presentasi Ibadah Natal Dosen & Tendik ITERA 2026

Tema: **"Ia Diam di Antara Kita"** (Yohanes 1:14)

## Isi folder

| File | Fungsi |
|---|---|
| `presenter.html` | **Buka ini dulu.** Presenter view untuk laptop operator |
| `index.html` | Layar proyektor (yang dilihat jemaat) |
| `content.js` | **Semua isi acara dan lirik.** Edit file ini saja |
| `assets/` | Logo, font (bisa dipakai tanpa internet), gaya, dan skrip |

## Langkah di hari acara

1. Sambungkan proyektor dan atur sebagai **layar kedua (extend)**, jangan mirror.
2. Buka `presenter.html` di **Google Chrome** atau **Microsoft Edge**.
3. Klik **Buka Layar Proyektor**. Jendela layar akan terbuka (di Chrome/Edge bisa langsung di layar kedua bila diizinkan).
   Bila jendelanya muncul di laptop, seret ke layar proyektor.
4. Klik jendela layar sekali, lalu tekan **F** agar tampil layar penuh.
5. Kembali ke jendela presenter. Semua navigasi dilakukan dari sana, dan clicker presentasi juga bisa langsung dipakai.

## Tombol

| Tombol | Fungsi |
|---|---|
| `→` `Spasi` `PgDn` `Enter` | Lanjut |
| `←` `PgUp` | Kembali |
| angka + `Enter` | Lompat ke nomor slide (misal `1` `5` `Enter`) |
| `B` atau `.` | Layar hitam (tekan lagi untuk kembali) |
| `L` | Tampilkan logo Natal ITERA 2026 |
| `F` | Layar penuh |
| `Home` / `End` | Slide pertama / terakhir |
| `P` (di layar proyektor) | Buka presenter view |

Di layar proyektor: klik kiri untuk lanjut, klik kanan untuk kembali.

## Pra-acara (berputar otomatis)

Sebelum ibadah, 5 slide berputar sendiri: **Flyer Selamat Datang → Hitung mundur → Judul acara → Ayat tema → Info sebelum ibadah**, lalu kembali ke awal.

- Saat jemaat sudah siap, klik **Mulai Ibadah ▶** di presenter untuk masuk ke slide pertama rundown. Putaran otomatis langsung berhenti.
- Tombol **Putar Pra-acara ON/OFF** menyalakan atau mematikan putaran.
- Lama tiap slide, kalimat sapaan, dan isi info diatur di `praAcara` dalam `content.js`.

## Slide interaktif

- **Penyalaan Lilin**: setiap tekan *Lanjut* menyalakan satu lilin. Jumlah lilin diatur di `jumlahLilin`.
- **Foto Bersama**: tekan *Lanjut* sekali untuk hitung mundur 3-2-1 dan kilatan kamera.
- **Penutup**: kembang api. (Credit roll Tim Pelayan, jam sesi, dan nama pelayan di layar bisa dimunculkan lagi lewat `tampilkan` di `content.js`.)

## Mengisi lirik

Buka `content.js`, cari bagian `lagu`, lalu isi di antara tanda `` ` ` `` pada `lirik`:

```js
lirik: `[Bait 1]
baris pertama
baris kedua

[Reff]
baris reff pertama
baris reff kedua`
```

- Baris kosong berarti pindah ke slide berikutnya.
- `[Nama]` di baris pertama muncul sebagai label kecil (Bait 1, Reff, Bridge, ...).
- Blok yang lebih dari 5 baris otomatis dipecah.
- Reff yang dinyanyikan berulang tulis ulang sesuai urutan nyanyian.

Simpan file, lalu tekan **F5** di jendela presenter dan jendela layar.

## Animasi sesuai makna lirik

Setiap slide lirik otomatis mendapat adegan latar sesuai kata dalam liriknya:

| Motif | Muncul bila lirik berisi | Adegan |
|---|---|---|
| `bumi` | pulau, benua, dunia, bumi | Bola dunia berputar |
| `surga` | surga, gloria, puji, sembah | Sinar dari langit, awan, kilau naik |
| `mahkota` | raja, panglima, mulia | Mahkota tergambar garis demi garis |
| `bintang` | lahir, terang, damai | Bintang Betlehem dan berkas cahaya |
| `turun` | firman, turun ke bumi, jadi manusia | Cahaya turun sampai ke cakrawala |
| `salib` | mati, bangkit, penebus | Salib dan matahari terbit |
| `ombak` | gunung, laut, bergelora | Pegunungan dan ombak bergulung |
| `sorak` | sorak, serukan, rayakan, sukacita | Konfeti dan letupan cahaya |
| `menara` | menara, pelindung, kekuatan | Perisai bercahaya |
| `hati` | kasih, sobat, janji | Hati berdenyut |

Untuk memilih motif sendiri, tulis `#nama` di label, misalnya `[Reff #ombak]`. Pakai `#polos` untuk tanpa motif.

## Presenter view menampilkan

- Slide yang sedang tampil dan slide berikutnya
- Jam, stopwatch durasi acara, serta timer segmen (berjalan / lewat durasi / posisi terhadap jadwal)
- Keterangan rundown dan pengisi setiap sesi
- Teks lirik saat ini dan berikutnya
- Daftar rundown dan slide yang bisa diklik untuk lompat

# 📚 Guideline Belajar Web Development: Frontend, Backend & Database

Selamat datang di catatan belajarmu! Semua materi, contoh, dan soal latihan ada di folder ini.
Kamu bisa membukanya kapan saja untuk mengulang pelajaran.

**Tujuan akhir:** membangun aplikasi web **full-stack** (frontend + backend + database) dan meng-online-kannya.
👉 Rincian lengkap setiap fase dan case ada di **[ROADMAP.md](ROADMAP.md)**.

> 💡 **Cara membaca file `.md` dengan nyaman di VS Code:**
> Buka file-nya, lalu tekan `Ctrl + Shift + V` untuk melihat tampilan rapi (preview).
>
> 🔍 **Mencari bagian kamus:** tekan `Ctrl + F` dan ketik kodenya lengkap dengan kurung siku, misalnya `[KAMUS-E2]` atau `[PETUNJUK-3]`. Daftar kode ada di awal bagian Kamus setiap case.

---

## 💼 Sedang Dikerjakan: Proyek Klien

👉 **[Toko Sepatu Online "Tapak Nusantara"](client-toko-sepatu.md)**: aplikasi e-commerce full-stack dalam 4 rilis. Klien memberi kebutuhan, dan kamu yang menentukan cara membuatnya.

Proyek ini menggantikan urutan Case 06–20 di bawah. Daftar itu tetap berguna sebagai peta materi kalau butuh belajar topik tertentu.

---

## 🚀 Belajar Lewat Case (Proyek)

Mulai sekarang belajarnya **langsung lewat proyek**. Setiap case adalah "pesanan klien". Konsep baru dijelaskan di dalam case itu (bagian **📖 Kamus Cepat**), tepat saat kamu membutuhkannya.

Hampir semua case membangun **satu proyek yang terus berkembang**: **Kedai Kopi Rimba**. Awalnya website statis, lalu jadi interaktif, punya server, database, login admin, dan akhirnya online.

### Fase 1: HTML & CSS

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 01 | [Website Kedai Kopi Rimba (HTML)](case-01-website-kedai-kopi.md) | Tag semantik, gambar, list, tabel, form | ✅ Selesai (10/10) |
| 02 | [Percantik dengan **Bootstrap**](case-02-bootstrap-kedai-kopi.md) | CDN, utility class, navbar, tabel, form, warna palet | ✅ Selesai (10/10) |
| 03 | Layout responsive dengan grid Bootstrap | `row`/`col`, kartu menu, galeri, tampilan HP | ⏭️ Dilewati. Materi **grid & card** dipindah ke Case 05 Bagian B |
| 04 | Portofolio pribadi (**opsional**) | Bootstrap mandiri, aksesibilitas, SEO dasar | ⏭️ Dilewati (bisa dikerjakan nanti) |

> 📚 Referensi CSS murni (tidak wajib): [Case 02 versi CSS](case-02-css-kedai-kopi.md), berisi kamus box model, flexbox, nested CSS, dan diskusi palet warna.

### Fase 2: Logika Pemrograman & JavaScript

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 05 | [Mesin kasir (`js/kasir.js` di website Kedai Kopi Rimba)](case-05-js-kasir-kedai-kopi.md) | Variabel, if/else, loop, function, array, object, method array, pseudocode, **+ grid & card Bootstrap** | ✅ Selesai |
| 06 | [Menu interaktif & keranjang](case-06-dom-keranjang-kedai-kopi.md) | DOM, event | 📚 Referensi untuk Rilis 1 |
| 07 | Validasi form & penyimpanan browser | Validasi, Date, localStorage, JSON, CRUD | ⬜ |
| 08 | Data menu dari JSON & API cuaca | Async, Promise, async/await, fetch | ⬜ |
| 09 | Laporan penjualan | Problem solving, struktur data, modul | ⬜ |

### Fase 3: Alat Kerja Programmer

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 10 | Upload proyek ke GitHub & online | Terminal, Git, GitHub, npm | ⬜ |

### Fase 4: Backend (Node.js & Express)

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 11 | Server pertama | HTTP, request/response, status code, Node.js | ⬜ |
| 12 | REST API Kedai Kopi | Express, routing, middleware, validasi server, logika bisnis | ⬜ |
| 13 | Frontend ↔ backend | fetch POST, CORS, `.env` | ⬜ |

### Fase 5: Database (SQL & PostgreSQL)

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 14 | Database kedai kopi | SQL dasar, tipe data, constraint | ⬜ |
| 15 | Sistem pesanan & laporan | Relasi, JOIN, GROUP BY, normalisasi, transaction, index | ⬜ |
| 16 | API + database | Koneksi DB, SQL injection, migration, ORM | ⬜ |

### Fase 6: Fitur Full-Stack

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 17 | Login admin & pelanggan | Hashing password, session/JWT, role | ⬜ |
| 18 | Dashboard admin | CRUD lengkap, pagination, upload file, grafik | ⬜ |
| 19 | Audit sebelum rilis | Keamanan (XSS, CSRF, rate limit), testing | ⬜ |

### Fase 7: Deploy & Proyek Akhir

| Case | Proyek | Yang dipelajari | Status |
|------|--------|-----------------|--------|
| 20 | Kedai Kopi Rimba online | Hosting backend & database, production | ⬜ |
| 21 | Proyek akhir ide sendiri | Merancang sistem dari nol | ⬜ |

---

## 📚 Materi Dasar (Referensi)

Materi step-by-step yang sudah selesai. Buka lagi kalau perlu mengingat.

| No | Materi | Status |
|----|--------|--------|
| 00 | [Persiapan Belajar](00-persiapan.md) | ✅ Selesai |
| 01 | [Struktur Dasar HTML](01-struktur-dasar-html.md) | ✅ Selesai (10/10) |
| 02 | [Teks, Heading, dan Link](02-teks-heading-link.md) | ✅ Selesai (10/10) |
| 03 | [Gambar dan List](03-gambar-list.md) | 📖 Referensi untuk Case 01 (latihannya tidak wajib) |

---

## 📁 Cara Menyimpan Pekerjaan

Setiap case dikerjakan di folder sendiri, di luar folder `Guideline`:

```
HTML/
├── Guideline/              ← materi & case (folder ini)
├── 01-struktur-dasar/      ← latihan lama
├── 02-struktur-dasar/      ← latihan lama
└── case-01-Kedai-kopi/     ← Case 01 & 02 (proyek Kedai Kopi Rimba)
    ├── index.html
    ├── menu.html
    ├── reservasi.html
    ├── css/
    └── Asset/
```

> 💡 Mulai Fase 3 (Git), folder belajarmu akan kita jadikan repository Git. Mulai Fase 4, proyek Kedai Kopi Rimba punya folder `frontend/` dan `backend/` sendiri.

---

## 📏 Cara Penilaian

| Jenis | Pengaruh ke nilai | Contoh |
|-------|-------------------|--------|
| ✅ **Requirement inti** | **Dinilai** | Link membuka tab baru, gambar punya `alt`, memakai `<ol>` |
| ❌ **Kesalahan teknis** | **Dinilai** | Tag tidak ditutup, link rusak, gambar tidak muncul |
| 💡 **Saran** | **Tidak dinilai** | Letak tombol/link, teks link, website tujuan, nama `id`, kerapian |

Letak elemen, teks, dan pilihan konten itu **bebas**. Setiap website punya gaya berbeda. Selama requirement terpenuhi dan berfungsi, nilainya penuh.

---

## ✨ Kebiasaan Baik

1. **Ketik sendiri**, jangan copy-paste. Tangan perlu "hafal".
2. Belajar **sedikit tapi rutin** (30–60 menit/hari).
3. Kalau error, coba cari sendiri dulu **15 menit**, baru bertanya.
4. Tidak perlu menghafal **Kamus Cepat** sebelum mulai. Langsung kerjakan, lalu buka kamusnya saat bingung.

# 🗺️ Roadmap Lengkap: Dari HTML sampai Full-Stack

🏠 [Kembali ke README](README.md)

Tujuan akhir: kamu bisa membangun aplikasi web **lengkap**, mulai dari tampilan (frontend), logika server (backend), sampai database, lalu meng-online-kannya (deploy). Dan kamu **paham** setiap barisnya, bukan sekadar menyalin dari AI.

---

## 🧱 Gambaran Besar: Cara Kerja Aplikasi Web

```
   PENGGUNA (browser)                SERVER                     DATABASE
 ┌──────────────────┐   request   ┌──────────────────┐  query  ┌──────────────┐
 │ HTML  = struktur │ ──────────▶ │ Node.js + Express│ ──────▶ │  PostgreSQL  │
 │ CSS   = tampilan │             │  - routing       │         │  - tabel     │
 │ JS    = interaksi│ ◀────────── │  - logika bisnis │ ◀────── │  - relasi    │
 └──────────────────┘  response   │  - validasi      │  data   └──────────────┘
      FRONTEND          (JSON)    │  - autentikasi   │
                                  └──────────────────┘
                                       BACKEND
```

**Contoh nyata di Kedai Kopi Rimba:**
1. Pengunjung mengisi form reservasi lalu klik "Kirim" (**frontend**)
2. Data dikirim ke server. Server mengecek: tanggalnya valid? Meja masih tersedia? (**backend: logika bisnis**)
3. Server menyimpan reservasi ke tabel `reservasi` (**database**)
4. Server membalas "Reservasi berhasil, kode booking RMB-0123" (**response**)
5. Admin login ke dashboard dan melihat semua reservasi hari ini (**autentikasi + query database**)

Itulah yang akan kamu bangun, **sedikit demi sedikit, di proyek yang sama**.

---

## 🧰 Teknologi yang Dipakai (dan Alasannya)

| Bagian | Teknologi | Alasan memilih |
|--------|-----------|----------------|
| Frontend | HTML, **Bootstrap** (framework CSS), JavaScript | HTML & JS fondasi wajib. Bootstrap membuat tampilan rapi tanpa harus menulis CSS dari nol |
| Bahasa backend | **JavaScript (Node.js)** | Bahasanya **sama** dengan frontend, jadi cukup belajar satu bahasa dengan lebih dalam |
| Framework backend | **Express** | Paling populer di Node.js, sederhana, banyak tutorial |
| Database | **PostgreSQL** (SQL) | Database relasional standar industri. SQL-nya berlaku juga untuk MySQL dan SQLite |
| Version control | **Git + GitHub** | Wajib di semua pekerjaan programmer |
| Tes API | Thunder Client / Postman | Mencoba backend tanpa perlu frontend |

> 💬 Konsep backend (HTTP, REST, SQL, autentikasi, keamanan) itu **universal**. Kalau nanti pindah ke PHP/Laravel, Python, atau Go, yang berubah hanya sintaksnya.

---

## 📍 Fase-Fase Belajar

| Fase | Fokus | Case | Estimasi* |
|------|-------|------|-----------|
| **1** | HTML & Bootstrap | 01 – 04 (04 opsional) | 2–4 minggu |
| **2** | Logika pemrograman & JavaScript | 05 – 09 | 6–8 minggu |
| **3** | Alat kerja programmer (Terminal, Git, npm) | 10 | 1 minggu |
| **4** | Backend: Node.js & Express | 11 – 13 | 4–6 minggu |
| **5** | Database: SQL & PostgreSQL | 14 – 16 | 4–6 minggu |
| **6** | Fitur full-stack: autentikasi, admin, keamanan | 17 – 19 | 4–6 minggu |
| **7** | Deploy & proyek akhir mandiri | 20 – 21 | 3–5 minggu |

\* *Dengan belajar sekitar 1 jam per hari. Santai saja, pemahaman lebih penting daripada kecepatan.*

---

## 📦 Fase 1: HTML & CSS

### Case 01: Struktur Website Kedai Kopi Rimba ✅
- **Proyek:** website 3 halaman (beranda, menu, reservasi)
- **Dipelajari:** struktur HTML, tag semantik, gambar, list, tabel, form, validasi bawaan HTML (`required`, `min`, `max`)

> 🔄 **Perubahan (17 Des 2026):** menulis CSS dari nol terlalu memusingkan, jadi Fase 1 sekarang memakai **Bootstrap** (framework CSS). Fasenya lebih singkat, sehingga kamu lebih cepat sampai ke JavaScript dan backend, yang memang tujuan utamamu. Materi CSS murni tetap tersedia sebagai referensi.

### Case 02: Styling dengan Bootstrap 🟡
- **Proyek:** mempercantik website Kedai Kopi Rimba
- **Dipelajari:** memasang library lewat CDN, utility class (spasi, teks, warna), komponen navbar/tabel/form/tombol, menimpa warna Bootstrap dengan palet sendiri, membaca dokumentasi
- **Referensi (opsional):** Case 02 versi CSS murni (box model, flexbox, selector, nested CSS)

### Case 03: Layout Responsive dengan Grid Bootstrap
- **Proyek:** **kartu menu** berjajar (komponen *Card*), halaman galeri foto, banner beranda, tampilan rapi di HP, tablet, dan laptop
- **Dipelajari:**
  - **Sistem grid** Bootstrap: `row`, `col`, 12 kolom, breakpoint (`sm`, `md`, `lg`)
  - Utility flex Bootstrap (`d-flex`, `justify-content-*`, `align-items-*`, `gap-*`)
  - Komponen lanjutan: Card, Carousel/galeri, Badge, Alert
  - Mengecek tampilan di berbagai ukuran layar dengan DevTools
- **Hasil:** website yang tampil rapi di semua ukuran layar

### Case 04: Portofolio Pribadi (Opsional)
- **Proyek:** website portofolio dirimu sendiri memakai Bootstrap, **disusun sendiri** dari dokumentasi
- **Dipelajari:** merencanakan halaman, aksesibilitas dasar (kontras, `alt`), SEO dasar (`meta description`, struktur heading)
- **Catatan:** boleh dilewati dan dikerjakan nanti, setelah punya proyek backend untuk dipamerkan

---

## 🧠 Fase 2: Logika Pemrograman & JavaScript

> ⚠️ **Fase paling penting untuk backend.** Backend pada dasarnya adalah **logika**: mengecek, menghitung, memutuskan, mengolah data. Di fase ini kamu melatih "otot berpikir" programmer.

### Case 05: Logika Dasar: Mesin Kasir Kedai Kopi (tanpa tampilan)
- **Proyek:** program kasir yang berjalan di **console**: menghitung total pesanan, pajak, diskon member, kembalian, dan struk
- **Dipelajari:**
  - Variabel (`let`, `const`), tipe data (string, number, boolean, null, undefined)
  - Operator aritmatika, perbandingan, logika (`&&`, `||`, `!`)
  - Percabangan: `if / else if / else`, `switch`, ternary
  - Perulangan: `for`, `while`, `for...of`
  - **Function**: parameter, return, scope. Memecah masalah besar menjadi fungsi kecil
  - **Array** & **Object**: menyimpan daftar menu dan pesanan
  - Method array: `map`, `filter`, `reduce`, `find`, `sort`
  - Cara berpikir: menulis **pseudocode** sebelum kode, men-debug dengan `console.log`
- **Latihan logika tambahan:** 10–15 soal bertahap (contohnya FizzBuzz, cek bilangan prima, membalik string, mencari nilai terbesar, menghitung kemunculan huruf, mengelompokkan data)

### Case 06: DOM & Event: Menu Interaktif
- **Proyek:** halaman menu Kedai Kopi Rimba jadi interaktif: filter kategori, pencarian menu, **keranjang pesanan** (tambah/kurang/hapus item, total otomatis)
- **Dipelajari:** apa itu DOM, `querySelector`, mengubah teks/class/style, membuat elemen dari data (`createElement`, template string), event (`click`, `input`, `submit`), event delegation, memisahkan **data** dan **tampilan**

### Case 07: Validasi Form & Penyimpanan di Browser
- **Proyek:** form reservasi dengan validasi custom (tanggal tidak boleh lewat, jam harus di dalam jam buka, maksimal 10 orang), pesan error yang jelas, dan daftar reservasi tersimpan di browser
- **Dipelajari:** validasi di sisi klien, regular expression dasar, objek `Date`, `localStorage`, **JSON** (`JSON.stringify` / `JSON.parse`), operasi **CRUD** (Create, Read, Update, Delete) pertama kalimu
- **Kenapa penting:** pola CRUD ini **sama persis** dengan yang nanti kamu buat di backend, hanya tempat penyimpanannya yang pindah dari browser ke database

### Case 08: Asynchronous & Mengambil Data (Fetch API)
- **Proyek:** data menu dipindah ke file `menu.json` lalu dimuat dengan `fetch`. Ditambah widget cuaca dari API publik ("Cuaca cocok untuk es kopi?")
- **Dipelajari:** synchronous vs asynchronous, callback, **Promise**, **`async/await`**, `fetch`, menangani loading & error, `try/catch`, membaca dokumentasi API
- **Kenapa penting:** ini cara frontend "berbicara" dengan backend

### Case 09: Problem Solving & Struktur Data
- **Proyek:** modul **laporan penjualan**: dari data ratusan transaksi, hitung menu terlaris, pendapatan per hari, rata-rata pesanan, jam tersibuk
- **Dipelajari:** memecah masalah, struktur data (array, object/map, set), sorting & searching, kompleksitas sederhana (kenapa satu cara lebih cepat dari yang lain), modul JS (`import`/`export`), menulis kode yang rapi dan mudah dibaca
- **Latihan logika tambahan:** soal-soal ala tes masuk kerja (level mudah–menengah)

---

## 🛠️ Fase 3: Alat Kerja Programmer

### Case 10: Terminal, Git & GitHub, npm
- **Proyek:** semua case sebelumnya dimasukkan ke **Git**, diunggah ke **GitHub**, dan frontend Kedai Kopi Rimba di-online-kan dengan **GitHub Pages**
- **Dipelajari:**
  - Terminal dasar (`cd`, `ls`, `mkdir`, path)
  - Git: `init`, `add`, `commit`, `log`, `branch`, `merge`, menangani **conflict**
  - GitHub: repository, `push`/`pull`, README, `.gitignore`
  - Node.js & **npm**: instalasi, `package.json`, menginstal library
- **Hasil:** link website online pertamamu 🎉

---

## ⚙️ Fase 4: Backend dengan Node.js & Express

### Case 11: Cara Kerja Web & Server Pertama
- **Proyek:** server Node.js sederhana yang menyajikan website Kedai Kopi Rimba dan sebuah endpoint `/api/menu` yang membalas JSON
- **Dipelajari:**
  - **HTTP**: request & response, method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), **status code** (200, 201, 400, 401, 404, 500), header, body
  - URL: domain, path, **query string** (`?kategori=kopi`), **route parameter** (`/menu/5`)
  - Modul bawaan Node.js (`http`, `fs`, `path`)
  - Apa bedanya frontend dan backend, client dan server

### Case 12: REST API dengan Express
- **Proyek:** **API lengkap** untuk Kedai Kopi Rimba (data masih disimpan di file JSON):
  - `GET /api/menu`, `GET /api/menu/:id`, `POST /api/menu`, `PUT /api/menu/:id`, `DELETE /api/menu/:id`
  - `POST /api/reservasi` dengan **logika bisnis**: tanggal tidak boleh lewat, kapasitas meja per jam tidak boleh penuh, kode booking unik
- **Dipelajari:** Express (routing, `req`, `res`), **middleware** (logging, parsing JSON), desain **REST API** yang baik, **validasi input di server** (kenapa validasi frontend saja tidak cukup), **error handling** terpusat, struktur folder (`routes`, `controllers`, `services`), menguji API dengan Thunder Client/Postman

### Case 13: Menghubungkan Frontend ↔ Backend
- **Proyek:** halaman menu mengambil data dari API kamu sendiri, dan form reservasi benar-benar **mengirim** data ke server serta menampilkan balasannya (sukses/gagal)
- **Dipelajari:** `fetch` dengan `POST` + JSON body, **CORS**, menampilkan error dari server ke pengguna, alur data dari ujung ke ujung, environment variable (`.env`)

---

## 🗄️ Fase 5: Database

### Case 14: SQL Dasar
- **Proyek:** merancang dan mengisi database Kedai Kopi Rimba di PostgreSQL: tabel `menu`, `kategori`, `reservasi`
- **Dipelajari:**
  - Apa itu database relasional: tabel, baris, kolom, **tipe data**
  - `CREATE TABLE`, `INSERT`, `SELECT`, `UPDATE`, `DELETE`
  - `WHERE`, `ORDER BY`, `LIMIT`, `LIKE`, `IN`, `BETWEEN`
  - **Constraint**: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`
  - Memakai tool GUI (pgAdmin / DBeaver) dan terminal (`psql`)
- **Latihan:** 30+ soal query bertahap pada data kedai kopi

### Case 15: Relasi, JOIN & Desain Database
- **Proyek:** sistem **pesanan**: tabel `pelanggan`, `pesanan`, `detail_pesanan`, `menu`, dan **laporan penjualan** langsung dari SQL
- **Dipelajari:**
  - Relasi **one-to-many** dan **many-to-many**, **FOREIGN KEY**
  - **JOIN** (`INNER`, `LEFT`), alias
  - **Agregasi**: `COUNT`, `SUM`, `AVG`, `GROUP BY`, `HAVING`
  - **Normalisasi** (kenapa data tidak boleh diulang-ulang), membuat **ERD** (diagram relasi)
  - **Transaction** (`BEGIN` / `COMMIT` / `ROLLBACK`): pesanan dan stok harus berubah bersamaan, atau tidak sama sekali
  - **Index**: membuat query lebih cepat
- **Latihan:** query laporan, misalnya "menu terlaris bulan ini", "pelanggan paling sering datang", "pendapatan per kategori"

### Case 16: Backend + Database
- **Proyek:** API Case 12 diubah dari file JSON menjadi **PostgreSQL**. Reservasi dan pesanan tersimpan **permanen**
- **Dipelajari:** menghubungkan Node.js ke PostgreSQL (library `pg`), **parameterized query**, **SQL injection** (cara kerja serangannya dan cara mencegahnya), **migration** (mengelola perubahan struktur tabel), seeding data awal, transaction dari kode, pengenalan **ORM** (Prisma) beserta kelebihan dan kekurangannya

---

## 🔐 Fase 6: Fitur Full-Stack

### Case 17: Autentikasi & Otorisasi
- **Proyek:** register/login untuk **admin** dan **pelanggan**. Hanya admin yang boleh mengubah menu
- **Dipelajari:** beda **autentikasi** (siapa kamu) dan **otorisasi** (boleh apa), **hashing password** (bcrypt, dan kenapa password tidak boleh disimpan apa adanya), **session & cookie** vs **JWT**, middleware proteksi route, **role** (admin/pelanggan), logout, keamanan cookie

### Case 18: Dashboard Admin
- **Proyek:** halaman admin untuk mengelola menu (CRUD + upload foto), mengonfirmasi/membatalkan reservasi, dan melihat grafik laporan penjualan
- **Dipelajari:** **pagination**, pencarian & filter di server, upload file, status data (*pending → confirmed → done*), menampilkan grafik dari data API

### Case 19: Kualitas & Keamanan
- **Proyek:** "audit" aplikasi Kedai Kopi Rimba sebelum dirilis
- **Dipelajari:**
  - Keamanan: validasi dengan library (Zod), **XSS**, **CSRF**, **rate limiting**, header keamanan (Helmet), menyimpan rahasia di `.env`
  - **Testing**: unit test untuk logika bisnis, integration test untuk API (Vitest/Jest + Supertest)
  - Logging & penanganan error yang rapi
  - Membaca **dokumentasi** dan **pesan error** secara mandiri

---

## 🚀 Fase 7: Deploy & Proyek Akhir

### Case 20: Deploy ke Internet
- **Proyek:** Kedai Kopi Rimba **full-stack online**: backend, database, dan frontend
- **Dipelajari:** hosting backend (Render/Railway), database cloud (Neon/Supabase), environment production vs development, domain, HTTPS, membaca log server saat ada error

### Case 21: Proyek Akhir Mandiri (Capstone)
- **Proyek:** aplikasi full-stack **ide kamu sendiri**, dari perencanaan sampai deploy. Contoh: sistem booking lapangan, aplikasi inventaris toko, manajemen kelas les
- **Dipelajari:** menulis kebutuhan sistem, merancang database & API **sendiri**, membagi pekerjaan menjadi tugas kecil, dokumentasi (README), presentasi proyek
- **Peranku:** hanya sebagai **reviewer** (memeriksa desain dan kode), bukan pemberi jawaban

---

## 🔭 Setelah Roadmap Ini (Opsional)

- **TypeScript**: JavaScript dengan tipe data, sangat umum di industri
- **React / Next.js**: framework frontend modern
- **Docker**: menjalankan aplikasi di "kotak" yang sama di mana pun
- **Cloud & DevOps**: CI/CD, monitoring

---

## 📄 Isi Setiap Dokumen Case

Supaya setiap case **lengkap dan tidak terlalu singkat**, setiap dokumen berisi:

| Bagian | Isi |
|--------|-----|
| 📨 Brief | Cerita kebutuhan "klien" |
| 🎯 Tujuan belajar | Daftar konsep yang dikuasai setelah case ini |
| 📘 Materi Inti / Kamus | Penjelasan konsep dengan bahasa sederhana, analogi, dan contoh kode. Setiap bagian punya **kode pencarian** seperti `[KAMUS-E2]`, `[PETUNJUK-1]` (cari dengan `Ctrl + F`) |
| 🪜 Tahapan | Untuk case besar, pekerjaan dibagi menjadi beberapa **bagian** bertahap |
| ✅ Requirement | Yang dinilai (fungsi dan konsep, bukan selera) |
| 🎁 Bonus | Tantangan tambahan |
| 💡 Petunjuk | Bantuan bertingkat, dibuka hanya saat buntu |
| 🧪 Uji Pemahaman | Soal konsep + kunci jawaban tersembunyi |
| 🤔 Refleksi | Pertanyaan "kenapa", supaya paham, bukan hafal |
| ✍️ Hasil Koreksi | Diisi setelah dikerjakan |

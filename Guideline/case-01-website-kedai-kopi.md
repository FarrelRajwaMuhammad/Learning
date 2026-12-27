# Case 01 — Website Kedai Kopi "Rimba" (HTML)

🏠 [Daftar Materi](README.md) | ➡️ [Case 02](case-02-bootstrap-kedai-kopi.md)

> **Format belajar:** kamu langsung membangun proyek. Konsep baru dijelaskan singkat di bagian **📖 Kamus Cepat** di bawah. Baca saat kamu membutuhkannya, tidak perlu dihafal dulu.

---

## 📨 Brief dari Klien

> "Halo! Saya pemilik **Kedai Kopi Rimba**, kedai kopi kecil yang baru buka. Saya butuh website sederhana supaya orang bisa:
> 1. Kenal kedai saya (cerita singkat, foto, jam buka, alamat)
> 2. Lihat **menu dan harga**
> 3. **Reservasi meja** lewat formulir
>
> Tampilan belum penting, nanti kita percantik. Yang penting **isinya lengkap dan rapi dulu**."

*(Kedai ini fiktif. Isi teks, harga, dan foto bebas kamu karang.)*

---

## 🎯 Yang Akan Kamu Pelajari di Case Ini

| Konsep | Status |
|--------|--------|
| Struktur, heading, paragraf, link | ✅ Sudah dipelajari |
| Gambar `<img>` dan list `<ul>`/`<ol>` | 📖 Ada di [Materi 03](03-gambar-list.md) |
| **Tag semantik** (`<header>`, `<nav>`, `<main>`, `<footer>`, dll.) | 🆕 Kamus Cepat A |
| **Tabel** (`<table>`) | 🆕 Kamus Cepat B |
| **Form** (`<form>`, `<input>`, `<label>`, `<select>`, dll.) | 🆕 Kamus Cepat C |

---

## 📁 Struktur Folder

```
case-01-kedai-kopi/
├── index.html        ← Beranda
├── menu.html         ← Menu & harga
├── reservasi.html    ← Formulir reservasi
└── images/
    └── (foto-foto kamu)
```

---

## ✅ Requirement (yang dinilai)

> Letak elemen, teks, judul, warna kata, dan isi konten **bebas**. Yang dinilai hanya **fungsi dan konsepnya**.

### Semua halaman

1. Memakai struktur semantik: `<header>`, `<nav>`, `<main>`, `<footer>` → *Kamus A*
2. **Navigasi** berisi link ke ketiga halaman, dibuat dengan list (`<ul>` + `<a>`), sama di setiap halaman
3. `<footer>` berisi info hak cipta (misalnya `© 2026 Kedai Kopi Rimba`)
4. Setiap halaman punya `<title>` yang berbeda dan satu `<h1>`

### `index.html`: Beranda

5. Minimal **2 `<section>`** (contohnya "Tentang Kami" dan "Jam Buka & Lokasi")
6. Minimal **1 gambar** dengan `alt` yang deskriptif
7. **Jam buka** ditampilkan dalam bentuk list atau tabel
8. Alamat atau kontak, termasuk minimal 1 link ke luar (misalnya Google Maps atau Instagram) yang terbuka di **tab baru**

### `menu.html`: Menu

9. Menu ditampilkan dalam **tabel** dengan minimal **3 kolom** (misalnya Nama, Keterangan, Harga) dan **5 baris** menu → *Kamus B*
10. Tabel punya baris judul memakai `<th>`
11. Menu dibagi minimal **2 kategori** (misalnya Kopi dan Non-Kopi). Bebas: dua tabel terpisah, atau satu tabel dengan baris kategori

### `reservasi.html`: Formulir

12. Sebuah `<form>` berisi → *Kamus C*:
    - Nama (teks)
    - Email **atau** nomor HP (pakai `type` yang sesuai)
    - Tanggal reservasi
    - Jumlah orang (angka, dengan batas minimal dan maksimal)
    - Pilihan area duduk (pakai `<select>` **atau** radio button)
    - Catatan tambahan (`<textarea>`)
    - Tombol kirim
13. **Setiap input punya `<label>`** yang terhubung (`for` ↔ `id`)
14. Minimal **3 input wajib diisi** (`required`)

---

## 🎁 Bonus (tidak wajib)

- Pakai `<figure>` + `<figcaption>` untuk foto beserta keterangannya
- Tambahkan `<caption>` pada tabel menu
- Pakai `<fieldset>` + `<legend>` untuk mengelompokkan bagian form
- Checkbox "Saya setuju dengan ketentuan reservasi" yang wajib dicentang
- Halaman ke-4 bebas (misalnya galeri foto)

---

## 📖 Kamus Cepat

> 🔍 **Cara mencari cepat:** tekan `Ctrl + F`, lalu ketik kode dari tabel di bawah **diapit kurung siku** `[` `]`. Contoh: untuk KAMUS-C4, ketik kode itu dengan kurung siku di depan dan belakangnya. Yang muncul hanya bagian itu.

| Kode (cari dengan `[ ]`) | Isi |
|------|-----|
| KAMUS-A | Tag semantik |
| KAMUS-B · B1 | Tabel · `colspan`/`rowspan` |
| KAMUS-C · C1 – C7 | Form · atribut · jenis `type` · label · select · radio · textarea · fieldset |
| PETUNJUK-1 · 2 · 3 | Mulai dari mana · letak `<h1>` · cara tes form |

### [KAMUS-A] Tag Semantik: Memberi "Nama" pada Bagian Halaman

Selama ini isi `<body>` langsung berupa heading dan paragraf. Website sungguhan dibagi menjadi beberapa **area** yang punya nama:

```html
<body>
    <header>                       <!-- bagian atas: logo, judul -->
        <h1>Kedai Kopi Rimba</h1>
        <nav>                      <!-- menu navigasi -->
            <ul>
                <li><a href="index.html">Beranda</a></li>
                <li><a href="menu.html">Menu</a></li>
                <li><a href="reservasi.html">Reservasi</a></li>
            </ul>
        </nav>
    </header>

    <main>                         <!-- isi utama halaman (hanya satu) -->
        <section>                  <!-- satu bagian/topik -->
            <h2>Tentang Kami</h2>
            <p>...</p>
        </section>

        <section>
            <h2>Jam Buka</h2>
            <p>...</p>
        </section>
    </main>

    <footer>                       <!-- bagian bawah: hak cipta, kontak -->
        <p>&copy; 2026 Kedai Kopi Rimba</p>
    </footer>
</body>
```

| Tag | Artinya |
|-----|---------|
| `<header>` | Kepala halaman (logo, judul, menu) |
| `<nav>` | Kumpulan link navigasi utama |
| `<main>` | Isi utama. **Hanya satu** per halaman |
| `<section>` | Satu bagian bertema, biasanya diawali heading |
| `<article>` | Konten yang bisa berdiri sendiri (artikel blog, kartu produk) |
| `<aside>` | Konten sampingan (sidebar, info tambahan) |
| `<footer>` | Kaki halaman (hak cipta, kontak, link sosial media) |

**Kenapa tidak pakai `<div>` saja?** Tampilannya sama persis, tapi tag semantik membantu **Google** dan **screen reader** memahami halamanmu, dan membuat kodemu **lebih mudah dibaca**.

> 💡 `&copy;` akan tampil sebagai ©. Ini disebut *HTML entity*. Contoh lain: `&amp;` (&), `&lt;` (<), `&gt;` (>).

---

### [KAMUS-B] Tabel

```html
<table>
    <caption>Menu Kopi</caption>        <!-- judul tabel (opsional) -->
    <thead>                             <!-- bagian kepala tabel -->
        <tr>                            <!-- tr = table row (baris) -->
            <th>Nama</th>               <!-- th = table header (sel judul) -->
            <th>Keterangan</th>
            <th>Harga</th>
        </tr>
    </thead>
    <tbody>                             <!-- bagian isi tabel -->
        <tr>
            <td>Espresso</td>           <!-- td = table data (sel isi) -->
            <td>Kopi pekat satu shot</td>
            <td>Rp18.000</td>
        </tr>
        <tr>
            <td>Kopi Susu Rimba</td>
            <td>Espresso + susu + gula aren</td>
            <td>Rp22.000</td>
        </tr>
    </tbody>
</table>
```

**Cara mengingat:** tabel dibuat **per baris**, bukan per kolom.
`<table>` → `<tr>` (baris) → `<th>`/`<td>` (sel di baris itu)

**[KAMUS-B1] Sel yang melebar:**

```html
<tr>
    <td colspan="3">☕ KOPI</td>      <!-- satu sel selebar 3 kolom -->
</tr>
```

`colspan` = melebar ke samping, `rowspan` = memanjang ke bawah. Cocok untuk baris judul kategori!

> 💡 Tabel tanpa CSS tidak punya garis. Untuk sementara, boleh tambahkan `border="1"` di `<table>` supaya garisnya terlihat. Nanti kita ganti dengan CSS.

> ⚠️ Tabel dipakai untuk **data yang berbentuk tabel** (menu, jadwal, harga), **bukan** untuk mengatur layout halaman.

---

### [KAMUS-C] Form

```html
<form action="#" method="post">

    <label for="nama">Nama lengkap</label>
    <input type="text" id="nama" name="nama" required>

    <label for="email">Email</label>
    <input type="email" id="email" name="email" placeholder="nama@contoh.com">

    <label for="jumlah">Jumlah orang</label>
    <input type="number" id="jumlah" name="jumlah" min="1" max="10">

    <button type="submit">Kirim</button>
</form>
```

**[KAMUS-C1] Atribut penting:**

| Atribut | Gunanya |
|---------|---------|
| `type` | Jenis input (lihat tabel di bawah) |
| `id` | Penghubung dengan `<label for="...">` |
| `name` | Nama data saat form dikirim (wajib supaya datanya terkirim) |
| `placeholder` | Teks contoh samar di dalam kotak |
| `required` | Wajib diisi, browser menolak kirim kalau kosong |
| `min` / `max` | Batas angka atau tanggal |

**[KAMUS-C2] Jenis `type` yang sering dipakai:**

| `type` | Tampilannya |
|--------|-------------|
| `text` | Kotak teks biasa |
| `email` | Teks + dicek apakah formatnya email |
| `tel` | Nomor telepon (di HP muncul keypad angka) |
| `number` | Angka, ada tombol naik-turun |
| `date` | Pemilih tanggal (kalender) |
| `time` | Pemilih jam |
| `password` | Teks tersembunyi (●●●) |
| `checkbox` | Kotak centang (boleh pilih banyak) |
| `radio` | Bulatan pilihan (hanya pilih satu) |

**[KAMUS-C3] Kenapa `<label>` penting?**
- Kalau teks label diklik, kursor otomatis pindah ke inputnya
- *Screen reader* membacakan label saat input dipilih
- Syaratnya: `for` di label **sama** dengan `id` di input

**[KAMUS-C4] Dropdown `<select>`:**

```html
<label for="area">Area duduk</label>
<select id="area" name="area">
    <option value="indoor">Indoor</option>
    <option value="outdoor">Outdoor</option>
    <option value="smoking">Smoking area</option>
</select>
```

**[KAMUS-C5] Radio button** (pilih satu). Kuncinya: semua radio dalam satu grup memakai **`name` yang sama**.

```html
<p>Area duduk:</p>
<input type="radio" id="indoor" name="area" value="indoor">
<label for="indoor">Indoor</label>

<input type="radio" id="outdoor" name="area" value="outdoor">
<label for="outdoor">Outdoor</label>
```

**[KAMUS-C6] Teks panjang `<textarea>`:**

```html
<label for="catatan">Catatan</label>
<textarea id="catatan" name="catatan" rows="4"></textarea>
```

> ⚠️ `<textarea>` **punya** tag penutup, sedangkan `<input>` **tidak**.

**[KAMUS-C7] Mengelompokkan (bonus):**

```html
<fieldset>
    <legend>Data Diri</legend>
    <!-- input nama, email, dll. -->
</fieldset>
```

> 💡 **Ke mana data form dikirim?** Untuk sekarang, belum ke mana-mana (`action="#"`). Mengirim dan menyimpan data membutuhkan **backend** (server), yang dipelajari nanti setelah JavaScript. Yang penting sekarang: formnya lengkap, dan validasi `required`, `min`, `max` berfungsi.

---

## 💡 Petunjuk Kalau Bingung

<details>
<summary>[PETUNJUK-1] Mulai dari mana?</summary>

1. Buat `index.html` lengkap dengan `<header>`, `<nav>`, `<main>`, `<footer>`. Isi `<main>`-nya biarkan sederhana dulu.
2. **Copy** file itu menjadi `menu.html` dan `reservasi.html`. Ganti `<title>`, `<h1>`, dan isi `<main>`-nya saja.
3. Kerjakan isi tiap halaman satu per satu.

Copy-paste kerangka **halamanmu sendiri** itu tidak apa-apa. Website sungguhan juga begitu: header dan footer-nya sama di setiap halaman.

</details>

<details>
<summary>[PETUNJUK-2] Di mana <code>&lt;h1&gt;</code> sebaiknya diletakkan?</summary>

Bebas. Dua pola yang umum:
- `<h1>` berisi nama kedai di dalam `<header>`
- `<h1>` berisi judul halaman ("Menu Kami") di dalam `<main>`

Pilih satu pola dan pakai konsisten di semua halaman.

</details>

<details>
<summary>[PETUNJUK-3] Bagaimana mengetes form?</summary>

- Klik "Kirim" saat input `required` masih kosong → browser seharusnya menolak dan memberi peringatan
- Isi email tanpa `@` → seharusnya ditolak
- Isi jumlah orang di luar batas `min`/`max` → seharusnya ditolak
- Klik teks label → kursor seharusnya pindah ke input-nya

</details>

---

## ✔️ Cek Sendiri Sebelum Lapor

- [✔️ ] Navigasi di ketiga halaman berfungsi
- [✔️ ] Gambar muncul
- [ ✔️] Tabel menu terbaca rapi (pakai `border="1"` sementara)
- [ ] Form menolak dikirim saat input wajib kosong
- [ ] Klik label memindahkan kursor ke input
- [ ] Buka DevTools (`F12`) → tab **Console**: tidak ada error merah

---

## 🔜 Setelah Case Ini

**Case 02:** website Kedai Kopi Rimba yang sama akan kita **percantik dengan CSS** (warna, font, box model, dan layout menu navigasi yang berjajar). Jadi simpan baik-baik hasil case ini!

---

## ✍️ Hasil Koreksi

**Nilai: 7/10** 👍

Bagian **tabel dan form sudah sangat baik**: semua requirement-nya terpenuhi, bahkan lebih (3 kategori menu, `<caption>`, 4 input `required`). Nilai berkurang karena ada **2 kesalahan teknis** dan **beberapa tag semantik yang belum dipakai**.

### 📋 Checklist Requirement

| No | Requirement | Status | Catatan |
|----|-------------|--------|---------|
| 1 | Struktur semantik `<header>` `<nav>` `<main>` `<footer>` | ⚠️ | `<nav>` ✅, tapi `<header>` belum ada di semua halaman. `<main>` hanya ada di `index.html` |
| 2 | Navigasi dengan list, sama di semua halaman | ✅ | |
| 3 | `<footer>` hak cipta | ⚠️ | Ada di `index` dan `menu`, **belum ada di `reservasi.html`** |
| 4 | `<title>` berbeda dan satu `<h1>` per halaman | ✅ | |
| 5 | Minimal 2 `<section>` di beranda | ❌ | Belum ada `<section>` |
| 6 | Gambar dengan `alt` | ✅ | |
| 7 | Jam buka dalam list/tabel | ✅ | Pakai tabel + `<caption>`, mantap |
| 8 | Link keluar di tab baru | ✅ | Google Maps + `target="_blank"` |
| 9 | Tabel menu ≥3 kolom, ≥5 baris | ✅ | |
| 10 | Baris judul `<th>` | ✅ | |
| 11 | Minimal 2 kategori | ✅ | Bahkan 3 (Kopi, Makanan, Platter) |
| 12 | Form lengkap (7 field) | ✅ | |
| 13 | Setiap input punya `<label>` terhubung | ✅ | Semua `for` ↔ `id` cocok |
| 14 | Minimal 3 input `required` | ✅ | 4 input |

### ❌ Kesalahan Teknis

**1. `<h1>` dan `<nav>` diletakkan di dalam `<head>`** (di ketiga halaman)

Ingat Materi 01: `<head>` itu bagian **"di balik layar"**, khusus untuk informasi seperti `<title>` dan `<meta>`. Semua yang **tampil di layar** harus berada di dalam `<body>`.

Browser memang "memaafkan" kesalahan ini dan diam-diam memindahkannya ke `<body>`, jadi tampilannya terlihat normal. Tapi kodenya tidak valid, dan nanti bisa menimbulkan masalah saat memakai CSS dan JavaScript.

Ini sekaligus tempat yang tepat untuk `<header>`:

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kedai Kopi Rimba</title>
</head>

<body>
    <header>
        <h1>Selamat Datang di Kedai Kopi Rimba</h1>
        <nav>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="menu.html">Menu</a></li>
                <li><a href="reservasi.html">Reservasi</a></li>
            </ul>
        </nav>
    </header>

    <main>
        ...
    </main>

    <footer>
        <p>&copy; 2026 Kedai Kopi Rimba</p>
    </footer>
</body>
```

**2. Urutan tag tabel jam buka terbalik** (`index.html`)

`</thead>` ditutup **setelah** `</tbody>`, sehingga `<tbody>` jadi berada di dalam `<thead>`. Ingat aturan bersarang: yang dibuka terakhir, ditutup pertama.

```html
❌ Sekarang:
<thead>
    <tr>...</tr>
<tbody>
    ...
</tbody>
</thead>

✅ Seharusnya:
<thead>
    <tr>...</tr>
</thead>
<tbody>
    ...
</tbody>
```

### 🔧 Yang Perlu Ditambahkan

1. **`<header>`** di ketiga halaman (lihat contoh di atas)
2. **`<main>`** di `menu.html` dan `reservasi.html`, untuk membungkus tabel dan form
3. **`<footer>`** di `reservasi.html`
4. **`<section>`** di `index.html`, misalnya:
   ```html
   <main>
       <section>
           <h2>Tentang Kami</h2>
           <img ...>
           <p>...</p>
       </section>

       <section>
           <h2>Jam Buka</h2>
           <table>...</table>
       </section>

       <section>
           <h2>Kontak</h2>
           <p>...</p>
       </section>
   </main>
   ```

### 💡 Saran (opsional, tidak memengaruhi nilai)

- **`lang="en"` menjadi `lang="id"`**, karena isi website berbahasa Indonesia
- **`width="100%"` pada gambar**: atribut `width` di HTML seharusnya hanya berisi angka piksel. Persentase nanti diatur dengan CSS (Case 02). Kombinasi lebar 100% dan tinggi tetap 340 juga bisa membuat gambar gepeng di layar tertentu
- **Teks `alt`** bisa lebih deskriptif, misalnya `alt="Suasana Kedai Kopi Rimba dengan banyak tanaman hijau"`
- **Nama file gambar**: `Gemini_Generated_Image_u0uvp6...jpeg` sulit dikenali. Coba ganti, misalnya `suasana-kedai.jpeg`
- **`<div class="container">`** di sekitar `<nav>` di `menu` dan `reservasi` tidak ada di `index`. Tidak salah, tapi lebih rapi kalau ketiga halaman sama persis. `class` akan kamu pelajari di Case 02, jadi boleh disimpan dulu
- **`<br>` di antara input form** boleh dipakai untuk sementara. Di Case 02 jarak ini akan diganti dengan CSS
- 3 gambar sudah ada di folder `Asset/`, tapi baru 1 yang dipakai. Mungkin bisa dipakai untuk bonus `<figure>` atau halaman galeri?

### 🔁 Revisi: ✅ Nilai Akhir 10/10 🎉

Semua kesalahan teknis sudah diperbaiki dan semua requirement terpenuhi.

| Perbaikan | Status |
|-----------|--------|
| `<h1>` dan `<nav>` dipindah dari `<head>` ke `<body>` (3 halaman) | ✅ |
| `<header>` membungkus `<h1>` + `<nav>` (3 halaman) | ✅ |
| `<main>` di `menu.html` dan `reservasi.html` | ✅ |
| `<footer>` di `reservasi.html` | ✅ |
| 2 `<section>` di `index.html` | ✅ |
| Urutan `</thead>` → `<tbody>` di tabel jam buka | ✅ |

Struktur ketiga halaman sekarang **konsisten**: `header → main → footer`. Ini fondasi yang bagus untuk Case 02.

**💡 Sisa saran (opsional):**
- `lang="en"` → `lang="id"`
- Di `menu.html`, `<h1>` dan `<h2>` sama-sama berbunyi "Menu Kedai Kopi Rimba". `<h2>` bisa dihapus, atau diganti dengan judul yang lain
- `width="100%"`, `border="1"`, dan `<br>` sebagai pemberi jarak akan **diganti dengan CSS** di Case 02

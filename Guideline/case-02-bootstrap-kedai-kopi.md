# Case 02 — Percantik Kedai Kopi Rimba dengan Bootstrap

⬅️ [Case 01](case-01-website-kedai-kopi.md) | 🏠 [Daftar Materi](README.md) | ➡️ [Case 05](case-05-js-kasir-kedai-kopi.md)

> **Semua yang kamu butuhkan ada di file ini.** Ikuti **Langkah** satu per satu. Setiap langkah sudah berisi contoh kode. Bagian **Contekan Class** di bawah hanya untuk dibuka saat perlu.
>
> 🔍 Cari cepat dengan `Ctrl + F`: ketik kode **dengan kurung siku**, misalnya LANGKAH-4 atau BS-SPASI diapit `[` `]`.

---

## 📨 Brief dari Klien

> "Isinya sudah lengkap! Sekarang tolong **percantik tampilannya** dengan nuansa **alam** (hijau, krem, cokelat kopi). Menu navigasi berjajar dan bisa dipakai di HP, tabel menu enak dibaca, form reservasi rapi, dan isi halaman tidak terlalu melebar."

*(Target tampilannya sama dengan Case 02 versi CSS. Bedanya, sekarang kita memakai **Bootstrap** supaya jauh lebih mudah.)*

---

## 🤔 Apa Itu Bootstrap?

**Bootstrap** adalah kumpulan CSS yang **sudah ditulis oleh orang lain**. Kamu tidak perlu menulis aturan CSS sendiri. Cukup **tambahkan nama class** di HTML.

| Tanpa Bootstrap (CSS sendiri) | Dengan Bootstrap |
|-------------------------------|------------------|
| Tulis `max-width`, `margin: 0 auto`, `padding` di file CSS | `<main class="container">` |
| Tulis `border-collapse`, `padding`, warna `th`, zebra... | `<table class="table table-striped">` |
| Tulis `padding`, `background`, `border-radius`, `:hover`... | `<button class="btn btn-success">` |

**Analogi:** CSS sendiri = memasak dari bahan mentah. Bootstrap = bumbu instan. Hasilnya cepat dan enak, dan kamu masih bisa menambah sedikit bumbu sendiri (warna palet kamu).

> 💬 **Apakah ini "curang"?** Tidak. Bootstrap dipakai di jutaan website dan banyak perusahaan. Programmer backend juga sering memakainya supaya tidak menghabiskan waktu di tampilan.

---

## 🎯 Yang Akan Kamu Pelajari

- Memasang library dari **CDN** (file yang di-host di internet)
- **Utility class**: class kecil untuk satu fungsi (`mt-3` = margin atas, `text-center` = teks di tengah)
- **Komponen** siap pakai: navbar, tabel, form, tombol
- Menimpa warna Bootstrap dengan **warna palet sendiri**
- **Membaca dokumentasi** (keterampilan yang sangat penting untuk backend nanti)

---

## ✅ Requirement (yang dinilai)

> Warna, teks, dan letak bebas. Yang dinilai adalah **fungsinya**.

1. **Bootstrap** terpasang di **ketiga** halaman
2. File **`css/rimba.css`** berisi warna palet kamu, dipasang **setelah** Bootstrap
3. **Bersih dari atribut tampilan lama**: tidak ada `border="1"`, `width`/`height` di `<img>`, dan `<br>` untuk jarak
4. **Navbar Bootstrap**: logo di kiri, menu di kanan, dan berubah menjadi **tombol ☰ (hamburger)** di layar HP
5. Isi halaman **di tengah** memakai `.container`
6. Setiap halaman punya **satu `<h1>`**
7. Gambar **responsif** (tidak gepeng, tidak melebihi layar)
8. **Tabel** memakai class `table` + minimal **1 variasi** (`table-striped`, `table-hover`, dll.)
9. **Form** memakai `form-label`, `form-control`/`form-select`, ada jarak antar-input, dan tombol memakai class `btn`
10. **Footer** berwarna sesuai palet
11. Minimal **3 utility class jarak** dipakai (`mt-…`, `mb-…`, `py-…`, dll.)

---

## 🪜 Langkah Kerja

### 📊 Progres

| Langkah | Isi | Status |
|---------|-----|--------|
| 1 | Pasang Bootstrap | ✅ |
| 2 | Pasang warna palet (`rimba.css`) | ✅ |
| 3 | `.container` + `<h1>` | ✅ |
| 4 | Navbar | ✅ |
| 5 | Beranda: teks, gambar, jarak | ✅ |
| 6 | Tabel | ✅ |
| 7 | Form | ✅ |
| 8 | Footer | ✅ |
| 9 | Cek akhir | ✅ |
| 🎁 | Bonus: layout 2 kolom | ⬜ |

**Aturan main:** satu langkah, simpan, lihat browser, lalu ✅ cek. Baru lanjut ke langkah berikutnya.

---

### [LANGKAH-1] Pasang Bootstrap

**Lakukan** di **ketiga** halaman:

1. Di dalam `<head>`, **ganti** `<link rel="stylesheet" href="css/style.css">` dengan:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
```

2. **Tepat sebelum `</body>`**, tambahkan (dibutuhkan supaya tombol ☰ navbar berfungsi di HP):

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

> 💡 **CDN** = file yang disimpan di server internet. Browser mengunduhnya otomatis, jadi kamu tidak perlu menyimpan file Bootstrap di komputermu. Konsekuensinya, **harus ada internet** saat membuka website.

**✅ Cek:** font di ketiga halaman berubah menjadi lebih modern, dan link tidak lagi biru-ungu standar. Artinya Bootstrap sudah aktif.

---

### [LANGKAH-2] Pasang warna palet sendiri (`rimba.css`)

Bootstrap punya warna bawaan. Supaya bernuansa "Rimba", kita **timpa** dengan sedikit CSS.

1. Buat file **`css/rimba.css`**, lalu salin isi berikut. Ini satu-satunya CSS yang perlu kamu tulis di case ini:

```css
/* ===== Palet Kedai Kopi Rimba ===== */
:root {
    --bs-body-bg: #FAF6EC;      /* background halaman (krem muda) */
    --bs-body-color: #3B2A20;   /* warna teks (espresso) */
}

/* Latar hijau tua: navbar & footer */
.bg-rimba {
    background-color: #386641;
}

/* Judul berwarna hijau tua */
.text-rimba {
    color: #386641;
}

/* Tombol merah bata */
.btn-rimba {
    --bs-btn-bg: #BC4749;
    --bs-btn-border-color: #BC4749;
    --bs-btn-color: #FFFFFF;
    --bs-btn-hover-bg: #9E3A3C;
    --bs-btn-hover-border-color: #9E3A3C;
    --bs-btn-hover-color: #FFFFFF;
    --bs-btn-active-bg: #9E3A3C;
    --bs-btn-active-border-color: #9E3A3C;
}
```

2. Pasang di **ketiga** halaman, **di bawah** link Bootstrap:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/rimba.css">>   <!-- harus SETELAH Bootstrap -->
```

> ❓ **Kenapa harus setelah?** Kalau ada dua aturan yang sama kuat, **yang ditulis terakhir yang menang**. `rimba.css` harus dibaca setelah Bootstrap supaya warnamu menimpa warna bawaan Bootstrap.
>
> 💡 `--bs-body-bg` adalah **variabel** milik Bootstrap. Dengan mengubah satu variabel, seluruh background halaman ikut berubah.

3. File `style.css` yang lama (kosong) boleh dihapus.

**✅ Cek:** background ketiga halaman berubah menjadi krem dan teks menjadi cokelat tua.

---

### [LANGKAH-3] Isi di tengah dengan `.container` + kembalikan `<h1>`

**Lakukan** di **ketiga** halaman:

```html
<main class="container my-5">
    <h1 class="text-rimba mb-4">Selamat Datang di Kedai Kopi Rimba</h1>
    ...
</main>
```

| Class | Artinya |
|-------|---------|
| `container` | Isi dibatasi lebarnya dan ditaruh di tengah, otomatis menyesuaikan ukuran layar |
| `my-5` | Margin atas & bawah besar (`y` = atas-bawah, `5` = paling besar) |
| `text-rimba` | Class buatanmu di `rimba.css` (warna hijau tua) |
| `mb-4` | Margin bawah (`b` = bottom) |

Judul `<h1>` untuk halaman lain bebas, misalnya "Menu Kami" dan "Reservasi Meja".

**✅ Cek:** perlebar dan persempit jendela. Isi selalu di tengah dan tidak menempel ke tepi. Setiap halaman punya satu `<h1>`.

> 🎉 Ini yang tadi membuatmu pusing dengan `max-width` + `margin: 0 auto` + `padding`. Sekarang cukup satu kata: `container`.

---

### [LANGKAH-4] Navbar

Komponen besar seperti navbar **boleh disalin** dari contoh ini (atau dari dokumentasi Bootstrap). Begitulah Bootstrap dipakai di dunia kerja. Yang penting, **pahami arti class-nya** (lihat tabel di bawah).

**Ganti** seluruh isi `<header>` di **ketiga** halaman dengan:

```html
<header>
    <nav class="navbar navbar-expand-lg bg-rimba" data-bs-theme="dark">
        <div class="container">
            <a class="navbar-brand fw-bold" href="index.html">☕ Kedai Kopi Rimba</a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#menuUtama" aria-controls="menuUtama"
                aria-expanded="false" aria-label="Buka menu">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="menuUtama">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link active" aria-current="page" href="index.html">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="menu.html">Menu</a></li>
                    <li class="nav-item"><a class="nav-link" href="reservasi.html">Reservasi</a></li>
                </ul>
            </div>
        </div>
    </nav>
</header>
```

**Arti class-nya:**

| Class / atribut | Artinya |
|-----------------|---------|
| `navbar` | "Ini navbar Bootstrap": logo dan menu otomatis berjajar |
| `navbar-expand-lg` | Menu tampil berjajar di layar **besar** (`lg`). Di layar kecil, menu disembunyikan di balik tombol ☰ |
| `bg-rimba` | Class buatanmu (latar hijau tua) |
| `data-bs-theme="dark"` | Teks navbar dibuat terang, karena latarnya gelap |
| `container` | Isi navbar sejajar dengan isi `main` (latar hijaunya tetap selebar layar) |
| `navbar-brand` | Logo / nama kedai |
| `navbar-toggler` | Tombol ☰ yang hanya muncul di HP |
| `collapse navbar-collapse` + `id="menuUtama"` | Bagian yang disembunyikan/ditampilkan oleh tombol ☰. `data-bs-target="#menuUtama"` harus **sama** dengan `id`-nya |
| `ms-auto` | Margin kiri otomatis, sehingga menu terdorong ke **kanan** (`s` = start/kiri) |
| `active` + `aria-current="page"` | Menandai halaman yang **sedang dibuka** |

> ⚠️ **Pindahkan `active` dan `aria-current="page"`** sesuai halamannya: di `menu.html` ke link Menu, di `reservasi.html` ke link Reservasi.

**✅ Cek:**
- Logo di kiri, menu di kanan, latar hijau
- Persempit jendela browser sampai menu berubah menjadi tombol ☰. Klik tombolnya, dan menu terbuka ke bawah (kalau tidak terbuka, cek `<script>` dari Langkah 1)
- Menu halaman yang sedang dibuka terlihat lebih terang

---

### [LANGKAH-5] Beranda: teks, gambar, jarak (`index.html`)

**a) Gambar responsif.** Hapus `width="100%" height="340"`, lalu ganti class-nya:

```html
<img src="Asset/Gemini_Generated_Image_u0uvp6u0uvp6u0uv.jpeg"
     class="img-fluid rounded shadow-sm mb-3"
     alt="Suasana Kedai Kopi Rimba">
```

| Class | Artinya |
|-------|---------|
| `img-fluid` | Gambar tidak pernah melebihi lebar wadahnya dan proporsinya tetap (tidak gepeng) |
| `rounded` | Sudut membulat |
| `shadow-sm` | Bayangan tipis |

**b) Jarak antar-bagian.** Beri `section` jarak bawah, lalu **hapus semua `<br>`**:

```html
<section class="mb-5">
    <h2 class="text-rimba">Tentang Kami</h2>
    ...
</section>
```

**c) Kontak tanpa `<br>`.** Pisahkan menjadi dua paragraf:

```html
<h3 class="h5 mt-4">Kontak</h3>
<p class="mb-1">Lokasi: <a href="https://maps.app.goo.gl/RB3RBcW6wFpaCxw18" target="_blank">JL Merdeka No. 24, Bandung</a></p>
<p>Hubungi: 08123456789</p>
```

> 💡 `class="h5"` membuat `<h3>` **tampil** seukuran h5, tapi **maknanya** tetap h3. Ingat Materi 02: heading itu soal makna, ukurannya bebas diatur.

**Opsional:** paragraf pembuka yang lebih besar memakai `class="lead"`.

**✅ Cek:** tidak ada `<br>` di `index.html`, gambar mengecil dengan rapi saat jendela disempitkan, dan jarak antar-bagian lega.

---

### [LANGKAH-6] Tabel (`menu.html` + jam buka di `index.html`)

**Lakukan** di **semua** tabel (ada 4):

1. **Hapus** `border="1"`
2. Tambahkan class:

```html
<div class="table-responsive mb-4">
    <table class="table table-striped table-hover caption-top">
        <caption class="fs-5 fw-bold text-rimba">Kopi</caption>
        ...
    </table>
</div>
```

3. **Hapus** `<br>` di antara tabel. Jaraknya sudah diatur oleh `mb-4`.

| Class | Artinya |
|-------|---------|
| `table` | Tabel rapi: ada padding, garis tipis horizontal, lebar penuh |
| `table-striped` | Baris selang-seling warnanya (zebra) |
| `table-hover` | Baris berubah warna saat disentuh kursor |
| `caption-top` | `<caption>` ditaruh di **atas** tabel (bawaannya di bawah) |
| `table-responsive` (di `<div>`) | Di layar HP yang sempit, tabel bisa digeser ke samping, jadi tidak merusak halaman |

**Opsional:** baris judul berwarna gelap dengan `<thead class="table-dark">`.

**✅ Cek:** tabel rapi, baris zebra, efek hover berfungsi, dan tidak ada garis kotak-kotak tebal.

---

### [LANGKAH-7] Form (`reservasi.html`)

**Pola untuk setiap input:** bungkus label + input dengan `<div class="mb-3">`, lalu **hapus semua `<br>`**.

```html
<form action="#" method="post">
    <div class="mb-3">
        <label for="nama" class="form-label">Nama Lengkap</label>
        <input type="text" class="form-control" name="nama" id="nama" required>
    </div>

    <div class="mb-3">
        <label for="area" class="form-label">Area Duduk</label>
        <select class="form-select" name="area" id="area">
            <option value="indoor">Indoor</option>
            ...
        </select>
    </div>

    <div class="mb-3">
        <label for="catatan" class="form-label">Catatan</label>
        <textarea class="form-control" name="catatan" id="catatan" rows="3"></textarea>
    </div>

    <button type="submit" class="btn btn-rimba btn-lg">Kirim Reservasi</button>
</form>
```

| Class | Dipakai di | Artinya |
|-------|-----------|---------|
| `mb-3` | `<div>` pembungkus | Jarak antar-input |
| `form-label` | `<label>` | Label rapi di atas input |
| `form-control` | `<input>`, `<textarea>` | Kotak input rapi, lebar penuh, ada efek fokus |
| `form-select` | `<select>` | Dropdown rapi |
| `btn` + `btn-rimba` | `<button>` | Tombol, dengan warna merah bata dari `rimba.css` |
| `btn-lg` | `<button>` | Tombol ukuran besar |

**Opsional:** supaya form tidak terlalu lebar di layar besar, bungkus `<form>` dengan `<div class="col-lg-6">` di dalam `<div class="row">`.

**✅ Cek:** semua input tersusun rapi ke bawah, ada garis biru/berwarna saat input diklik, dan tombol berubah warna saat di-hover. Validasi `required` tetap berfungsi.

---

### [LANGKAH-8] Footer

**Lakukan** di **ketiga** halaman:

```html
<footer class="bg-rimba text-light py-4 mt-5">
    <div class="container text-center">
        <p class="mb-0">&copy; 2026 Kedai Kopi Rimba</p>
    </div>
</footer>
```

| Class | Artinya |
|-------|---------|
| `bg-rimba` | Latar hijau tua (sama dengan navbar) |
| `text-light` | Teks terang |
| `py-4` | Padding atas & bawah |
| `mt-5` | Jarak dari isi di atasnya |
| `mb-0` | Hapus margin bawah bawaan `<p>` |

**✅ Cek:** footer hijau di ketiga halaman, teks di tengah.

---

### [LANGKAH-9] Cek akhir

- [ ] Bootstrap + `rimba.css` terpasang di 3 halaman (urutannya Bootstrap dulu, lalu `rimba.css`)
- [ ] `<script>` Bootstrap ada di 3 halaman, dan tombol ☰ berfungsi di layar sempit
- [ ] Tidak ada `border="1"`, `width`/`height` di `<img>`, dan `<br>`
- [ ] Menu yang `active` sesuai dengan halamannya
- [ ] Coba buka di HP (atau DevTools → ikon 📱 *Toggle device toolbar*): semuanya tetap rapi
- [ ] Bilang **"sudah"** ke saya untuk dikoreksi 🎉

---

### [LANGKAH-BONUS] Layout 2 kolom: "Tentang Kami"

Gambar di kiri, teks di kanan (di HP otomatis menjadi atas-bawah). Ini pengenalan **sistem grid** Bootstrap, yang akan dipelajari lebih dalam di Case 03.

```html
<section class="mb-5">
    <div class="row align-items-center g-4">
        <div class="col-md-6">
            <img src="..." class="img-fluid rounded shadow-sm" alt="...">
        </div>
        <div class="col-md-6">
            <h2 class="text-rimba">Tentang Kami</h2>
            <p>...</p>
        </div>
    </div>
</section>
```

- `row` = satu baris yang terdiri dari beberapa kolom
- Satu baris Bootstrap dibagi menjadi **12 bagian**. `col-md-6` = 6 dari 12 = **setengah lebar**
- `md` = aturan ini berlaku mulai layar **sedang** (tablet) ke atas. Di HP, kolomnya tersusun ke bawah
- `g-4` = jarak antar-kolom (*gutter*)

---

## 📒 Contekan Class Bootstrap

Buka hanya saat perlu. Daftar lengkap ada di dokumentasi resmi: **getbootstrap.com/docs/5.3**

### [BS-SPASI] Margin & Padding

Rumusnya: **`{properti}{sisi}-{ukuran}`**

| Bagian | Pilihan |
|--------|---------|
| Properti | `m` = margin (jarak **luar**), `p` = padding (jarak **dalam**) |
| Sisi | `t` atas · `b` bawah · `s` kiri (*start*) · `e` kanan (*end*) · `x` kiri+kanan · `y` atas+bawah · (kosong) = semua sisi |
| Ukuran | `0` · `1` · `2` · `3` · `4` · `5` (makin besar makin lebar) · `auto` |

Contoh: `mt-3` = margin atas sedang · `px-4` = padding kiri-kanan · `mb-0` = tanpa margin bawah · `ms-auto` = dorong ke kanan

### [BS-TEKS] Teks

| Class | Fungsi |
|-------|--------|
| `text-center` / `text-start` / `text-end` | Rata tengah / kiri / kanan |
| `fw-bold` / `fw-normal` | Tebal / normal |
| `fst-italic` | Miring |
| `fs-1` … `fs-6` | Ukuran huruf (1 paling besar) |
| `lead` | Paragraf pembuka yang lebih besar |
| `display-1` … `display-6` | Judul ekstra besar (untuk banner) |
| `text-uppercase` | HURUF BESAR |
| `h1` … `h6` (sebagai class) | Tampil seukuran heading tertentu |

### [BS-WARNA] Warna

| Class | Fungsi |
|-------|--------|
| `text-light` / `text-dark` / `text-muted` | Warna teks |
| `bg-light` / `bg-dark` / `bg-white` | Warna latar |
| `bg-rimba`, `text-rimba`, `btn-rimba` | **Class buatanmu** di `rimba.css` |

> 💡 Bootstrap juga punya `text-success`, `bg-success`, `btn-success` (hijau), `btn-danger` (merah), dll. Warnanya tidak sesuai palet kamu, jadi lebih baik pakai class buatanmu.

### [BS-KOMPONEN] Komponen yang Dipakai di Case Ini

| Komponen | Class utama |
|----------|-------------|
| Navbar | `navbar`, `navbar-expand-lg`, `navbar-brand`, `navbar-toggler`, `navbar-nav`, `nav-link` |
| Tabel | `table`, `table-striped`, `table-hover`, `table-responsive` |
| Form | `form-label`, `form-control`, `form-select`, `form-check` (checkbox/radio) |
| Tombol | `btn` + warna (`btn-rimba`) + ukuran (`btn-sm` / `btn-lg`) |
| Gambar | `img-fluid`, `rounded`, `rounded-circle`, `shadow-sm` |
| Layout | `container`, `row`, `col-*` |

Komponen lain yang menarik untuk dicoba: **Card** (kartu menu), **Alert** (pesan), **Badge** (label kecil "Baru!"). Lihat di dokumentasi bagian *Components*.

### [BS-BACA-DOKS] Cara Membaca Dokumentasi Bootstrap

1. Buka **getbootstrap.com/docs/5.3**
2. Cari komponen di menu kiri (misalnya *Components → Card*)
3. Lihat **contoh tampilannya**, lalu salin kode HTML di bawahnya
4. Ganti isinya dengan kontenmu, lalu hapus bagian yang tidak perlu

> 💪 Kemampuan membaca dokumentasi ini **sangat penting**. Nanti di backend kamu akan membaca dokumentasi Express, PostgreSQL, dan lainnya dengan cara yang sama.

---

## 🧪 Uji Pemahaman

1. Apa bedanya memakai Bootstrap dengan menulis CSS sendiri?
2. Apa itu CDN? Apa kekurangannya?
3. Kenapa `rimba.css` harus dipasang **setelah** link Bootstrap?
4. Apa arti class `mt-3`, `px-2`, dan `my-5`?
5. Apa fungsi `container`?
6. Apa fungsi `navbar-expand-lg`? Apa yang terjadi di layar HP?
7. Tombol ☰ tidak bisa diklik. Apa dua kemungkinan penyebabnya?
8. Apa beda `table-striped` dan `table-hover`?
9. Dalam grid Bootstrap, satu baris dibagi menjadi berapa bagian? Apa arti `col-md-4`?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. Bootstrap = CSS yang sudah ditulis orang lain. Kita cukup memakai class-nya di HTML. CSS sendiri = menulis semua aturan dari nol.
2. CDN = file yang di-host di server internet dan diunduh otomatis oleh browser. Kekurangannya: butuh koneksi internet, dan bergantung pada server pihak lain.
3. Karena kalau dua aturan sama kuat, yang ditulis terakhir yang menang. `rimba.css` harus terakhir supaya warnamu menimpa warna Bootstrap.
4. `mt-3` = margin atas ukuran 3. `px-2` = padding kiri & kanan ukuran 2. `my-5` = margin atas & bawah ukuran 5.
5. Membatasi lebar isi, menaruhnya di tengah, dan memberi jarak kiri-kanan, menyesuaikan ukuran layar.
6. Menu tampil berjajar mulai layar besar (`lg`). Di layar yang lebih kecil, menu disembunyikan dan diganti tombol ☰.
7. (a) `<script>` Bootstrap JS belum dipasang. (b) `data-bs-target="#..."` tidak sama dengan `id` pada `<div class="collapse">`.
8. `table-striped` = baris selang-seling warnanya (selalu terlihat). `table-hover` = baris berubah warna hanya saat disentuh kursor.
9. 12 bagian. `col-md-4` = 4 dari 12 = sepertiga lebar, berlaku mulai layar sedang (tablet) ke atas.

</details>

---

## 🤔 Refleksi

1. Bandingkan pengalamanmu: CSS sendiri vs Bootstrap. Mana yang lebih cepat? Mana yang lebih **bebas** diatur?
2. Class Bootstrap seperti `mt-3` dan `d-flex` sebenarnya adalah `margin-top` dan `display: flex` dari CSS. Apakah sekarang istilah CSS yang dulu membingungkan jadi lebih masuk akal?

---

## 📚 Referensi Lama

Case 02 versi CSS murni tetap disimpan di [case-02-css-kedai-kopi.md](case-02-css-kedai-kopi.md), kalau suatu saat kamu ingin memahami **apa yang terjadi di balik** class Bootstrap.

---

## ✍️ Hasil Koreksi

**Nilai: 10/10** 🎉

Website Kedai Kopi Rimba sekarang tampil rapi dengan palet "alam" kamu, dan responsif di HP. Kamu mengerjakan Langkah 1–8 dengan cepat dan langsung memperbaiki semua catatan.

### 📋 Checklist Requirement

| No | Requirement | Status |
|----|-------------|--------|
| 1 | Bootstrap (CSS + JS) di 3 halaman | ✅ |
| 2 | `rimba.css` berisi palet, dipasang setelah Bootstrap | ✅ |
| 3 | Bersih dari `border="1"`, `width`/`height` di `<img>`, dan `<br>` | ✅ (dicek otomatis: 0 di semua file) |
| 4 | Navbar: logo kiri, menu kanan, tombol ☰ di HP | ✅ |
| 5 | Isi di tengah dengan `.container` | ✅ |
| 6 | Satu `<h1>` per halaman | ✅ |
| 7 | Gambar responsif (`img-fluid`) | ✅ |
| 8 | Tabel `table` + variasi (`table-striped`, `table-hover`) | ✅ |
| 9 | Form `form-label`, `form-control`, `form-select`, `btn` | ✅ |
| 10 | Footer berwarna palet | ✅ |
| 11 | Minimal 3 utility class jarak | ✅ (`my-5`, `mb-3`, `mb-4`, `mt-4`, `py-4`, `mt-5`, …) |

**Kesalahan teknis:** tidak ada. Semua tag pembuka dan penutup seimbang di ketiga file.

### 🔁 Perbaikan dari Pengecekan Sebelumnya

| Perbaikan | Status |
|-----------|--------|
| `<script>` Bootstrap di `menu.html` & `reservasi.html` | ✅ |
| `<caption>` dobel di tabel Platter | ✅ |
| `</div>` pembungkus tabel jam buka | ✅ |
| `active` dipindah ke halaman yang sesuai | ✅ |

### 💡 Saran (opsional, tidak memengaruhi nilai)

- **`aria-current="page"`** masih tertinggal di link **Home** pada `menu.html` dan `reservasi.html`. Class `active` sudah pindah, tapi atribut ini juga perlu ikut pindah. Atribut ini dibacakan oleh *screen reader* sebagai "halaman saat ini", jadi sekarang pengguna tunanetra akan mengira mereka sedang di Home.
- `lang="en"` → `lang="id"` di ketiga halaman.
- 🎁 Bonus layout 2 kolom (`[LANGKAH-BONUS]`) belum dicoba. Ini latihan pemanasan yang pas untuk Case 03.

# Case 02 — Percantik Kedai Kopi Rimba dengan CSS

⬅️ [Case 01](case-01-website-kedai-kopi.md) | 🏠 [Daftar Materi](README.md)

> 📚 **File ini sekarang REFERENSI.** Case 02 dikerjakan dengan **Bootstrap**: buka **[case-02-bootstrap-kedai-kopi.md](case-02-bootstrap-kedai-kopi.md)**. File ini disimpan untuk memahami CSS di balik layar kalau suatu saat kamu penasaran.

> **Format belajar:** sama seperti Case 01. Langsung kerjakan, lalu buka **📖 Kamus Cepat** saat butuh.
>
> 🪜 **Bingung mulai dari mana?** Ikuti **[Urutan Kerja Langkah demi Langkah](case-02-langkah-kerja.md)**. Setiap langkah hanya menyebut satu bagian kamus yang perlu dibaca.

---

## 📨 Brief dari Klien

> "Wah, isinya sudah lengkap! Sekarang tolong **percantik tampilannya**. Nama kedai saya **Rimba** (hutan), jadi saya ingin nuansa **alam**: hangat, tenang, ada sentuhan hijau atau cokelat kopi.
>
> Yang saya minta:
> - Menu navigasi **berjajar ke samping**, bukan daftar bullet
> - Tabel menu **enak dibaca**, jangan garis kotak-kotak kaku
> - Form reservasi **rapi**, tombolnya menarik
> - Isi halaman **tidak terlalu melebar** di layar besar"

*(Warna, font, dan gaya bebas kamu tentukan sendiri. Kamu desainernya!)*

---

## 🎯 Yang Akan Kamu Pelajari

| Konsep | Kamus |
|--------|-------|
| Menghubungkan file CSS | A |
| Anatomi aturan CSS & **selector** (tag, class, id, keturunan) | B |
| **Warna** & **satuan** (`px`, `rem`, `%`) | C |
| **Font** & teks | D |
| **Box model** (`margin`, `padding`, `border`) | E |
| **`display`** (block, inline, inline-block) | F |
| **`:hover`** (efek saat kursor di atas elemen) | G |
| Merapikan **tabel**, **form**, dan **gambar** | H, I, J |
| Debug CSS dengan **DevTools** | K |

---

## 📁 Struktur Folder

Lanjutkan di folder yang **sama** dengan Case 01. Tambahkan folder `css/`:

```
case-01-Kedai-kopi/
├── index.html
├── menu.html
├── reservasi.html
├── css/
│   └── style.css      ← BARU: satu file CSS untuk semua halaman
└── Asset/
```

> 💡 Mau menyimpan versi HTML murni Case 01? Copy dulu foldernya, misalnya menjadi `case-02-kedai-kopi-css/`, lalu kerjakan di salinannya.

---

## ✅ Requirement (yang dinilai)

> Warna, font, ukuran, dan gaya **bebas**. Yang dinilai: **konsepnya dipakai dan berfungsi**.

### Dasar

1. **Satu file CSS eksternal** (`style.css`) dihubungkan ke **ketiga halaman** → *Kamus A*
2. Tidak ada CSS di atribut `style="..."` dan tidak ada tag `<style>`. Semua CSS ada di `style.css`
3. **Hapus atribut tampilan dari HTML**: `border="1"` pada tabel, dan `width`/`height` pada gambar. Semuanya diganti dengan CSS

### Warna & Teks

4. Minimal **3 warna** dipakai (misalnya latar, teks, aksen) → *Kamus C*
5. `font-family` diatur untuk seluruh halaman. Heading memakai **font yang berbeda** dari teks biasa → *Kamus D*

### Layout & Box Model

6. Isi halaman **tidak melebar penuh** di layar besar (pakai `max-width`) dan **berada di tengah** → *Kamus E*
7. `<header>` dan `<footer>` punya **latar berbeda** dari isi halaman, dengan `padding`
8. **Tidak ada `<br>` untuk memberi jarak**. Semua jarak memakai `margin`/`padding`

### Navigasi

9. Menu navigasi **berjajar horizontal**, **tanpa bullet**, dan link **tanpa garis bawah** → *Kamus F*
10. Link navigasi punya **efek `:hover`** → *Kamus G*

### Tabel, Form, Gambar

11. Tabel: garis tidak dobel (`border-collapse`), sel punya `padding`, dan baris judul (`<th>`) tampil berbeda → *Kamus H*
12. Form: setiap pasangan label + input tampil **di barisnya sendiri** tanpa `<br>`, input punya `padding`, dan tombol diberi gaya + efek `:hover` → *Kamus I*
13. Gambar **tidak gepeng** dan tidak melebihi lebar wadahnya → *Kamus J*

### Selector

14. Minimal **2 selector class** (`.nama-class`) dipakai dan benar-benar berpengaruh → *Kamus B*

---

## 🎁 Bonus (tidak wajib)

- Pakai **Google Fonts**
- Pakai **CSS variable** untuk palet warna (`--warna-utama`)
- Sudut membulat (`border-radius`) dan bayangan (`box-shadow`)
- Baris tabel **zebra** (selang-seling warna) dengan `:nth-child(even)`
- Tandai halaman yang **sedang aktif** di navigasi (misalnya class `.aktif`)
- Efek transisi halus saat hover (`transition`)

---

## 📖 Kamus Cepat

> 🔍 **Cara mencari cepat:** tekan `Ctrl + F`, lalu ketik kode dari tabel di bawah **diapit kurung siku** `[` `]`. Contoh: untuk KAMUS-E2, ketik kode itu dengan kurung siku di depan dan belakangnya. Yang muncul hanya bagian itu.

| Kode (cari dengan `[ ]`) | Isi |
|------|-----|
| KAMUS-A | Menghubungkan CSS ke HTML |
| KAMUS-B · B1 · B2 | Selector · jenis selector · aturan yang bentrok |
| KAMUS-C · C1 · C2 | Warna & satuan · cara menulis warna · satuan ukuran |
| KAMUS-D · D1 | Font & teks · Google Fonts |
| KAMUS-E · E1 · E2 | Box model · `box-sizing` · **isi di tengah (max-width)** |
| KAMUS-F · F1 · F2 | `display` · navigasi horizontal · form tanpa `<br>` |
| KAMUS-G · G1 | `:hover` · `transition` |
| KAMUS-H | Merapikan tabel |
| KAMUS-I | Merapikan form |
| KAMUS-J · J1 · J2 | Gambar tidak gepeng · proporsi asli · `object-fit` |
| KAMUS-K · K1 | Debug DevTools · checklist CSS tidak jalan |
| KAMUS-L · L1 · L2 · L3 | **Nested CSS** · tanda `&` · nesting dengan class · aturan pakai |
| KAMUS-M · M1 – M5 | **Flexbox navbar** · logo kiri menu kanan · `gap` · isi navbar di tengah · area klik · **logo & menu terlalu jauh** |
| WARNA · WARNA-1 sampai 5 | Diskusi palet warna |
| PETUNJUK-1 · 2 · 3 | Urutan kerja · susunan file CSS · header/footer di tengah |

### [KAMUS-A] Menghubungkan CSS ke HTML

Ada 3 cara, tapi **pakai cara eksternal**:

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kedai Kopi Rimba</title>
    <link rel="stylesheet" href="css/style.css">   <!-- ← ini -->
</head>
```

| Cara | Contoh | Pakai? |
|------|--------|--------|
| **Eksternal** | `<link rel="stylesheet" href="css/style.css">` | ✅ Satu file untuk semua halaman |
| Internal | `<style> ... </style>` di dalam `<head>` | ❌ Hanya berlaku di satu halaman |
| Inline | `<p style="color: red">` | ❌ Berantakan, sulit diubah |

**Keuntungan eksternal:** ganti warna di satu file, dan ketiga halaman langsung ikut berubah.

> ⚠️ `href` memakai aturan **path** yang sama seperti link dan gambar. Kalau CSS tidak berpengaruh sama sekali, 90% penyebabnya path yang salah.

---

### [KAMUS-B] Anatomi CSS & Selector

```css
h1 {
    color: green;
    font-size: 32px;
}
```

```
h1          {   color   :   green   ;   }
│               │           │       │
selector        properti    nilai   titik koma (wajib di akhir tiap baris)
(siapa?)        (apa?)      (jadi apa?)
```

**[KAMUS-B1] Jenis selector:**

| Selector | Contoh | Memilih |
|----------|--------|---------|
| Tag | `p { }` | **Semua** `<p>` |
| Class | `.harga { }` | Semua elemen dengan `class="harga"` |
| ID | `#nama { }` | Satu elemen dengan `id="nama"` |
| Keturunan | `nav a { }` | Semua `<a>` yang ada **di dalam** `<nav>` |
| Grup | `h1, h2, h3 { }` | Semua `h1`, `h2`, **dan** `h3` sekaligus |

**Class** adalah selector yang paling sering dipakai. Satu class boleh dipakai banyak elemen, dan satu elemen boleh punya banyak class:

```html
<p class="catatan penting">...</p>
```

```css
.catatan  { font-size: 14px; }
.penting  { color: red; }
```

> 💡 Nama class: huruf kecil dan `-`, contohnya `.menu-kopi`. Ingat, `.Gambar1` dan `.gambar1` itu **berbeda**.

**[KAMUS-B2] Kalau ada aturan yang bentrok, siapa yang menang?**
1. Selector yang lebih **spesifik** menang: `#id` > `.class` > `tag`
2. Kalau sama kuat, yang ditulis **paling bawah** yang menang

Komentar di CSS: `/* ini komentar */`

---

### [KAMUS-C] Warna & Satuan

**[KAMUS-C1] Cara menulis warna:**

```css
color: green;                /* nama warna */
color: #2f5d3a;              /* hex, yang paling sering dipakai */
color: rgb(47, 93, 58);      /* rgb */
color: rgba(0, 0, 0, 0.5);   /* rgb + transparansi (0 = bening, 1 = pekat) */
```

| Properti | Mengubah |
|----------|----------|
| `color` | Warna **teks** |
| `background-color` | Warna **latar** |

> 🎨 Bingung memilih warna? Coba [coolors.co](https://coolors.co). Untuk nuansa alam/kopi: hijau tua, krem, cokelat, putih gading.
>
> ⚠️ Pastikan teks tetap **mudah dibaca**: teks gelap di atas latar terang, atau sebaliknya.

**[KAMUS-C2] Satuan ukuran:**

| Satuan | Artinya | Cocok untuk |
|--------|---------|-------------|
| `px` | Piksel, ukurannya tetap | border, detail kecil |
| `rem` | Kelipatan ukuran font dasar (biasanya 1rem = 16px) | ukuran font, jarak |
| `%` | Persentase dari wadahnya | lebar |

---

### [KAMUS-D] Font & Teks

```css
body {
    font-family: Georgia, serif;
    font-size: 1rem;
    line-height: 1.6;       /* jarak antarbaris, membuat teks lebih enak dibaca */
}

h1, h2, h3 {
    font-family: "Trebuchet MS", sans-serif;
}
```

**Kenapa ada beberapa font dipisah koma?** Itu cadangan. Kalau font pertama tidak tersedia di komputer pengunjung, browser memakai font berikutnya.

| Properti | Contoh | Gunanya |
|----------|--------|---------|
| `font-size` | `1.5rem` | Ukuran huruf |
| `font-weight` | `bold`, `400`, `700` | Ketebalan |
| `font-style` | `italic` | Miring |
| `text-align` | `center`, `left`, `right` | Rata teks |
| `text-decoration` | `none`, `underline` | Garis bawah (`none` untuk menghapus garis link) |
| `text-transform` | `uppercase` | HURUF BESAR SEMUA |
| `letter-spacing` | `1px` | Jarak antarhuruf |

**[KAMUS-D1] Google Fonts (bonus):** buka [fonts.google.com](https://fonts.google.com), pilih font, lalu salin `<link>` yang diberikan ke `<head>` (**di atas** link `style.css`), dan pakai nama font-nya di `font-family`.

---

### [KAMUS-E] Box Model: Konsep CSS Paling Penting

**Setiap elemen** di halaman adalah sebuah **kotak** dengan 4 lapisan:

```
┌──────────────────────────────────┐
│            MARGIN                │  ← jarak di LUAR kotak (dengan elemen lain)
│   ┌──────────────────────────┐   │
│   │         BORDER           │   │  ← garis tepi kotak
│   │   ┌──────────────────┐   │   │
│   │   │     PADDING      │   │   │  ← jarak di DALAM kotak (antara isi dan tepi)
│   │   │  ┌────────────┐  │   │   │
│   │   │  │  CONTENT   │  │   │   │  ← isi (teks/gambar)
│   │   │  └────────────┘  │   │   │
│   │   └──────────────────┘   │   │
│   └──────────────────────────┘   │
└──────────────────────────────────┘
```

**Analogi:** foto dalam bingkai yang digantung di dinding.
- **Content** = fotonya
- **Padding** = kertas putih di sekitar foto (bagian dalam bingkai)
- **Border** = bingkainya
- **Margin** = jarak bingkai dengan bingkai lain di dinding

```css
.kartu {
    padding: 16px;                 /* semua sisi */
    padding: 10px 20px;            /* atas-bawah 10, kiri-kanan 20 */
    padding: 5px 10px 15px 20px;   /* atas, kanan, bawah, kiri (searah jarum jam) */
    padding-top: 10px;             /* satu sisi saja */

    border: 2px solid #2f5d3a;     /* tebal, gaya, warna */
    border-radius: 8px;            /* sudut membulat */

    margin: 20px 0;                /* atas-bawah 20, kiri-kanan 0 */
}
```

**[KAMUS-E1] Trik wajib: membuat ukuran lebih mudah dihitung.** Taruh di **paling atas** `style.css`:

```css
* {
    box-sizing: border-box;
}
```

Tanpa ini, `width: 300px` + `padding: 20px` = lebar sebenarnya **340px** (membingungkan). Dengan `border-box`, lebarnya tetap **300px** dan padding "masuk ke dalam".

**[KAMUS-E2] Membuat isi berada di tengah dengan lebar maksimal:**

```css
main {
    max-width: 900px;   /* tidak lebih lebar dari 900px */
    margin: 0 auto;     /* atas-bawah 0, kiri-kanan "otomatis" = tengah */
    padding: 0 16px;    /* supaya teks tidak menempel di tepi layar HP */
}
```

> 💡 Browser memberi **margin bawaan** pada `body` (sekitar 8px), sehingga header tidak menempel di tepi layar. Hilangkan dengan `body { margin: 0; }`.

---

### [KAMUS-F] `display`: Bagaimana Elemen Berbaris

| Nilai | Perilaku | Contoh elemen bawaan |
|-------|----------|----------------------|
| `block` | Mengambil **satu baris penuh**, elemen berikutnya turun ke bawah | `<h1>`, `<p>`, `<div>`, `<li>`, `<section>` |
| `inline` | Berjajar **di dalam baris** seperti kata. `width`/`height`/margin atas-bawah **diabaikan** | `<a>`, `<strong>`, `<label>`, `<img>` |
| `inline-block` | Berjajar seperti inline, tapi **bisa diberi** ukuran dan padding penuh | — |
| `none` | **Disembunyikan** | — |

**[KAMUS-F1] Resep menu navigasi horizontal:**

```css
nav ul {
    list-style: none;        /* hapus bullet */
    padding: 0;              /* hapus jarak kiri bawaan list */
    margin: 0;
}

nav li {
    display: inline-block;   /* item list berjajar ke samping */
}

nav a {
    display: inline-block;   /* supaya padding-nya terasa penuh */
    padding: 8px 16px;
    text-decoration: none;   /* hapus garis bawah */
}
```

> 🔜 Di **Case 03** kamu akan belajar **Flexbox**, cara modern yang lebih kuat untuk menyusun elemen berjajar.

**[KAMUS-F2] Resep form (label + input satu baris sendiri, tanpa `<br>`):**

```css
label {
    display: block;          /* label jadi satu baris penuh */
    margin-top: 12px;
}
```

---

### [KAMUS-G] `:hover` dan Pseudo-class Lain

**Pseudo-class** = gaya untuk **kondisi tertentu** dari sebuah elemen.

```css
nav a:hover {
    background-color: #2f5d3a;
    color: white;
}
```

| Pseudo-class | Kondisi |
|--------------|---------|
| `:hover` | Kursor sedang di atas elemen |
| `:focus` | Elemen sedang aktif diketik/dipilih (input, link via `Tab`) |
| `:nth-child(even)` | Elemen urutan genap (2, 4, 6, ...) |
| `:first-child` / `:last-child` | Anak pertama / terakhir |

**[KAMUS-G1] Bonus `transition`** supaya perubahannya halus:

```css
nav a {
    transition: background-color 0.3s;
}
```

---

### [KAMUS-H] Merapikan Tabel

```css
table {
    border-collapse: collapse;   /* gabungkan garis dobel menjadi satu */
    width: 100%;
    margin-bottom: 24px;
}

th, td {
    padding: 10px 12px;
    border-bottom: 1px solid #ddd;   /* garis tipis horizontal saja */
    text-align: left;
}

th {
    background-color: #2f5d3a;
    color: white;
}

caption {
    font-weight: bold;
    text-align: left;
    padding: 8px 0;
}

/* Bonus: zebra */
tbody tr:nth-child(even) {
    background-color: #f5f0e8;
}
```

> Jangan lupa **hapus `border="1"`** dari HTML-nya!

---

### [KAMUS-I] Merapikan Form

```css
input, select, textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-family: inherit;    /* ikut font halaman (bawaannya beda!) */
    font-size: 1rem;
}

input:focus, select:focus, textarea:focus {
    border-color: #2f5d3a;
    outline: none;
}

button {
    margin-top: 16px;
    padding: 12px 24px;
    background-color: #2f5d3a;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;         /* kursor berubah jadi tangan */
    font-size: 1rem;
}

button:hover {
    background-color: #1e3d26;
}
```

> ⚠️ Kalau kamu memakai `outline: none`, **wajib** beri pengganti tanda fokus (misalnya `border-color`). Pengguna keyboard perlu tahu input mana yang sedang aktif.

---

### [KAMUS-J] Gambar yang Tidak Gepeng

**Masalah di Case 01:** `width="100%"` + `height="340"` membuat gambar bisa tertarik atau gepeng.

**[KAMUS-J1] Solusi 1: ikuti proporsi asli**

```css
img {
    max-width: 100%;   /* tidak pernah lebih lebar dari wadahnya */
    height: auto;      /* tinggi menyesuaikan, proporsi tetap */
    display: block;
}
```

**[KAMUS-J2] Solusi 2: tinggi tetap, tapi gambar dipotong rapi (bukan ditarik)**

```css
.foto-banner {
    width: 100%;
    height: 340px;
    object-fit: cover;   /* isi kotak, potong kelebihannya, tidak gepeng */
    border-radius: 8px;
}
```

---

### [KAMUS-K] Debug CSS dengan DevTools

CSS sering "tidak jalan". Ini cara mencari tahu penyebabnya:

1. Klik kanan elemen → **Inspect** (atau `F12`)
2. Di panel kanan (**Styles**) terlihat semua CSS yang berlaku untuk elemen itu
3. Aturan yang **dicoret** = kalah oleh aturan lain (lihat Kamus B: siapa yang menang)
4. Ada **ikon ⚠️** = nama properti atau nilainya salah ketik
5. Kamu bisa **mengubah nilai langsung** di DevTools untuk mencoba-coba (tidak tersimpan, lalu salin yang cocok ke `style.css`)
6. Tab **Computed** menampilkan diagram **box model** elemen tersebut

**[KAMUS-K1] Checklist kalau CSS tidak berpengaruh:**
- [ ] Path di `<link href="...">` benar?
- [ ] File sudah disimpan (`Ctrl + S`)?
- [ ] Ada `;` di akhir setiap baris? Kurung `{ }` lengkap?
- [ ] Nama class di HTML dan CSS sama persis (huruf besar/kecil)?
- [ ] Di CSS pakai titik (`.kartu`), di HTML tanpa titik (`class="kartu"`)?

---

### [KAMUS-L] Nested CSS (CSS Bersarang)

**Masalahnya:** saat menata navbar, kamu menulis `nav` berulang-ulang:

```css
nav { ... }
nav ul { ... }
nav li { ... }
nav a { ... }
nav a:hover { ... }
```

**Nested CSS** memungkinkan kamu menulis aturan **di dalam** aturan lain, mengikuti bentuk HTML-nya:

```css
nav {
    background-color:   ;

    ul {                      /* = nav ul */
        list-style: none;
        padding: 0;
        margin: 0;
    }

    li {                      /* = nav li */
        display: inline-block;
    }

    a {                       /* = nav a */
        color: white;
        text-decoration: none;

        &:hover {             /* = nav a:hover */
            color: #A7C957;
        }
    }
}
```

**[KAMUS-L1] Tanda `&`**

`&` artinya **"elemen induk ini sendiri"**. Tanda ini wajib dipakai untuk menempelkan sesuatu **tanpa spasi** ke induknya:

| Ditulis di dalam `a { }` | Hasilnya | Artinya |
|--------------------------|----------|---------|
| `&:hover { }` | `a:hover` | Saat kursor di atas link itu |
| `&.aktif { }` | `a.aktif` | Link yang **juga** punya class `aktif` |
| `.ikon { }` | `a .ikon` | Elemen `.ikon` **di dalam** link (ada spasi) |

> ⚠️ Lupa `&` pada `:hover` adalah kesalahan yang paling sering terjadi. Tanpa `&`, hasilnya `a :hover` (ada spasi), artinya "elemen **di dalam** `a` yang di-hover", sehingga efeknya tidak muncul.

**[KAMUS-L2] Nesting dengan class**

Kalau HTML-mu memakai class, nesting-nya juga memakai class:

```html
<nav>
    <a href="index.html" class="logo">KPR</a>
    <ul class="navlink">
        <li><a href="menu.html">Menu</a></li>
    </ul>
</nav>
```

```css
nav {
    .logo { ... }             /* = nav .logo */

    .navlink {                /* = nav .navlink */
        li { ... }            /* = nav .navlink li */
        a { ... }             /* = nav .navlink a */
    }
}
```

**[KAMUS-L3] Aturan pakai**

- ✅ Didukung semua browser modern (Chrome, Edge, Firefox, Safari versi 2023 ke atas)
- ✅ Cocok untuk satu "komponen" seperti navbar, kartu, atau form
- ⚠️ **Jangan terlalu dalam.** Maksimal 2–3 tingkat. Kalau lebih dalam, selector-nya jadi panjang, terlalu spesifik (lihat KAMUS-B2), dan susah ditimpa
- 💬 Di dunia kerja kamu juga akan menemui **Sass/SCSS**, yang sudah memakai nesting sejak lama. Konsepnya sama

---

### [KAMUS-M] Flexbox Singkat: Logo di Kiri, Menu di Kanan

> 🔜 Flexbox dibahas lengkap di **Case 03**. Bagian ini hanya "resep cepat" untuk navbar.

**Masalahnya:** `<a class="logo">` dan `<ul>` tidak bisa diatur jaraknya dengan mudah memakai `display: inline-block`. Untuk menyusun elemen **berjajar dan mengatur jaraknya**, gunakan **Flexbox**.

**Cara kerjanya:** beri `display: flex` pada **induk**, maka semua **anak langsungnya** berjajar ke samping.

```
<nav>  ← induk (display: flex)
 ├── .logo   ← anak 1
 └── ul      ← anak 2
```

**[KAMUS-M1] Logo kiri, menu kanan: `justify-content`**

```css
nav {
    display: flex;
    justify-content: space-between;   /* anak pertama di kiri, terakhir di kanan */
    align-items: center;              /* sejajarkan di tengah secara vertikal */
}
```

| `justify-content` | Hasil |
|-------------------|-------|
| `flex-start` (bawaan) | `[Logo][Menu]` semua menempel di kiri |
| `space-between` | `[Logo]..........[Menu]` |
| `center` | `.....[Logo][Menu].....` |
| `flex-end` | `[Logo][Menu]` semua di kanan |

**[KAMUS-M2] Jarak antar-item menu: `gap`**

`<ul>` juga bisa dijadikan flex, supaya `<li>` berjajar **tanpa** `inline-block`, dengan jarak yang rapi:

```css
.navlink {
    display: flex;
    gap: 24px;          /* jarak ANTAR item, tidak ada jarak di ujung */
    list-style: none;
    margin: 0;
    padding: 0;
}
```

> 💡 `gap` lebih rapi daripada `margin` di setiap `<li>`, karena jaraknya **hanya di antara** item. Tidak ada sisa jarak di item pertama atau terakhir.

**[KAMUS-M3] Isi navbar di tengah, tapi latarnya tetap selebar layar**

Gabungkan dengan KAMUS-E2. Ada dua cara:

**Cara 1:** latar di `<header>`, lalu `<nav>` dibatasi lebarnya:

```css
header {
    background-color: #386641;     /* latar selebar layar */
}

nav {
    max-width: 900px;              /* isi navbar dibatasi */
    margin: 0 auto;                /* dan ditaruh di tengah */
    padding: 12px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

**Cara 2:** pakai `<div class="container">` di dalam header (lihat PETUNJUK-3).

> 💡 Supaya isi navbar **sejajar** dengan isi `main`, pakai `max-width` dan `padding` kiri-kanan yang **sama** dengan `main`.

**[KAMUS-M5] Logo dan menu terlalu berjauhan?**

Ini terjadi kalau `nav` memakai `space-between` tapi **lebarnya selebar layar**. `space-between` mendorong anak pertama ke ujung kiri dan anak terakhir ke ujung kanan. Makin lebar layarnya, makin jauh jaraknya.

```
Layar lebar, nav tanpa max-width:
[KPR]..................................................[Home Menu Reservasi]
```

Pilih salah satu sesuai tampilan yang kamu mau:

**Pilihan A: tetap kiri-kanan, tapi sebatas lebar konten.** Batasi lebar `nav` (lihat KAMUS-M3):

```css
nav {
    max-width: 900px;     /* samakan dengan main */
    margin: 0 auto;
    padding: 12px 16px;
}
```

```
...[KPR]........................[Home Menu Reservasi]...
       └──── sejajar dengan isi main ────┘
```

**Pilihan B: logo dan menu berdampingan.** Ganti `space-between` menjadi `flex-start` dan atur jaraknya dengan `gap`:

```css
nav {
    display: flex;
    justify-content: flex-start;   /* semua anak berkumpul di kiri */
    align-items: center;
    gap: 40px;                     /* jarak logo ↔ menu, ubah sesuai selera */
}
```

```
[KPR]    [Home Menu Reservasi]
     └─┘ gap
```

> 💡 Pilihan A dan B bisa digabung: `nav` dibatasi `max-width` **dan** memakai `flex-start` + `gap`.

**[KAMUS-M4] Memperbesar area klik link** 

Beri `padding` pada `<a>` (bukan pada `<li>`), supaya area yang bisa diklik lebih besar dan efek hover terlihat seperti "tombol":

```css
.navlink a {
    display: block;
    padding: 8px 12px;
    border-radius: 6px;
}
```

---

## [WARNA] 🎨 Diskusi: Palet Warna Kedai Kopi Rimba

Palet pilihanmu:

| Warna | Hex | Nama |
|-------|-----|------|
| 🟩 | `#386641` | Hunter Green |
| 🟩 | `#6A994E` | Sage Green |
| 🟨 | `#A7C957` | Yellow Green |
| 🟫 | `#F2E8CF` | Vanilla Cream |
| 🟥 | `#BC4749` | Blushed Brick |

### [WARNA-1] Apakah cocok?

**Cocok untuk "Rimba" (alam/hutan).** Hijau tua + krem langsung terasa tenang dan alami, sesuai dengan brief klien.

**Untuk sisi "kopi", ada satu yang kurang: warna cokelat.** Solusinya mudah: tambahkan **satu cokelat kopi tua** sebagai warna **teks**, misalnya `#3B2A20` (Espresso). Hijau mewakili "Rimba", cokelat mewakili "Kopi", dan merah bata mengingatkan pada **buah kopi (coffee cherry)** yang memang berwarna merah. Jadi paletnya punya cerita.

### [WARNA-2] Background: putih atau tidak?

**Saran: jangan putih murni. Pakai Vanilla Cream `#F2E8CF`.**

- Putih murni `#FFFFFF` terasa "dingin" dan steril, seperti website kantor atau rumah sakit
- Krem terasa **hangat**, seperti kertas menu atau busa susu di atas kopi, sehingga lebih cocok untuk kafe
- Kalau `#F2E8CF` terasa terlalu kuning di layar, pakai versi yang lebih muda, misalnya `#FAF6EC`, sebagai background, dan simpan `#F2E8CF` untuk kartu/tabel

### [WARNA-3] Hasil Uji Kontras (dihitung dengan rumus WCAG)

**Kontras** = seberapa jelas teks terbaca di atas background-nya.
Standarnya: teks biasa minimal **4.5**, teks besar/judul minimal **3.0**.

| Teks | Di atas | Kontras | Boleh untuk |
|------|---------|---------|-------------|
| Espresso `#3B2A20` | Cream | **11.2** | ✅ Teks paragraf |
| Hunter `#386641` | Cream | **5.5** | ✅ Judul, link |
| Cream | Hunter | **5.5** | ✅ Teks di header/footer |
| Putih | Hunter | **6.7** | ✅ Teks di header/footer, `<th>` tabel |
| Putih | Brick `#BC4749` | **5.1** | ✅ Teks tombol |
| Espresso | Yellow Green | **7.2** | ✅ Teks di atas latar hijau muda (misalnya hover menu) |
| Brick | Cream | 4.2 | ⚠️ Hanya untuk teks **besar/tebal** (harga, label) |
| Yellow Green | Hunter | 3.5 | ⚠️ Hanya untuk garis/aksen, bukan teks kecil |
| Putih | Sage `#6A994E` | 3.3 | ⚠️ Hanya teks besar |
| Sage | Cream | 2.7 | ❌ Jangan untuk teks. Cocok untuk garis/border |
| Yellow Green | Cream | **1.6** | ❌ **Jangan pernah untuk teks.** Hampir tidak terbaca |

**Kesimpulan:** semua warnamu bisa dipakai, asal **tugasnya tepat**. Hijau muda (Yellow Green) dan Sage itu cantik, tapi tugasnya **aksen**, bukan teks.

### [WARNA-4] Aturan 60-30-10

Desainer sering memakai patokan ini supaya warna tidak "ramai":

| Porsi | Peran | Warna | Dipakai di |
|-------|-------|-------|------------|
| **60%** | Dominan | Cream | Background halaman |
| **30%** | Pendukung | Hunter Green | Header, footer, judul, `<th>` tabel |
| **10%** | Aksen | Brick (+ sedikit Yellow Green) | Tombol, harga, hover, garis penanda |
| — | Teks | Espresso | Paragraf |

**Kenapa Brick hanya 10%?** Warna merah menarik perhatian. Kalau dipakai sedikit, mata pengunjung langsung tertuju ke sana, misalnya ke tombol **"Kirim Reservasi"**. Kalau dipakai di mana-mana, semuanya terlihat sama penting, sehingga tidak ada yang menonjol.

### [WARNA-5] Contoh Penerapan (dalam bentuk CSS Variable, bonus Case 02)

```css
:root {
    --hijau-tua:   #386641;   /* header, footer, judul */
    --hijau-sage:  #6A994E;   /* garis, border, dekorasi */
    --hijau-muda:  #A7C957;   /* hover menu, aksen kecil */
    --krem:        #F2E8CF;   /* kartu, tabel */
    --krem-muda:   #FAF6EC;   /* background halaman */
    --bata:        #BC4749;   /* tombol, harga */
    --bata-gelap:  #9E3A3C;   /* tombol saat hover (kontras putih: 6.7) */
    --espresso:    #3B2A20;   /* teks */
}

body {
    background-color: var(--krem-muda);
    color: var(--espresso);
}
```

Dengan variable, kalau klien minta "ganti hijaunya", kamu cukup mengubah **satu baris** di `:root`. (Ini jawaban Refleksi nomor 3. 😉)

**Ide pemakaian per bagian** (bebas diubah):
- **Header/footer:** latar `--hijau-tua`, teks krem/putih
- **Menu navigasi saat hover:** latar `--hijau-muda`, teks `--espresso`
- **Judul `h2`:** warna `--hijau-tua`, bisa ditambah garis bawah tipis `--hijau-sage`
- **Tabel:** `<th>` latar `--hijau-tua` teks putih, baris zebra `--krem`
- **Harga di tabel:** `--bata` + `font-weight: bold`
- **Tombol form:** latar `--bata`, teks putih, hover `--bata-gelap`

---

## 💡 Petunjuk Kalau Bingung

<details>
<summary>[PETUNJUK-1] Urutan pengerjaan yang disarankan</summary>

1. Buat `css/style.css`, isi dengan `body { background-color: pink; }` untuk tes
2. Hubungkan ke **ketiga** halaman. Kalau semua halaman jadi pink, berarti sudah tersambung ✅
3. Tulis `* { box-sizing: border-box; }` dan atur `body` (font, warna, `margin: 0`)
4. Header dan nav
5. `main` (max-width + tengah)
6. Footer
7. Tabel (`menu.html`)
8. Form (`reservasi.html`), sambil menghapus `<br>`-nya
9. Gambar (`index.html`), sambil menghapus `width`/`height` dari HTML

</details>

<details>
<summary>[PETUNJUK-2] Susunan file style.css yang rapi</summary>

Kelompokkan dengan komentar, dari yang umum ke yang khusus:

```css
/* ===== Dasar ===== */
* { ... }
body { ... }
h1, h2, h3 { ... }

/* ===== Header & Navigasi ===== */
header { ... }
nav ... { ... }

/* ===== Konten ===== */
main { ... }

/* ===== Tabel ===== */
/* ===== Form ===== */
/* ===== Footer ===== */
```

</details>

<details>
<summary>[PETUNJUK-3] Header ikut melebar penuh, tapi isinya mau di tengah?</summary>

Pola umum: `<header>` berwarna dan selebar layar, sedangkan **isi** di dalamnya dibatasi `max-width`. Kamu bisa memakai `<div class="container">` di dalam header (class yang dulu kamu tulis di Case 01 akhirnya terpakai!):

```html
<header>
    <div class="container">
        <h1>...</h1>
        <nav>...</nav>
    </div>
</header>
```

```css
.container {
    max-width: 900px;
    margin: 0 auto;
    padding: 0 16px;
}
```

Class `.container` yang sama bisa dipakai juga di `main` dan `footer`.

</details>

---

## ✔️ Cek Sendiri Sebelum Lapor

- [ ] Ketiga halaman memakai `style.css` yang sama (ubah satu warna, lalu cek ketiganya ikut berubah)
- [ ] Tidak ada `style="..."`, `<style>`, `border="1"`, `width`/`height` di `<img>`
- [ ] Tidak ada `<br>` untuk jarak
- [ ] Navigasi berjajar dan hover-nya berfungsi
- [ ] Coba perkecil dan perbesar jendela browser: gambar tidak gepeng, isi tidak melebar terlalu jauh
- [ ] Klik input form: ada tanda fokus yang terlihat
- [ ] Teks mudah dibaca (kontras warna cukup)

---

## 🧪 Uji Pemahaman

Jawab **setelah** mengerjakan case, tanpa melihat Kamus.

1. Sebutkan 3 cara memasang CSS. Mengapa cara eksternal yang paling disarankan?
2. Apa beda selector `.menu`, `#menu`, dan `menu`?
3. Ada dua aturan: `p { color: red; }` dan `.catatan { color: blue; }`. Elemen `<p class="catatan">` akan berwarna apa? Mengapa?
4. Jelaskan beda `margin` dan `padding` memakai analogi bingkai foto.
5. Apa arti `padding: 10px 20px;`?
6. Apa fungsi `box-sizing: border-box`? Berapa lebar akhir elemen ber-`width: 200px` dan `padding: 20px` dengan dan tanpa `border-box`?
7. Mengapa `margin: 0 auto` bisa membuat elemen berada di tengah? Syarat apa yang dibutuhkan?
8. Apa beda `display: block`, `inline`, dan `inline-block`? Sebutkan masing-masing satu contoh elemen bawaannya.
9. Mengapa `width` tidak berpengaruh pada `<a>` sebelum diberi `display: inline-block`?
10. Apa fungsi `border-collapse: collapse` pada tabel?
11. Apa beda `max-width: 100%; height: auto;` dengan `object-fit: cover` pada gambar?
12. Di DevTools, sebuah aturan CSS tampil **dicoret**. Apa artinya?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. Eksternal (`<link>`), internal (`<style>`), inline (`style="..."`). Eksternal disarankan karena satu file dipakai banyak halaman, sehingga perubahan cukup di satu tempat, dan HTML tetap bersih.
2. `.menu` = elemen ber-`class="menu"`, `#menu` = elemen ber-`id="menu"`, `menu` = tag `<menu>`.
3. **Biru.** Selector class lebih spesifik daripada selector tag, jadi class menang (urutan penulisan tidak berpengaruh di sini).
4. Padding = kertas putih di **dalam** bingkai (antara foto dan bingkai). Margin = jarak **antara** bingkai dengan bingkai lain di dinding.
5. Atas & bawah 10px, kiri & kanan 20px.
6. Membuat padding dan border dihitung **ke dalam** `width`. Tanpa `border-box`: 200 + 20 + 20 = **240px**. Dengan `border-box`: tetap **200px**.
7. `auto` di kiri-kanan membagi sisa ruang secara sama rata. Syaratnya, elemen harus `block` dan punya lebar yang lebih kecil dari wadahnya (`width` atau `max-width`).
8. `block` = satu baris penuh (`<p>`, `<div>`). `inline` = berjajar seperti kata, ukurannya tidak bisa diatur (`<a>`, `<strong>`). `inline-block` = berjajar, tapi ukuran dan padding bisa diatur.
9. Karena `<a>` bawaannya `inline`, dan elemen inline mengabaikan `width`/`height`.
10. Menggabungkan garis sel yang dobel menjadi satu garis.
11. `max-width` + `height: auto` = proporsi asli, tinggi menyesuaikan. `object-fit: cover` = ukuran kotak tetap, gambar dipotong supaya penuh tanpa gepeng.
12. Aturan itu **kalah** oleh aturan lain yang lebih spesifik atau ditulis lebih bawah.

</details>

---

## 🤔 Refleksi

Tidak ada jawaban benar-salah. Tulis jawabanmu sendiri (boleh di file `catatan.md`):

1. Setelah memisahkan HTML dan CSS, apa yang terasa lebih mudah saat ingin mengganti warna seluruh website?
2. Bagian mana yang paling membingungkan: selector, box model, atau `display`? Mengapa menurutmu?
3. Kalau klien tiba-tiba minta "ganti warna hijau jadi biru di semua halaman", berapa baris yang perlu kamu ubah? Bisakah dibuat lebih sedikit? (Petunjuk: lihat bonus CSS variable)

---

## 🔜 Setelah Case Ini

**Case 03:** layout yang lebih "website banget" dengan **Flexbox** dan **Grid** (logo di kiri dan menu di kanan, kartu menu berjajar), lalu dibuat **responsive** supaya rapi di HP.

---

## ✍️ Hasil Koreksi

*(Akan diisi setelah kamu bilang "sudah".)*

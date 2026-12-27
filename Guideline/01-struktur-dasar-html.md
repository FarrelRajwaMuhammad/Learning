# 01 — Struktur Dasar HTML

⬅️ [Kembali ke Daftar Materi](README.md) | ➡️ [Materi Berikutnya](02-teks-heading-link.md)

---

## 🎯 Tujuan

Setelah materi ini, kamu bisa:
- Menjelaskan apa itu HTML
- Memahami arti setiap baris kerangka HTML
- Menulis elemen, atribut, dan komentar dengan benar

---

## 1. Apa Itu HTML?

**HTML** (*HyperText Markup Language*) adalah bahasa untuk **menyusun isi** halaman web.

Bayangkan sebuah rumah:

| Bagian Rumah | Teknologi Web |
|--------------|---------------|
| 🧱 Kerangka & dinding | **HTML**: isi dan struktur |
| 🎨 Cat & dekorasi | **CSS**: tampilan |
| 💡 Listrik & pintu otomatis | **JavaScript**: interaksi |

HTML **bukan** bahasa pemrograman, karena tidak ada logika atau hitungan. HTML adalah bahasa *markup*: tugasnya **menandai** teks, misalnya "ini judul", "ini paragraf", "ini gambar".

---

## 2. Kerangka HTML

Setiap halaman HTML selalu dimulai dengan kerangka seperti ini:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Judul di Tab Browser</title>
</head>
<body>
    <!-- Semua yang tampil di layar ditulis di sini -->
</body>
</html>
```

### Penjelasan Baris per Baris

| Kode | Artinya (bahasa sederhana) |
|------|----------------------------|
| `<!DOCTYPE html>` | "Hai browser, ini dokumen HTML versi terbaru (HTML5)." Selalu ditaruh paling atas. |
| `<html lang="id">` | Wadah paling luar. `lang="id"` artinya halaman berbahasa Indonesia. |
| `<head>` | Bagian **"di balik layar"**. Isinya informasi tentang halaman, **tidak tampil** di layar. |
| `<meta charset="UTF-8">` | Supaya huruf khusus dan emoji tampil benar (é, ©, 😀). |
| `<meta name="viewport" ...>` | Supaya halaman pas di layar HP. |
| `<title>` | Teks yang muncul di **tab browser**. |
| `<body>` | Bagian **"panggung"**. Semua yang **terlihat** di layar ditulis di sini. |

> 🧠 **Cara mudah mengingat:**
> `head` = kepala → berisi **pikiran** (informasi, tidak terlihat)
> `body` = badan → yang **terlihat** oleh orang lain

---

## 3. Anatomi Elemen

**Elemen** adalah satu "potongan" HTML. Bentuknya:

```
<h1>Halo dunia</h1>
 │      │       │
 │      │       └── tag PENUTUP (ada garis miring /)
 │      └────────── KONTEN (isi)
 └───────────────── tag PEMBUKA
```

### Atribut

**Atribut** adalah informasi tambahan untuk elemen. Atribut selalu ditulis di **tag pembuka**.

```html
<html lang="id">
      └┬─┘ └┬┘
      nama  nilai (selalu diapit tanda kutip "")
```

### Elemen Tanpa Penutup (*Void Element*)

Beberapa elemen tidak punya isi, jadi **tidak perlu tag penutup**:

```html
<meta charset="UTF-8">
<img src="foto.jpg" alt="Foto saya">
<br>
```

---

## 4. Aturan Bersarang (*Nesting*)

Elemen boleh ada di dalam elemen lain. Aturannya:

> **Yang dibuka terakhir, ditutup pertama.**

```html
<p>Saya <strong>suka</strong> belajar</p>    ✅ BENAR
<p>Saya <strong>suka</p> belajar</strong>    ❌ SALAH
```

Analoginya seperti **kotak di dalam kotak**: kotak kecil harus ditutup dulu sebelum kotak besar ditutup.

### Indentasi (Menjorok ke Dalam)

Supaya hubungan **induk dan anak** terlihat jelas, elemen anak ditulis lebih menjorok:

```html
<body>                  ← induk
    <h1>Judul</h1>      ← anak
    <p>Paragraf</p>     ← anak
</body>
```

Indentasi tidak memengaruhi tampilan, tapi membuat kode **mudah dibaca**.

---

## 5. Komentar

Komentar adalah **catatan untuk diri sendiri**. Browser akan mengabaikannya, jadi tidak tampil di layar.

```html
<!-- Ini komentar. Browser tidak akan menampilkannya. -->
```

Gunanya:
- Memberi penjelasan bagian kode, misalnya `<!-- Bagian profil -->`
- "Menonaktifkan" kode sementara tanpa menghapusnya

> ⌨️ Shortcut: blok kode lalu tekan `Ctrl + /`

---

## 📝 Latihan 1

Kerjakan di `01-struktur-dasar/index.html`:

1. Ubah `lang="en"` menjadi `lang="id"`
2. Ubah `<title>` menjadi **nama kamu**
3. Di dalam `<body>`, tambahkan:
   - satu `<h1>` berisi nama kamu
   - satu `<h2>` berjudul "Tentang Saya"
   - **dua** `<p>` (paragraf) yang menceritakan dirimu
   - satu komentar `<!-- -->` di atas `<h2>` yang **menjelaskan** bagian itu
4. Simpan dan lihat hasilnya di Live Server

**🎁 Tantangan bonus:** Buka DevTools (`F12`) → tab **Elements**. Arahkan kursor ke tiap tag dan perhatikan bagian layar yang ikut tersorot.

---

## ✍️ Hasil Koreksi Latihan 1

**Nilai: 8/10** 👍

| Poin | Status | Catatan |
|------|--------|---------|
| `lang="id"` | ✅ | Sudah benar |
| `<title>` berisi nama | ✅ | Sudah benar |
| `<h1>` berisi nama | ✅ | Sudah benar |
| `<h2>` "Tentang Saya" | ✅ | Sudah benar |
| Komentar di atas `<h2>` | ⚠️ | Komentar sudah ada, tapi **masih kosong**: `<!--  -->` |
| Dua paragraf `<p>` | ⚠️ | Baru **satu** paragraf |
| Indentasi & penutup tag | ✅ | Rapi dan benar |

### 🔧 Yang Perlu Diperbaiki

**1. Isi komentarnya.** Komentar kosong tidak ada gunanya. Contoh:

```html
<!-- Bagian Tentang Saya: berisi perkenalan singkat -->
<h2>Tentang Saya</h2>
```

**2. Tambahkan paragraf kedua.** Misalnya tentang hobi atau target belajarmu:

```html
<p>Paragraf pertama ...</p>
<p>Target saya adalah bisa membuat website sendiri tanpa bantuan AI.</p>
```

### 💡 Catatan Tambahan

Di paragrafmu, teksnya turun ke baris baru di dalam kode:

```html
<p>... (Vibecode)
    saya merasa ...
</p>
```

Di browser, teks itu tetap tampil **dalam satu baris yang menyambung**. HTML mengabaikan "Enter" dan spasi berlebih di dalam kode. Kalau ingin benar-benar membuat paragraf baru, pakai `<p>` baru. (Ada juga `<br>` untuk ganti baris, yang akan dibahas di Materi 2.)

### 📁 Jangan Lupa

Pindahkan `index.html` ke folder `01-struktur-dasar/` supaya rapi.

### 🔁 Revisi: ✅ Nilai Akhir 10/10

- Komentar sudah diisi: `<!-- Tentang Saya -->` ✅
- Sudah ada dua paragraf `<p>` ✅
- File sudah dipindah ke `01-struktur-dasar/` ✅

---

## 🧪 Uji Pemahaman

Jawab **tanpa melihat materi** di atas. Kunci jawaban ada di bawah.

1. Apa perbedaan `<head>` dan `<body>`?
2. Di bagian mana teks dari `<title>` akan muncul?
3. Apa fungsi `<!DOCTYPE html>`?
4. Pada kode `<a href="index.html">`, mana yang disebut **nama atribut** dan mana **nilainya**?
5. Kode berikut salah. Di mana letak salahnya?
   ```html
   <p>Halo <em>semua</p></em>
   ```
6. Sebutkan 2 contoh elemen yang tidak punya tag penutup.
7. Apakah komentar `<!-- ... -->` tampil di browser?
8. Mengapa `lang="id"` lebih tepat daripada `lang="en"` untuk halaman berbahasa Indonesia?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. `<head>` berisi informasi tentang halaman (tidak tampil). `<body>` berisi semua yang tampil di layar.
2. Di **tab browser** (dan juga di hasil pencarian Google).
3. Memberi tahu browser bahwa ini dokumen HTML5.
4. Nama atribut = `href`, nilainya = `"index.html"`.
5. Urutan penutupnya terbalik. Yang benar: `<p>Halo <em>semua</em></p>`
6. `<meta>`, `<img>`, `<br>` (pilih dua).
7. Tidak. Komentar hanya terlihat di kode.
8. Supaya browser, mesin pencari, dan *screen reader* (alat bantu tunanetra) tahu bahasa halaman itu, sehingga pengucapan dan terjemahannya tepat.

</details>

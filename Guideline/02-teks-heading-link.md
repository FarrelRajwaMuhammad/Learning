# 02 — Teks, Heading, dan Link

⬅️ [Materi Sebelumnya](01-struktur-dasar-html.md) | 🏠 [Daftar Materi](README.md) | ➡️ [Materi Berikutnya](03-gambar-list.md)

---

## 🎯 Tujuan

Setelah materi ini, kamu bisa:
- Menggunakan heading `<h1>` sampai `<h6>` dengan benar
- Memformat teks (tebal, miring, ganti baris)
- Membuat link ke website lain, ke halaman lain, dan ke bagian tertentu di halaman yang sama

---

## 1. Heading (Judul)

HTML punya **6 tingkat judul**, dari yang paling penting sampai yang paling kecil:

```html
<h1>Judul Utama</h1>
<h2>Sub Judul</h2>
<h3>Sub-sub Judul</h3>
<h4>...</h4>
<h5>...</h5>
<h6>Paling kecil</h6>
```

Anggap seperti **daftar isi buku**:

```
h1  → Judul buku
h2  →   Bab 1
h3  →     Subbab 1.1
h3  →     Subbab 1.2
h2  →   Bab 2
```

### ⚠️ Aturan Penting

1. **Hanya satu `<h1>` per halaman**: itulah judul utamanya.
2. **Jangan loncat tingkat**, misalnya dari `<h2>` langsung ke `<h4>`.
3. **Jangan pakai heading hanya agar teks terlihat besar.** Ukuran diatur dengan CSS nanti. Heading dipakai untuk **makna**, bukan tampilan.

> Kenapa penting? Google dan *screen reader* membaca heading untuk memahami isi halamanmu.

---

## 2. Paragraf dan Ganti Baris

```html
<p>Ini paragraf pertama.</p>
<p>Ini paragraf kedua.</p>
```

Setiap `<p>` otomatis diberi **jarak** dengan paragraf lain.

Kalau hanya ingin **turun baris** tanpa membuat paragraf baru (misalnya untuk alamat atau puisi), pakai `<br>`:

```html
<p>
    Jl. Merdeka No. 10<br>
    Jakarta Pusat<br>
    Indonesia
</p>
```

> ❗ Jangan pakai banyak `<br><br><br>` untuk membuat jarak. Jarak diatur dengan CSS.

### Garis Pemisah

`<hr>` membuat garis horizontal untuk memisahkan topik:

```html
<p>Topik pertama.</p>
<hr>
<p>Topik kedua.</p>
```

---

## 3. Format Teks

| Kode | Hasil | Maknanya |
|------|-------|----------|
| `<strong>teks</strong>` | **teks** | Penting / ditekankan kuat |
| `<em>teks</em>` | *teks* | Penekanan (nada bicara berubah) |
| `<mark>teks</mark>` | teks bersorot kuning | Ditandai / di-highlight |
| `<small>teks</small>` | teks kecil | Catatan kecil, misalnya hak cipta |
| `<del>teks</del>` | ~~teks~~ | Teks yang dihapus (misalnya harga lama) |
| `H<sub>2</sub>O` | H₂O | Subscript (bawah) |
| `x<sup>2</sup>` | x² | Superscript (atas) |

Contoh:

```html
<p>Harga: <del>Rp100.000</del> <strong>Rp75.000</strong></p>
<p>Rumus air adalah H<sub>2</sub>O.</p>
```

> 💬 Kamu mungkin pernah melihat `<b>` dan `<i>`. Keduanya juga membuat tebal/miring, tapi **tanpa makna**. Lebih baik biasakan `<strong>` dan `<em>`.

---

## 4. Link (Tautan)

Link dibuat dengan tag `<a>` (*anchor* = jangkar):

```html
<a href="https://developer.mozilla.org">Belajar di MDN</a>
   └─┬─┘ └──────────┬──────────────┘  └─────┬──────┘
   atribut        tujuan link          teks yang diklik
```

### A. Link ke Website Lain

```html
<a href="https://www.google.com">Buka Google</a>
```

Supaya terbuka di **tab baru**, tambahkan `target="_blank"`:

```html
<a href="https://www.google.com" target="_blank">Buka Google</a>
```

### B. Link ke Halaman Lain Milikmu

Gunakan **path** ke file-nya:

```html
<a href="kontak.html">Halaman Kontak</a>          <!-- file di folder yang sama -->
<a href="blog/artikel1.html">Artikel 1</a>        <!-- file di dalam folder blog -->
<a href="../index.html">Kembali ke Beranda</a>    <!-- naik satu folder -->
```

### C. Link ke Bagian di Halaman yang Sama

Langkahnya dua:
1. Beri **`id`** pada elemen tujuan
2. Arahkan link ke `#id-tersebut`

```html
<a href="#hobi">Lompat ke bagian Hobi</a>

<!-- ... banyak konten ... -->

<h2 id="hobi">Hobi Saya</h2>
```

> 📌 Nilai `id` harus **unik**: tidak boleh ada dua elemen dengan `id` yang sama di satu halaman.

### D. Link Email dan Telepon

```html
<a href="mailto:nama@email.com">Kirim Email</a>
<a href="tel:+6281234567890">Telepon Saya</a>
```

### ✅ Tips Teks Link yang Baik

```html
❌ <a href="cv.pdf">Klik di sini</a>
✅ <a href="cv.pdf">Unduh CV saya</a>
```

Teks link harus menjelaskan **ke mana link itu pergi**.

---

## 📝 Latihan 2

Buat folder baru `02-teks-heading-link/` berisi **dua file**: `index.html` dan `hobi.html`.

### File `index.html`

1. `<title>`: **Beranda - (nama kamu)**
2. Satu `<h1>` berisi nama kamu
3. Satu `<h2>` "Tentang Saya" berisi 2 paragraf. Di dalamnya gunakan:
   - minimal satu `<strong>`
   - minimal satu `<em>`
4. Garis pemisah `<hr>`
5. Satu `<h2>` "Kontak" berisi paragraf alamat (boleh alamat palsu) yang memakai `<br>` untuk ganti baris
6. Tiga link:
   - ke **website lain** mana saja (misalnya MDN) yang terbuka di **tab baru**
   - ke halaman **`hobi.html`**
   - link **email** (`mailto:`)

### File `hobi.html`

1. `<title>`: **Hobi - (nama kamu)**
2. Satu `<h1>` "Hobi Saya"
3. Minimal **2 hobi**, masing-masing pakai `<h2>` + `<p>`
4. Link yang **melompat** ke hobi kedua (pakai `id`)
5. Link **kembali** ke `index.html`

> Letak elemen dan teks link bebas, selama fungsinya ada.

### ❓ Tanya Jawab

**T: Apakah hobi kedua harus dibuat di file terpisah?**

**J:** Tidak. Cukup **dua file** (`index.html` dan `hobi.html`). Hobi pertama dan kedua sama-sama ada di `hobi.html`. Link `href="#hobi-kedua"` hanya **menggulir halaman** ke elemen yang punya `id="hobi-kedua"` di file yang sama.

```
index.html ──(link ke hobi.html)──▶ hobi.html
                                     ├─ [Lompat ke hobi kedua] ─┐
                                     ├─ Hobi 1                  │ scroll ke bawah
                                     ├─ Hobi 2  ◀───────────────┘ (file yang sama)
                                     └─ [Kembali ke Beranda] ──▶ index.html
```

```html
<h1>Hobi Saya</h1>
<a href="#hobi-kedua">Lompat ke hobi kedua</a>

<h2>Bermain Game</h2>
<p>Penjelasan hobi pertama...</p>

<h2 id="hobi-kedua">Membaca</h2>
<p>Penjelasan hobi kedua...</p>

<a href="index.html">Kembali ke Beranda</a>
```

> 📌 Yang dibuat di sini adalah **link** (`<a>`), bukan button (`<button>`). Button akan dibahas di materi Form.
>
> 💡 Kalau halamannya pendek, efek "lompat" tidak terlihat karena semua konten sudah muat di layar. Buat paragraf hobi pertama lebih panjang, atau perkecil jendela browser, untuk mengetesnya.

### 🎁 Tantangan Bonus

Tulis rumus `E = mc²` dan `CO₂` menggunakan `<sup>` dan `<sub>`.

### ✔️ Cek Sendiri Sebelum Lapor

- [ ] Hanya ada satu `<h1>` di setiap file
- [ ] Semua link bisa diklik dan menuju tempat yang benar
- [ ] Link ke website lain terbuka di tab baru
- [ ] Link ke hobi kedua benar-benar melompat
- [ ] Semua tag sudah ditutup dengan benar

---

## ✍️ Hasil Koreksi Latihan 2

**Nilai: 10/10** ✅ Semua requirement terpenuhi. Link antar-halaman dan lompatan `#id` berfungsi, dan kamu bahkan membuat link ke **kedua** hobi, lebih dari yang diminta!

### File `index.html`

| Poin | Status | Catatan |
|------|--------|---------|
| `<title>` Beranda - nama | ✅ | |
| Satu `<h1>` | ✅ | |
| "Tentang Saya" + 2 paragraf | ✅ | |
| `<strong>` dan `<em>` | ✅ | Penggunaannya pas: menekankan *value* |
| `<hr>` | ✅ | |
| Alamat dengan `<br>` | ✅ | Benar, ini contoh tepat pemakaian `<br>` |
| Link ke website lain di tab baru | ✅ | Google + `target="_blank"` (tujuan website bebas) |
| Link ke `hobi.html` | ✅ | |
| Link `mailto:` | ✅ | |

### File `hobi.html`

| Poin | Status | Catatan |
|------|--------|---------|
| `<title>` Hobi - nama | ✅ | |
| `<h1>` Hobi Saya | ✅ | |
| 2 hobi (`<h2>` + `<p>`) | ✅ | |
| Link lompat ke hobi kedua | ✅ | Bonus: ada link ke hobi pertama juga |
| Link kembali ke beranda | ✅ | Ada ("Back"). Letak dan teks bebas |

### 💡 Saran (opsional, tidak memengaruhi nilai)

**Hindari banyak `<br>` untuk membuat jarak**

Di `hobi.html` ada **27 `<br>`** berturut-turut. Tujuanmu bagus (supaya efek lompat terlihat), tapi caranya kurang tepat:
- `<br>` artinya "ganti baris di dalam teks", **bukan** "beri jarak"
- Jarak antar-bagian nanti diatur dengan **CSS** (Materi 07–08)

Untuk sekarang, ada dua cara yang lebih baik:
- Tulis paragraf hobi yang **lebih panjang** (ceritakan lebih detail)
- Atau **perkecil jendela browser** saat mengetes

**Path bisa lebih singkat**

Karena `index.html` dan `hobi.html` ada di **folder yang sama**, cukup tulis `index.html`.
`../02-struktur-dasar/index.html` memang berfungsi, tapi itu "keluar folder lalu masuk lagi ke folder yang sama". Hasilnya sama, hanya jalannya memutar.

**a. Penamaan `id`.** Biasakan memakai **huruf kecil** dan tanda **`-`** (disebut *kebab-case*):

```html
id="Belajar"    →   id="belajar"
id="MainMusik"  →   id="main-musik"
```

Kenapa? `id` itu **case-sensitive**: `#belajar` dan `#Belajar` dianggap berbeda. Kalau semuanya huruf kecil, kamu tidak perlu mengingat mana yang kapital.

**b. `id="Up"` belum dipakai.** Idenya bagus! Tambahkan link di paling bawah untuk kembali ke atas:

```html
<a href="#up">Kembali ke atas ⬆️</a>
```

**c. Daftar link dengan `<br>`.** Di `index.html` dan `hobi.html` kamu membuat daftar dengan `<br>` dan menulis nomor manual (`1.`, `2.`). Sebenarnya HTML punya elemen khusus untuk daftar, yaitu `<ul>` dan `<ol>`. Ini akan kamu pelajari di **Materi 03**.

**d. Email asli.** Hati-hati menaruh email pribadi di website yang nanti di-publish, karena bisa jadi sasaran spam. Untuk latihan, boleh pakai contoh seperti `nama@contoh.com`.

**e. Nama folder.** Foldermu bernama `02-struktur-dasar`. Sebaiknya `02-teks-heading-link`, supaya sesuai dengan isi materinya. (Tidak wajib, tapi membantu saat mencari latihan lama.)

**f. Tantangan bonus** (`E = mc²` dan `CO₂`) belum dikerjakan. Silakan dicoba!

---

## 🧪 Uji Pemahaman

1. Berapa `<h1>` yang sebaiknya ada dalam satu halaman?
2. Bolehkah memakai `<h3>` hanya supaya teks terlihat lebih kecil dari `<h2>`? Mengapa?
3. Apa beda `<p>` dan `<br>`?
4. Apa beda `<strong>` dan `<b>`?
5. Atribut apa yang membuat link terbuka di tab baru?
6. Tulis kode link menuju bagian yang punya `id="kontak"`.
7. Kamu berada di file `blog/artikel.html`. Bagaimana menulis link ke `index.html` yang ada satu folder di atasnya?
8. Mengapa "Klik di sini" adalah teks link yang kurang baik?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. **Satu.**
2. Tidak boleh. Heading dipakai untuk **struktur/makna**, bukan ukuran. Ukuran diatur dengan CSS.
3. `<p>` membuat paragraf baru (ada jarak). `<br>` hanya turun baris di dalam paragraf yang sama.
4. Tampilannya sama-sama tebal, tapi `<strong>` punya **makna "penting"**, sedangkan `<b>` hanya tampilan.
5. `target="_blank"`
6. `<a href="#kontak">Ke Kontak</a>`
7. `<a href="../index.html">Beranda</a>`
8. Karena tidak menjelaskan tujuan link. Pengguna *screen reader* sering membaca daftar link saja, sehingga "klik di sini" tidak bermakna.

</details>

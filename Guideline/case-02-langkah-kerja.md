# Case 02 — Urutan Kerja (Langkah demi Langkah)

⬅️ [Kembali ke Case 02](case-02-css-kedai-kopi.md) | 🏠 [Daftar Materi](README.md)

> 📚 **Tidak dipakai lagi.** Urutan kerja ini untuk Case 02 versi CSS murni. Sekarang Case 02 dikerjakan dengan Bootstrap, dan langkah-langkahnya ada langsung di **[case-02-bootstrap-kedai-kopi.md](case-02-bootstrap-kedai-kopi.md)**.

> **Tidak perlu membaca semua Kamus.** Ikuti langkah di bawah **satu per satu**. Setiap langkah hanya punya **satu tugas kecil** dan **satu atau dua bagian kamus** yang perlu dibaca.

---

## 🧭 Aturan Main (Best Practice)

1. **Satu langkah, satu waktu.** Jangan loncat ke langkah berikutnya sebelum langkah ini berhasil
2. Setiap selesai menulis: **simpan (`Ctrl + S`) → lihat browser → cek hasilnya**
3. **Baca kamus hanya yang disebut** di langkah itu. Kamus lain abaikan dulu
4. Kodenya **belum cantik? Tidak apa-apa.** Yang penting berfungsi dulu, nanti bisa diperhalus
5. Kalau macet lebih dari 15 menit: buka DevTools (cari `[KAMUS-K1]` di file Case 02), lalu tanya saya dengan menyebut **nomor langkahnya**

**Cara mencari kamus:** buka `case-02-css-kedai-kopi.md`, tekan `Ctrl + F`, lalu ketik kode kamus yang disebut **dengan kurung siku**.

---

## 📊 Progres Kamu

*Dimulai ulang dari nol pada 17 Desember 2026: `style.css` dikosongkan.*

| Tahap | Langkah | Status |
|-------|---------|--------|
| 0. Persiapan | Langkah 1 | 🟡 `<link>` sudah ada di 3 halaman, tinggal dites |
| 1. Fondasi | Langkah 2 – 4 | ⬜ |
| 2. Header & navbar | Langkah 5 – 7 | ⬜ |
| 3. Isi beranda | Langkah 8 – 10 | ⬜ |
| 4. Tabel | Langkah 11 | ⬜ |
| 5. Form | Langkah 12 – 13 | ⬜ |
| 6. Footer | Langkah 14 | ⬜ |
| 7. Finishing | Langkah 15 | ⬜ |

---

## 0️⃣ Tahap Persiapan

### [LANGKAH-1] Tes: apakah CSS sudah tersambung?

**Tujuan:** memastikan `style.css` benar-benar terbaca di **ketiga** halaman sebelum mulai menata.

**Lakukan:** tulis satu aturan tes di `style.css`:

```css
body {
    background-color: pink;
}
```

**Baca:** `KAMUS-A` (kalau ternyata tidak berubah)

**✅ Cek:** buka **ketiga** halaman. Semuanya harus berlatar pink. Kalau sudah, **hapus** aturan tes ini.

---

## 1️⃣ Tahap Fondasi

### [LANGKAH-2] Pengaturan dasar halaman

**Tujuan:** semua halaman punya font, warna teks, dan background yang sama.

**Lakukan** di **paling atas** `style.css`:
- `* { box-sizing: border-box; }`
- Di `body`: `margin: 0`, `font-family`, warna `background-color` dan `color` dari palet kamu

**Baca:** `KAMUS-E1` (box-sizing) · `WARNA-5` (contoh variabel warna)

**✅ Cek:** tidak ada celah di tepi atas/kiri layar, dan font berubah di **ketiga** halaman.

---

### [LANGKAH-3] Kembalikan `<h1>` (HTML)

**Tujuan:** setiap halaman punya **satu** `<h1>` lagi. Saat ini ketiga halaman tidak punya `<h1>` karena header sudah diganti logo.

**Lakukan:** tambahkan `<h1>` di awal `<main>` setiap halaman, misalnya:
- `index.html` → "Selamat Datang di Kedai Kopi Rimba"
- `menu.html` → "Menu Kami"
- `reservasi.html` → "Reservasi Meja"

**Baca:** tidak perlu, ini HTML biasa.

**✅ Cek:** setiap halaman punya tepat satu `<h1>`.

---

### [LANGKAH-4] Isi halaman (`main`) di tengah

**Tujuan:** isi halaman tidak melebar penuh di layar besar dan berada di tengah.

**Lakukan:** atur `main` dengan **tiga** properti:
- `max-width`: batas lebar (misalnya `900px`)
- `margin: 0 auto`: membuatnya di tengah
- `padding` kiri-kanan: supaya teks tidak menempel di tepi layar HP

**Baca:** `KAMUS-E2`

**✅ Cek:** perlebar dan persempit jendela browser. Isi tetap di tengah dan tidak melebar lebih dari batasnya. Di layar sempit, teks tidak menempel ke tepi.

> 💡 **Ingat angka `max-width` dan `padding` yang kamu pakai di sini.** Angka yang sama akan dipakai lagi untuk navbar (Langkah 5) dan footer (Langkah 14), supaya semuanya sejajar.

---

## 2️⃣ Tahap Header & Navbar

### [LANGKAH-5] Navbar: logo dan menu berjajar, di tengah

**Tujuan:** latar hijau selebar layar, sedangkan logo dan menu berjajar dan sejajar dengan isi `main`.

**Lakukan** (urutannya penting, cek browser setiap selesai satu poin):
1. `header` → `background-color` hijau tua
2. `nav` → `max-width`, `margin: 0 auto`, dan `padding` (**samakan dengan `main`** di Langkah 4)
3. `nav` → `display: flex`, `justify-content`, dan `align-items`, supaya logo dan menu berjajar
4. `.navlink` → `display: flex`, `gap`, lalu hapus bullet dan jarak bawaan list

**Baca:** `KAMUS-M3` (poin 1–2) · `KAMUS-M1` (poin 3) · `KAMUS-M2` (poin 4)

**✅ Cek:**
- Latar hijau penuh dari ujung ke ujung layar
- Logo dan menu sejajar dengan teks di `main` (tidak menempel di tepi layar)
- Menu berjajar ke samping tanpa bullet

> ⚠️ Logo dan menu terlalu berjauhan? Baca `KAMUS-M5`.

---

### [LANGKAH-6] Warna logo dan link menu

**Tujuan:** logo dan link terbaca jelas di atas latar hijau.

**Lakukan:**
- `.logo` → warna terang, ukuran huruf lebih besar, tebal, tanpa garis bawah
- `.navlink a` → warna terang, tanpa garis bawah

**Baca:** `KAMUS-D` (tabel properti teks) · `WARNA-3` (kombinasi warna yang aman)

**✅ Cek:** tidak ada lagi link biru atau ungu bergaris bawah di navbar.

---

### [LANGKAH-7] Efek hover dan area klik

**Tujuan:** saat kursor di atas menu, warnanya berubah seperti tombol.

**Lakukan:**
- `.navlink a` → beri `padding` dan `border-radius`
- `.navlink a:hover` → ganti `background-color` dan/atau `color`

**Baca:** `KAMUS-M4` · `KAMUS-G`

**✅ Cek:** arahkan kursor ke setiap menu, dan warnanya berubah.

> 🎁 **Opsional setelah berhasil:** rapikan semua aturan navbar menjadi **nested CSS**. Baca `KAMUS-L`. Kerjakan ini **setelah** semuanya berfungsi, bukan sebelumnya.

---

## 3️⃣ Tahap Isi Beranda (`index.html`)

### [LANGKAH-8] Judul `h1` dan `h2`

**Tujuan:** judul terlihat berbeda dari teks biasa.

**Lakukan:** `h1, h2` → `font-family` lain, `color` hijau tua, ukuran sesuai selera.

**Baca:** `KAMUS-D`

**✅ Cek:** judul di ketiga halaman ikut berubah.

---

### [LANGKAH-9] Gambar tidak gepeng

**Tujuan:** gambar rapi di semua ukuran layar.

**Lakukan:**
1. Di **HTML**, hapus `width="100%" height="340"` dari `<img>`
2. Di **CSS**, atur gambarnya memakai `.Gambar1` (atau ganti nama class-nya)

**Baca:** `KAMUS-J` (pilih Solusi 1 **atau** Solusi 2)

**✅ Cek:** persempit jendela browser. Gambar mengecil tanpa gepeng.

---

### [LANGKAH-10] Ganti `<br>` dengan jarak CSS

**Tujuan:** jarak diatur dengan CSS, bukan `<br>`.

**Lakukan:**
1. Hapus `<br>` di `index.html` (ada di bawah tabel jam buka dan di paragraf kontak)
2. Kalau jaraknya terasa kurang, beri `margin` pada elemen yang perlu (misalnya `section { margin-bottom: 40px; }`)
3. Untuk alamat dan nomor telepon yang perlu baris baru, pisahkan menjadi dua `<p>`

**Baca:** `KAMUS-E` (bagian contoh `margin`)

**✅ Cek:** tidak ada `<br>` di `index.html`, dan jarak antar-bagian tetap enak dilihat.

---

## 4️⃣ Tahap Tabel (`menu.html` + jam buka di `index.html`)

### [LANGKAH-11] Rapikan semua tabel

**Tujuan:** tabel enak dibaca dan tidak kotak-kotak kaku.

**Lakukan:**
1. Di **HTML**, hapus semua `border="1"` (ada 4 tabel) dan `<br>` di antara tabel di `menu.html`
2. Di **CSS**, atur `table`, `th`, `td`, `caption`
3. Jarak antar-tabel → `margin-bottom` pada `table`

**Baca:** `KAMUS-H`

**✅ Cek:** tidak ada garis dobel, baris judul berwarna, dan isi sel tidak menempel ke garis.

---

## 5️⃣ Tahap Form (`reservasi.html`)

### [LANGKAH-12] Label dan input tersusun rapi

**Tujuan:** setiap label + input berada di barisnya sendiri, tanpa `<br>`.

**Lakukan:**
1. Di **HTML**, hapus semua `<br>` di dalam form (ada 6)
2. Di **CSS**: `label` → `display: block`, lalu atur `input, select, textarea`

**Baca:** `KAMUS-F2` · `KAMUS-I`

**✅ Cek:** form tersusun ke bawah dengan rapi, dan input punya tanda fokus saat diklik.

---

### [LANGKAH-13] Tombol kirim

**Tujuan:** tombol menarik perhatian dan punya efek hover.

**Lakukan:** `button` dan `button:hover` memakai warna aksen (merah bata).

**Baca:** `KAMUS-I` (bagian `button`) · `WARNA-4` (kenapa warna aksen hanya 10%)

**✅ Cek:** kursor berubah menjadi tangan, dan warna tombol berubah saat di-hover.

---

## 6️⃣ Tahap Footer

### [LANGKAH-14] Footer

**Tujuan:** footer serasi dengan header.

**Lakukan:** pola yang sama dengan **Langkah 5** poin 1–2 (latar hijau, isi dibatasi `max-width` + `padding`), ditambah `text-align: center`.

**Baca:** `KAMUS-M3` (pola yang sama) · `KAMUS-D` (`text-align`)

**✅ Cek:** footer terlihat di ketiga halaman dengan gaya yang sama.

---

## 7️⃣ Tahap Finishing

### [LANGKAH-15] Rapikan dan cek akhir

**Lakukan:**
1. Kelompokkan isi `style.css` dengan komentar → baca `PETUNJUK-2`
2. Pastikan semua warna memakai palet kamu (bukan warna contoh dari kamus seperti `green` atau `#2f5d3a`)
3. Buka bagian **"✔️ Cek Sendiri Sebelum Lapor"** di file Case 02 dan centang satu per satu
4. Bilang **"sudah"** ke saya untuk dikoreksi 🎉

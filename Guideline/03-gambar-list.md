# 03 — Gambar dan List

⬅️ [Materi Sebelumnya](02-teks-heading-link.md) | 🏠 [Daftar Materi](README.md)

---

## 🎯 Tujuan

Setelah materi ini, kamu bisa:
- Menampilkan gambar dengan `<img>` dan menulis teks `alt` yang baik
- Membuat daftar dengan `<ul>`, `<ol>`, dan `<li>`
- Membuat daftar bersarang (daftar di dalam daftar)
- Membuat menu link yang rapi memakai list (bukan `<br>`)

---

## 1. Gambar (`<img>`)

```html
<img src="foto.jpg" alt="Foto Farrel sedang bermain gitar">
     └────┬────┘   └───────────────┬──────────────────┘
     lokasi gambar     deskripsi gambar (teks pengganti)
```

`<img>` adalah **void element**, jadi **tidak ada** tag penutup `</img>`.

### Atribut `src` (source = sumber)

Isinya **path** atau **alamat** gambar, dengan aturan yang sama seperti `href` pada link:

```html
<img src="foto.jpg" alt="...">                    <!-- satu folder dengan file HTML -->
<img src="images/foto.jpg" alt="...">             <!-- di dalam folder images -->
<img src="../foto.jpg" alt="...">                 <!-- naik satu folder -->
<img src="https://picsum.photos/300" alt="...">   <!-- gambar dari internet -->
```

> 💡 **Kebiasaan baik:** simpan semua gambar di folder `images/` supaya rapi.

### Atribut `alt` (alternative = pengganti): **WAJIB**

Teks `alt` dipakai saat:
1. Gambar **gagal dimuat** (path salah, internet putus), sehingga teks ini yang tampil
2. Pengguna **tunanetra** memakai *screen reader*, sehingga teks ini yang dibacakan
3. **Google** ingin memahami isi gambar

**Cara menulis `alt` yang baik:** bayangkan kamu menjelaskan gambar itu lewat telepon.

```html
❌ <img src="kucing.jpg" alt="gambar">
❌ <img src="kucing.jpg" alt="kucing.jpg">
✅ <img src="kucing.jpg" alt="Kucing oranye tidur di atas laptop">
```

Kalau gambar **hanya hiasan** (tidak punya makna), tulis `alt=""` (kosong), supaya *screen reader* melewatinya.

### Atribut `width` dan `height`

```html
<img src="foto.jpg" alt="Foto profil" width="200" height="200">
```

- Satuannya **piksel**, dan cukup ditulis angkanya (tanpa `px`)
- Kalau hanya diisi `width`, tinggi menyesuaikan otomatis supaya gambar tidak gepeng
- Nanti ukuran gambar lebih banyak diatur dengan **CSS**

### ⚠️ Kesalahan yang Sering Terjadi

| Masalah | Penyebab |
|---------|----------|
| Gambar tidak muncul, hanya teks `alt` | Path salah, atau nama file salah ketik |
| Muncul di komputer sendiri, tapi tidak di komputer lain | Memakai path seperti `C:\Users\...` |
| `Foto.JPG` tidak terbaca | Huruf besar/kecil berbeda (di server, `foto.jpg` ≠ `Foto.JPG`) |

> 🧠 **Tips:** beri nama file gambar dengan **huruf kecil dan tanda `-`**, contohnya `foto-profil.jpg`. Sama seperti aturan `id` di Materi 02!

---

## 2. List (Daftar)

HTML punya dua jenis daftar utama.

### A. Unordered List `<ul>`: Daftar Tanpa Urutan (Bullet)

Dipakai saat **urutan tidak penting**.

```html
<ul>
    <li>Gitar</li>
    <li>Piano</li>
    <li>Drum</li>
</ul>
```

Hasilnya:
- Gitar
- Piano
- Drum

### B. Ordered List `<ol>`: Daftar Berurutan (Nomor)

Dipakai saat **urutan penting**, misalnya langkah-langkah atau peringkat.

```html
<ol>
    <li>Nyalakan laptop</li>
    <li>Buka VS Code</li>
    <li>Mulai ngoding</li>
</ol>
```

Hasilnya:
1. Nyalakan laptop
2. Buka VS Code
3. Mulai ngoding

> ✨ Nomornya dibuat **otomatis** oleh browser. Kalau kamu menyisipkan item baru di tengah, nomor setelahnya ikut menyesuaikan, jadi **tidak perlu menulis `1.`, `2.` secara manual** seperti di Latihan 2.

### Arti Tag-nya

| Tag | Kepanjangan | Gunanya |
|-----|-------------|---------|
| `<ul>` | *unordered list* | Wadah daftar bullet |
| `<ol>` | *ordered list* | Wadah daftar bernomor |
| `<li>` | *list item* | **Satu** item di dalam daftar |

> ❗ **Aturan:** anak langsung dari `<ul>` atau `<ol>` **hanya boleh** `<li>`.

```html
❌ <ul>
       <p>Gitar</p>
   </ul>

✅ <ul>
       <li><p>Gitar</p></li>
   </ul>
```

### Atribut Tambahan `<ol>` (Opsional)

```html
<ol start="5">        <!-- mulai dari nomor 5 -->
<ol reversed>         <!-- urutan terbalik: 3, 2, 1 -->
<ol type="A">         <!-- pakai huruf: A, B, C -->
<ol type="i">         <!-- angka romawi: i, ii, iii -->
```

---

## 3. List Bersarang (*Nested List*)

Daftar boleh berada **di dalam** daftar lain. Letakkan list baru **di dalam `<li>`**:

```html
<ul>
    <li>Musik
        <ul>
            <li>Gitar</li>
            <li>Piano</li>
        </ul>
    </li>
    <li>Olahraga
        <ul>
            <li>Futsal</li>
            <li>Renang</li>
        </ul>
    </li>
</ul>
```

Hasilnya:
- Musik
  - Gitar
  - Piano
- Olahraga
  - Futsal
  - Renang

> ⚠️ Perhatikan: `</li>` penutup "Musik" ditulis **setelah** `</ul>` di dalamnya, karena daftar kecil itu **bagian dari** item "Musik".

---

## 4. Menu Link Memakai List

Inilah cara yang benar untuk membuat **daftar link**, sebagai pengganti `<br>` yang kamu pakai di Latihan 2:

```html
❌ Sebelumnya:
<p>Hobby:
    <br>
    1. <a href="#belajar">Belajar</a>
    <br>
    2. <a href="#main-musik">Main Musik</a>
</p>

✅ Lebih baik:
<h2>Daftar Hobi</h2>
<ol>
    <li><a href="#belajar">Belajar</a></li>
    <li><a href="#main-musik">Main Musik</a></li>
</ol>
```

Hampir semua **menu navigasi** di website (Beranda, Tentang, Kontak) dibuat dengan `<ul>` + `<li>` + `<a>`. Nanti dengan CSS, bullet-nya bisa dihilangkan dan list-nya dibuat berjajar ke samping.

---

## 5. Bonus: Gambar yang Bisa Diklik

Bungkus `<img>` dengan `<a>`:

```html
<a href="https://developer.mozilla.org" target="_blank">
    <img src="images/logo-mdn.png" alt="Logo MDN, buka situs MDN">
</a>
```

Karena gambar ini berfungsi sebagai link, teks `alt`-nya sebaiknya menjelaskan **tujuan link-nya** juga.

---

## 📝 Latihan 3

Buat folder `03-gambar-list/` berisi:
- `index.html`
- folder `images/` berisi **minimal 1 gambar** (foto apa saja, atau unduh dari [picsum.photos](https://picsum.photos) / [unsplash.com](https://unsplash.com))

### Isi `index.html`

**Requirement (yang dinilai):**

1. `<title>` dan satu `<h1>`, isinya bebas
2. **Gambar** dari folder `images/` dengan:
   - teks `alt` yang **deskriptif** (bukan sekadar "foto" atau "gambar")
   - ukuran diatur dengan `width` (nilai bebas)
3. **Menu** berupa `<ul>` berisi link ke 3 bagian di halaman yang sama (memakai `#id`)
4. Tiga bagian dengan `<h2>` (judul dan topik bebas, contohnya Skill, Target Belajar, Hobi):
   - satu bagian memakai **`<ul>`** (minimal 3 item)
   - satu bagian memakai **`<ol>`** (minimal 4 item yang urutannya bermakna)
   - satu bagian memakai **list bersarang** (minimal 2 kategori, masing-masing minimal 2 sub-item)
5. Link **kembali ke atas** halaman

**Konsep yang dilatih:** daftar dibuat dengan `<ul>`/`<ol>`, bukan `<br>`. Jadi usahakan latihan ini **tanpa `<br>`**.

> Letak elemen, teks link, judul, dan nama `id` **bebas**, selama fungsinya ada.
>
> 💡 Disarankan (tidak dinilai): `id` dan nama file gambar memakai huruf kecil dan `-`.

### 🎁 Tantangan Bonus

1. Gunakan `<ol type="A">` atau `<ol start="0">` di salah satu daftar
2. Tambahkan gambar kedua yang **bisa diklik** dan membuka website lain di tab baru

### ✔️ Cek Sendiri Sebelum Lapor

- [ ] Gambar muncul (bukan hanya teks `alt`)
- [ ] Coba ubah `src` jadi salah sebentar: apakah teks `alt` muncul? (lalu kembalikan)
- [ ] Anak langsung `<ul>` / `<ol>` hanya `<li>`
- [ ] Semua link menu melompat ke bagian yang benar
- [ ] Tidak ada `<br>`

---

## 🧪 Uji Pemahaman

1. Apa fungsi atribut `src` dan `alt` pada `<img>`?
2. Apakah `<img>` membutuhkan tag penutup?
3. Kapan sebaiknya memakai `<ul>`, dan kapan memakai `<ol>`?
4. Sebutkan 3 manfaat teks `alt`.
5. Gambar hanya hiasan, tidak punya arti. Bagaimana menulis `alt`-nya?
6. Kode berikut salah. Di mana letak salahnya?
   ```html
   <ul>
       <li>Musik</li>
       <ul>
           <li>Gitar</li>
       </ul>
   </ul>
   ```
7. Mengapa memakai path `C:\Users\Farrel\foto.jpg` adalah ide buruk?
8. Mengapa menu navigasi lebih baik dibuat dengan `<ul>` daripada `<br>`?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. `src` = lokasi/alamat gambar. `alt` = deskripsi teks pengganti gambar.
2. Tidak. `<img>` adalah *void element*.
3. `<ul>` saat urutan tidak penting (daftar belanja, skill). `<ol>` saat urutan penting (langkah-langkah, peringkat).
4. Tampil saat gambar gagal dimuat; dibacakan *screen reader* untuk tunanetra; membantu Google memahami gambar.
5. `alt=""` (kosong), supaya *screen reader* melewatinya.
6. `<ul>` di dalamnya ditaruh **di luar** `<li>`. Anak langsung `<ul>` hanya boleh `<li>`. Yang benar:
   ```html
   <ul>
       <li>Musik
           <ul>
               <li>Gitar</li>
           </ul>
       </li>
   </ul>
   ```
7. Path itu hanya ada di komputermu. Di komputer lain, atau setelah website di-online-kan, gambarnya tidak akan ditemukan. Gunakan path relatif seperti `images/foto.jpg`.
8. Karena `<ul>` memberi **makna** "ini sebuah daftar" (dipahami *screen reader* dan Google), dan lebih mudah diatur tampilannya dengan CSS.

</details>

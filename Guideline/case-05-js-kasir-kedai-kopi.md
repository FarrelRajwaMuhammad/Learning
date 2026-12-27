# Case 05 — Logika Dasar: Mesin Kasir Kedai Kopi Rimba (JavaScript)

⬅️ [Case 02](case-02-bootstrap-kedai-kopi.md) | 🏠 [Daftar Materi](README.md) | ➡️ [Case 06](case-06-dom-keranjang-kedai-kopi.md)

> **Semua yang kamu butuhkan ada di file ini.** Ikuti **Langkah** satu per satu. Setiap langkah berisi penjelasan singkat, contoh, tugas, dan ✅ cek. **Contekan JavaScript** ada di bagian bawah, untuk dibuka saat perlu.
>
> 🔍 Cari cepat dengan `Ctrl + F`: ketik kode dengan kurung siku, misalnya LANGKAH-5 atau JS-ARRAY diapit `[` `]`.

---

## 🧠 Kenapa Case Ini Penting?

Mulai sekarang kamu belajar **logika pemrograman**: cara membuat komputer **menghitung, mengecek, dan memutuskan**.

**Backend pada dasarnya adalah logika.** Saat nanti server Kedai Kopi Rimba menerima pesanan, yang dikerjakannya persis seperti case ini: mencari menu, menghitung total, mengecek diskon, dan menolak data yang salah. Bedanya, nanti datanya datang dari internet dan disimpan di database.

> 💡 Case ini punya **dua bagian**:
> - **Bagian A, Logika (Langkah 1–11):** program kasir yang hasilnya muncul di **Console** browser. Tidak ada tampilan, supaya kamu fokus pada **logika**.
> - **Bagian B, Tampilan (Langkah 12–13):** halaman **daftar menu** berbentuk **card** yang disusun dengan **grid Bootstrap** (materi dari Case 03 yang dilewati).

---

## 📨 Brief dari Klien

> "Kedai saya butuh **program kasir**. Kasir memasukkan pesanan (menu apa saja dan berapa banyak), lalu program:
> 1. Menghitung **subtotal**
> 2. Memberi **diskon 10%** kalau pelanggan adalah **member**
> 3. Menambahkan **pajak 10%** (dihitung **setelah** diskon)
> 4. Menghitung **kembalian**, atau memberi tahu kalau **uangnya kurang**
> 5. Menolak pesanan kalau **menunya tidak ada** atau **jumlahnya tidak masuk akal**
> 6. Mencetak **struk**"

---

## 🎯 Yang Akan Kamu Pelajari

| Konsep | Langkah |
|--------|---------|
| Menjalankan JavaScript & Console | 1 |
| Variabel (`const`, `let`) & tipe data | 2 |
| Operator & template string | 3 |
| Percabangan (`if / else`) | 4 |
| Function (fungsi) | 5 |
| Array & perulangan (`for...of`) | 6 |
| Object & array berisi object | 7 |
| Method array (`find`, `filter`, `map`, `reduce`) | 8 |
| Pseudocode: merencanakan sebelum menulis kode | 9 |
| Menyusun program utuh dari fungsi-fungsi kecil | 10 |
| Menguji program dengan skenario | 11 |
| **Grid Bootstrap**: `row`, `col`, 12 kolom, breakpoint | 12 |
| **Card Bootstrap**: kartu menu | 13 |

---

## ✅ Requirement (yang dinilai)

> Nama variabel, nama fungsi, teks pesan, dan tampilan struk **bebas**. Yang dinilai adalah **logika dan hasilnya**.
>
> 🎯 **Tujuan akhirnya: mesin kasir yang jadi dan berfungsi.** Tugas di setiap langkah hanyalah latihan coba-coba (*trial and error*) menuju ke sana, jadi **tidak dinilai**: boleh berantakan, dijadikan komentar, atau dihapus. Yang dinilai hanya program kasir di akhir.

1. `kasir.js` berjalan **tanpa error merah** di Console
2. **Data menu** berupa **array berisi object**, minimal **6 menu** dari minimal **2 kategori**, masing-masing punya `id`, `nama`, `harga`, `kategori`
3. Minimal **4 function buatanmu sendiri** yang memakai `return`
4. `if / else` dipakai untuk: **diskon member**, **uang kurang**, dan **menu tidak ditemukan / jumlah tidak valid**
5. Minimal **1 perulangan** dan minimal **2 method array** (`find`, `filter`, `map`, `reduce`)
6. Memakai `const` / `let` (**tidak memakai `var`**)
7. Struk menampilkan: daftar item (nama, jumlah, harga), subtotal, diskon, pajak, total, bayar, kembalian
8. **Lulus 5 skenario uji** di Langkah 11 dengan angka yang tepat

**Bagian B (Tampilan):**

9. `menu.html` menampilkan **semua menu** dari `daftarMenu` sebagai **card**
10. Card disusun dengan **grid** (`row` + `col`) yang **responsif**: jumlah kolom berbeda di HP dan di layar besar
11. Setiap card menampilkan minimal **nama, kategori, dan harga**, dan tinggi card dalam satu baris **sama rata**

---

## 📁 Struktur Folder

**Tidak perlu folder baru.** JavaScript langsung ditambahkan ke proyek **Kedai Kopi Rimba** yang sudah ada:

```
case-01-Kedai-kopi/
├── index.html
├── menu.html        ← memuat kasir.js + tempat grid & card (Bagian B)
├── reservasi.html
├── css/
│   └── rimba.css
├── js/
│   └── kasir.js     ← BARU: semua kode JavaScript case ini
└── Asset/
```

> 💡 **Kenapa bisa langsung di website?** Karena belum ada **API** atau server. Semua JavaScript di case ini berjalan **di browser** pengunjung. Nanti di Fase 4 (backend), sebagian logika ini (misalnya menghitung total dan menyimpan pesanan) akan **dipindah ke server**.

---

## [PEMBAGIAN-FILE] 🗂️ Semua Ditulis di `kasir.js`

Supaya sederhana, **semua tugas (latihan setiap langkah, program kasir, dan 10 soal logika) ditulis di satu file: `kasir.js`**.

### [PEMBAGIAN-FILE-2] ⚠️ Satu Hal yang Perlu Diingat: Nama Tidak Boleh Dobel

Di satu file, `const`/`let` dengan **nama yang sama tidak boleh dibuat dua kali**. Misalnya Langkah 3 membuat `subtotal`, lalu contoh di Langkah 4 juga membuat `subtotal`. Hasilnya error:

```
SyntaxError: Identifier 'subtotal' has already been declared
```

**Cara paling mudah:** setelah satu langkah ✅ berhasil, **jadikan komentar** kode latihannya sebelum lanjut ke langkah berikutnya. Blok kodenya, lalu tekan `Ctrl + /`:

```js
// ===== Langkah 3 (sudah berhasil) =====
// const subtotal = 3 * 25000 + 20000;
// console.log(subtotal);

// ===== Langkah 4 =====
const subtotal = 113000;   // aman, karena yang lama sudah jadi komentar
```

Kodenya tetap tersimpan untuk dibaca ulang, tapi tidak dijalankan.

> 💡 **Yang jangan dijadikan komentar:** bagian program kasir yang dipakai sampai akhir, yaitu fungsi-fungsi Langkah 5, `daftarMenu` (Langkah 7), `cariMenu` (Langkah 8), dan `buatStruk` (Langkah 10).
>
> Variabel **di dalam function** (misalnya `subtotal` di dalam `buatStruk`) tidak bentrok dengan variabel di luar, jadi aman.

---

## 🪜 Langkah Kerja

### 📊 Progres

| Langkah | Isi | Status |
|---------|-----|--------|
| 1 | Menjalankan JavaScript | ✅ |
| 2 | Variabel & tipe data | ✅ |
| 3 | Operator & template string | ✅ |
| 4 | `if / else` | ✅ |
| 5 | Function | ✅ |
| 6 | Array & perulangan | ✅ |
| 7 | Object | ✅ |
| 8 | Method array | ✅ |
| 9 | Pseudocode | ⬜ |
| 10 | Program kasir utuh | ✅ (dibantu) |
| 11 | Uji 5 skenario | ✅ (dibantu) |
| 12 | Grid Bootstrap | ✅ |
| 13 | Card menu | ✅ |
| 🧩 | Latihan logika (10 soal) | ⬜ |

**Aturan main:** tulis kode, simpan, **refresh browser** (`F5`), lalu lihat Console. Baru lanjut.

> ✍️ **Ketik sendiri, jangan copy-paste.** Berbeda dengan Bootstrap, di sini tanganmu perlu "hafal" sintaksnya. Contoh kode boleh dilihat, tapi ketik ulang.

---

### [LANGKAH-1] Menjalankan JavaScript

**1. Buat folder `js/`** di dalam `case-01-Kedai-kopi/`, lalu buat file **`js/kasir.js`** (semua kode case ini ditulis di file ini).

**2. Muat `kasir.js` di `menu.html`**, tepat sebelum `</body>`, **di bawah** script Bootstrap:

```html
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="js/kasir.js"></script>
</body>
```

**3. Di `kasir.js`, tulis:**

```js
console.log("Halo dari kasir Kedai Kopi Rimba!");
```

**4. Jalankan:** buka `menu.html` dengan Live Server, tekan `F12`, lalu buka tab **Console**.

> 💡 `console.log(...)` = "tolong tampilkan ini di Console". Ini alat utamamu untuk melihat isi data dan mencari kesalahan (*debugging*).

**✅ Cek:** tulisan "Halo dari kasir Kedai Kopi Rimba!" muncul di Console.

> ⚠️ Kalau muncul tulisan **merah**, itu error. Bacalah pesannya: biasanya ada **nama file dan nomor baris** yang salah. Klik link-nya untuk langsung menuju baris itu.

---

### [LANGKAH-2] Variabel & Tipe Data

**Variabel** = **kotak berlabel** untuk menyimpan data.

```js
const namaKedai = "Kedai Kopi Rimba";   // const = isinya TIDAK akan diganti
let jumlahPengunjung = 0;               // let   = isinya BISA diganti
jumlahPengunjung = 5;                   // ✅ boleh, karena let
// namaKedai = "Kedai Lain";            // ❌ error, karena const
```

> 🧠 **Aturan praktis:** selalu pakai `const`. Ganti ke `let` hanya kalau nilainya memang perlu berubah. **Jangan pakai `var`** (cara lama, banyak jebakannya).

**Tipe data dasar:**

| Tipe | Contoh | Keterangan |
|------|--------|------------|
| `string` | `"Espresso"`, `'Kopi'` | Teks, diapit tanda kutip |
| `number` | `18000`, `2.5` | Angka (tanpa titik ribuan!) |
| `boolean` | `true`, `false` | Benar / salah |
| `null` | `null` | Sengaja dikosongkan |
| `undefined` | `undefined` | Belum diberi nilai |

```js
console.log(typeof namaKedai);   // "string"
console.log(typeof 18000);       // "number"
```

> ⚠️ Menulis `18.000` di JavaScript artinya **delapan belas koma nol**, bukan delapan belas ribu. Tulis `18000`.

**📝 Tugas:** buat variabel untuk informasi kedai: nama kedai, tahun berdiri, apakah buka hari ini (`true`/`false`), dan persentase pajak (`0.1`). Tampilkan semuanya dengan `console.log`.

**✅ Cek:** keempat nilai muncul di Console tanpa error.

---

### [LANGKAH-3] Operator & Template String

**Operator matematika:**

```js
const harga = 18000;
const jumlah = 2;

const subtotal = harga * jumlah;    // 36000  (* = kali)
const pajak = subtotal * 0.1;       // 3600
const total = subtotal + pajak;     // 39600
console.log(total);
```

| Operator | Arti |
|----------|------|
| `+` `-` `*` `/` | Tambah, kurang, kali, bagi |
| `%` | Sisa bagi (`10 % 3` = `1`) |
| `Math.round(x)` | Bulatkan ke angka terdekat |

**Template string** = menyisipkan variabel ke dalam teks memakai **backtick** `` ` `` (tombol di kiri angka 1):

```js
const nama = "Espresso";
console.log(`Pesanan: ${nama} x${jumlah} = Rp${subtotal}`);
// Pesanan: Espresso x2 = Rp36000
```

`${...}` = "isi bagian ini dengan nilai variabel".

> ⚠️ **Jebakan angka desimal.** Coba `console.log(95000 * 1.1)`. Hasilnya `104500.00000000001`, bukan `104500`! Komputer menyimpan angka desimal dengan sedikit ketidaktepatan (contoh terkenal: `0.1 + 0.2` = `0.30000000000000004`). Untuk uang, **bulatkan** dengan `Math.round(...)`. Di dunia kerja, aplikasi keuangan sering menyimpan uang sebagai angka bulat (misalnya dalam satuan rupiah atau sen) karena alasan ini.

**📝 Tugas:** hitung pesanan **3 Kopi Susu Gula Aren** (Rp25.000) + **1 French Fries** (Rp20.000). Tampilkan subtotal, pajak 10%, dan total memakai template string.

**✅ Cek:** subtotal **95000**, pajak **9500**, total **104500**.

---

### [LANGKAH-4] Percabangan: `if / else`

`if` = "**jika** kondisi ini benar, lakukan ini".

```js
const isMember = true;
const subtotal = 113000;

let diskon = 0;
if (isMember) {
    diskon = subtotal * 0.1;
}
console.log(`Diskon: ${diskon}`);   // Diskon: 11300
```

```js
const total = 96800;
const uangBayar = 50000;

if (uangBayar >= total) {
    console.log(`Kembalian: ${uangBayar - total}`);
} else {
    console.log(`Uang kurang: ${total - uangBayar}`);
}
```

**Operator perbandingan & logika:**

| Operator | Arti |
|----------|------|
| `===` | Sama dengan (**pakai tiga `=`**) |
| `!==` | Tidak sama dengan |
| `>` `<` `>=` `<=` | Lebih besar, lebih kecil, ... |
| `&&` | **DAN**: dua-duanya harus benar |
| `\|\|` | **ATAU**: salah satu benar sudah cukup |
| `!` | **BUKAN**: membalik `true` ↔ `false` |

> ⚠️ `=` itu **mengisi** variabel. `===` itu **membandingkan**. Tertukar keduanya adalah kesalahan paling umum.

**Lebih dari dua kemungkinan → `else if`:**

```js
if (total >= 200000) {
    console.log("Dapat bonus kopi gratis!");
} else if (total >= 100000) {
    console.log("Dapat bonus cookies!");
} else {
    console.log("Terima kasih!");
}
```

**📝 Tugas:** buat variabel `jumlah`. Kalau `jumlah` **kurang dari atau sama dengan 0**, tampilkan "Jumlah harus lebih dari 0". Kalau **lebih dari 20**, tampilkan "Pesanan terlalu banyak, hubungi kasir". Selain itu tampilkan "Jumlah valid". Coba ganti nilainya: `-1`, `0`, `5`, `25`.

**✅ Cek:** keempat nilai menghasilkan pesan yang benar.

---

### [LANGKAH-5] Function (Fungsi)

**Function** = **resep** yang diberi nama. Ditulis sekali, dipakai berkali-kali.

```js
//        nama        parameter (bahan)
function hitungPajak(angka) {
    return Math.round(angka * 0.1);   // return = hasil yang "dikembalikan"
}

console.log(hitungPajak(71000));   // 7100
console.log(hitungPajak(101700));  // 10170
```

```
hitungPajak(71000)
     │        │
     │        └── argumen: nilai yang dimasukkan
     └── memanggil resep
```

> 🧠 **Tanpa `return`, fungsi tidak "mengembalikan" apa pun** (hasilnya `undefined`). `console.log` di dalam fungsi **hanya menampilkan**, tidak mengembalikan nilai. Bedakan keduanya!

**Fungsi dengan lebih dari satu parameter:**

```js
function hitungDiskon(subtotal, isMember) {
    if (isMember) {
        return Math.round(subtotal * 0.1);
    }
    return 0;
}

console.log(hitungDiskon(113000, true));   // 11300
console.log(hitungDiskon(113000, false));  // 0
```

**Fungsi format Rupiah** (pakai terus sampai akhir case):

```js
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

console.log(formatRupiah(111870));   // Rp111.870
```

> 💡 **Satu fungsi = satu tugas.** Fungsi kecil lebih mudah dicek dan dipakai ulang. Ini prinsip yang sama yang nanti kamu pakai di backend.

**📝 Tugas:** buat **4 fungsi**: `formatRupiah`, `hitungDiskon(subtotal, isMember)`, `hitungPajak(angka)`, dan `hitungKembalian(total, uangBayar)`. Uji setiap fungsi dengan `console.log`.

**✅ Cek:** `hitungDiskon(113000, true)` → `11300`, `hitungPajak(101700)` → `10170`, `hitungKembalian(78100, 100000)` → `21900`, `formatRupiah(21900)` → `Rp21.900`.

---

### [LANGKAH-6] Array & Perulangan

**Array** = **daftar** data, ditulis di dalam `[ ]`. Urutannya dimulai dari **0**.

```js
const daftarKopi = ["Espresso", "Americano", "Kopi Susu Gula Aren"];

console.log(daftarKopi[0]);        // "Espresso"   (indeks 0 = item pertama)
console.log(daftarKopi.length);    // 3            (jumlah item)

daftarKopi.push("Rimba Coffee");   // tambah item di akhir
```

**Perulangan `for...of`** = "untuk **setiap** item di daftar, lakukan ini":

```js
for (const kopi of daftarKopi) {
    console.log(`- ${kopi}`);
}
```

**Perulangan dengan nomor (`for` klasik):**

```js
for (let i = 0; i < daftarKopi.length; i++) {
    console.log(`${i + 1}. ${daftarKopi[i]}`);
}
// 1. Espresso
// 2. Americano ...
```

```
for (let i = 0;   i < daftarKopi.length;   i++)
      mulai dari 0  selama i masih < 4      tambah 1 setiap putaran
```

**Pola penting: menjumlahkan dengan perulangan**

```js
const hargaPesanan = [18000, 35000, 20000];
let total = 0;
for (const harga of hargaPesanan) {
    total = total + harga;      // bisa juga ditulis: total += harga;
}
console.log(total);   // 73000
```

**📝 Tugas:** buat array berisi **harga** 5 menu. Dengan perulangan, hitung (a) **total** semua harga dan (b) **harga termahal** (tanpa `Math.max`. Petunjuk: simpan "termahal sejauh ini" di variabel `let`, lalu bandingkan dengan `if`).

**✅ Cek:** coba dengan `[18000, 24000, 25000, 43000, 35000]` → total **145000**, termahal **43000**.

---

### [LANGKAH-7] Object

**Object** = satu "kartu data" yang punya beberapa **properti** (`kunci: nilai`), ditulis di dalam `{ }`.

```js
const espresso = {
    id: 1,
    nama: "Espresso",
    harga: 18000,
    kategori: "kopi"
};

console.log(espresso.nama);    // "Espresso"
console.log(espresso.harga);   // 18000
```

**Array berisi object** = **tabel data**. Bentuk ini akan kamu temui **terus-menerus**, karena data dari database nanti bentuknya persis seperti ini:

```js
const daftarMenu = [
    { id: 1, nama: "Espresso",            harga: 18000, kategori: "kopi" },
    { id: 2, nama: "Americano",           harga: 24000, kategori: "kopi" },
    { id: 3, nama: "Kopi Susu Gula Aren", harga: 25000, kategori: "kopi" },
    { id: 4, nama: "Rimba Coffee",        harga: 43000, kategori: "kopi" },
    { id: 5, nama: "Nasi Goreng Ayam",    harga: 35000, kategori: "makanan" },
    { id: 6, nama: "Indomie Rebus",       harga: 20000, kategori: "makanan" },
    { id: 7, nama: "French Fries",        harga: 20000, kategori: "platter" },
    { id: 8, nama: "Mix Platter",         harga: 40000, kategori: "platter" }
];

for (const menu of daftarMenu) {
    console.log(`${menu.id}. ${menu.nama} - ${formatRupiah(menu.harga)}`);
}
```

| Tabel di Case 01 (HTML) | Array of object (JS) | Tabel database (nanti) |
|-------------------------|----------------------|------------------------|
| Satu baris `<tr>` | Satu object `{ }` | Satu baris (row) |
| Satu kolom `<th>` | Satu properti (`nama`) | Satu kolom (column) |

> ⚠️ **Gunakan ID dan harga di atas** supaya hasil uji di Langkah 11 cocok. Menu lain dari `menu.html` (Jungle Ice, Ayam Bakar Madu, Onion Ring, dll.) **boleh ditambahkan** dengan ID **9, 10, 11, dan seterusnya**.

**📝 Tugas:** salin (ketik) `daftarMenu` di atas ke `kasir.js`, lalu cetak **daftar menu** di Console. Kalau mau, tambahkan kategori di setiap baris.

**✅ Cek:** 8 menu tercetak rapi dengan harga dalam format Rupiah.

---

### [LANGKAH-8] Method Array: `find`, `filter`, `map`, `reduce`

Ini "alat siap pakai" untuk mengolah array, sehingga kamu tidak perlu menulis perulangan manual setiap saat.

| Method | Pertanyaan yang dijawab | Hasilnya |
|--------|------------------------|----------|
| `find` | "Mana **satu** item yang cocok?" | **1 item** (atau `undefined` kalau tidak ada) |
| `filter` | "Mana **saja** item yang cocok?" | **Array baru** (bisa kosong) |
| `map` | "Ubah **setiap** item menjadi apa?" | **Array baru**, jumlahnya sama |
| `reduce` | "Gabungkan semua item menjadi **satu nilai**" | **1 nilai** (misalnya total) |

```js
// find: cari menu dengan id 5
const menu5 = daftarMenu.find((menu) => menu.id === 5);
console.log(menu5.nama);   // "Nasi Goreng Ayam"

// filter: semua menu kategori kopi
const semuaKopi = daftarMenu.filter((menu) => menu.kategori === "kopi");
console.log(semuaKopi.length);   // 4

// map: ambil nama saja
const namaMenu = daftarMenu.map((menu) => menu.nama);
console.log(namaMenu);   // ["Espresso", "Americano", ...]

// reduce: jumlahkan semua harga
const totalHarga = daftarMenu.reduce((total, menu) => total + menu.harga, 0);
console.log(totalHarga);   // 225000
```

**Membaca `(menu) => menu.id === 5`:**

```
(menu) => menu.id === 5
  │     │       │
  │     │       └── kondisi yang dicek untuk setiap menu
  │     └── "menghasilkan"
  └── setiap item array, satu per satu, diberi nama "menu"
```

Ini disebut **arrow function**: function singkat tanpa kata `function` dan `return`.

**Membaca `reduce`:**

```
reduce((total, menu) => total + menu.harga, 0)
         │      │                           │
         │      │                           └── nilai awal total = 0
         │      └── item yang sedang diproses
         └── hasil sementara dari putaran sebelumnya
```

> 🧠 Kalau `reduce` masih membingungkan, tidak apa-apa. Perulangan `for...of` dari Langkah 6 menghasilkan hal yang sama. `reduce` hanya cara singkatnya.

**📝 Tugas:**
1. Buat fungsi `cariMenu(id)` yang memakai `find` dan **mengembalikan** menunya
2. Coba `cariMenu(3)` dan `cariMenu(99)`. Apa hasilnya untuk id 99?
3. Pakai `filter` untuk menampilkan semua menu dengan harga **di bawah Rp25.000**

**✅ Cek:** `cariMenu(3).nama` → `"Kopi Susu Gula Aren"`, `cariMenu(99)` → `undefined`, dan menu di bawah Rp25.000 ada **4** (Espresso, Americano, Indomie Rebus, French Fries).

---

### [LANGKAH-9] Pseudocode: Rencanakan Dulu, Baru Ngoding

Programmer yang baik **tidak langsung menulis kode** untuk masalah besar. Mereka menulis **pseudocode** dulu: langkah-langkah dalam bahasa manusia.

**📝 Tugas:** sebelum Langkah 10, tulis rencana program kasir sebagai **komentar** di `kasir.js`. Contoh awalnya:

```js
// RENCANA: fungsi buatStruk(pesanan, isMember, uangBayar)
// 1. Untuk setiap item di pesanan:
//    a. Cari menunya berdasarkan id
//    b. Kalau menu tidak ada → tampilkan error, BERHENTI
//    c. Kalau jumlah <= 0 → tampilkan error, BERHENTI
//    d. Hitung harga x jumlah, tambahkan ke subtotal
// 2. Hitung diskon (kalau member)
// 3. ...
// 4. ...
```

Lanjutkan sendiri nomor 3 dan seterusnya.

> 💡 Kalau kamu tidak bisa menuliskan langkahnya dalam bahasa Indonesia, kamu belum bisa menuliskannya dalam JavaScript. Pseudocode memisahkan **"berpikir"** dari **"mengetik"**.

**✅ Cek:** rencanamu mencakup semua permintaan klien di Brief (subtotal, diskon, pajak, kembalian/uang kurang, validasi, struk).

---

### [LANGKAH-10] Program Kasir Utuh

Sekarang gabungkan semuanya. **Format pesanan** yang dipakai:

```js
const pesanan = [
    { idMenu: 1, jumlah: 2 },   // 2 Espresso
    { idMenu: 5, jumlah: 1 }    // 1 Nasi Goreng Ayam
];
```

**📝 Tugas:** buat fungsi **`buatStruk(pesanan, isMember, uangBayar)`** sesuai pseudocode-mu di Langkah 9. Gunakan fungsi-fungsi yang sudah kamu buat (`cariMenu`, `hitungDiskon`, `hitungPajak`, `formatRupiah`, dst.).

**Aturan perhitungan:**
1. **Subtotal** = jumlah dari (harga × jumlah) untuk setiap item
2. **Diskon** = 10% dari subtotal, **hanya untuk member**
3. **Pajak** = 10% dari (subtotal − diskon)
4. **Total** = subtotal − diskon + pajak
5. Bulatkan diskon dan pajak dengan `Math.round`

**Contoh tampilan struk** (bentuknya bebas):

```
====== KEDAI KOPI RIMBA ======
Espresso x2            Rp36.000
Nasi Goreng Ayam x1    Rp35.000
------------------------------
Subtotal               Rp71.000
Diskon member          Rp0
Pajak 10%              Rp7.100
Total                  Rp78.100
Bayar                  Rp100.000
Kembalian              Rp21.900
==============================
```

<details>
<summary>[PETUNJUK-1] Cara "berhenti" di tengah fungsi kalau ada error</summary>

Gunakan `return` lebih awal. Begitu `return` dijalankan, sisa fungsi **tidak** dijalankan lagi:

```js
function contoh(jumlah) {
    if (jumlah <= 0) {
        console.log("Jumlah harus lebih dari 0");
        return;   // berhenti di sini
    }
    console.log("Lanjut menghitung...");
}
```

Pola ini disebut **guard clause** (penjaga), dan sangat sering dipakai di backend untuk menolak data yang salah.

</details>

<details>
<summary>[PETUNJUK-2] Kerangka fungsi buatStruk (kalau benar-benar buntu)</summary>

```js
function buatStruk(pesanan, isMember, uangBayar) {
    let subtotal = 0;
    const barisItem = [];   // untuk menyimpan teks setiap baris item

    for (const item of pesanan) {
        const menu = cariMenu(item.idMenu);

        // TODO: kalau menu tidak ditemukan → pesan error + return
        // TODO: kalau jumlah tidak valid → pesan error + return

        const hargaItem = menu.harga * item.jumlah;
        subtotal += hargaItem;
        barisItem.push(`${menu.nama} x${item.jumlah}  ${formatRupiah(hargaItem)}`);
    }

    // TODO: hitung diskon, pajak, total
    // TODO: kalau uang kurang → pesan error + return
    // TODO: cetak struk
}
```

</details>

<details>
<summary>[PETUNJUK-3] Merapikan kolom struk (opsional)</summary>

`padEnd(n)` menambahkan spasi di belakang teks sampai panjangnya `n` karakter:

```js
console.log("Subtotal".padEnd(22) + "Rp71.000");
console.log("Pajak 10%".padEnd(22) + "Rp7.100");
```

</details>

**✅ Cek:** panggil `buatStruk(pesanan, false, 100000)` dengan pesanan di atas, dan hasilnya sama dengan contoh struk.

---

### [LANGKAH-11] Uji 5 Skenario

Di dunia kerja, program **diuji** dengan berbagai kasus, termasuk kasus yang "nakal". Jalankan kelima skenario ini di akhir `kasir.js`:

| # | Pesanan | Member? | Bayar | Hasil yang benar |
|---|---------|---------|-------|------------------|
| A | 2× Espresso (id 1), 1× Nasi Goreng Ayam (id 5) | Tidak | Rp100.000 | Subtotal **Rp71.000**, diskon **Rp0**, pajak **Rp7.100**, total **Rp78.100**, kembalian **Rp21.900** |
| B | 2× Kopi Susu Gula Aren (id 3), 1× French Fries (id 7), 1× Rimba Coffee (id 4) | **Ya** | Rp120.000 | Subtotal **Rp113.000**, diskon **Rp11.300**, pajak **Rp10.170**, total **Rp111.870**, kembalian **Rp8.130** |
| C | 1× Mix Platter (id 8), 2× Americano (id 2) | Tidak | Rp50.000 | Total **Rp96.800**, lalu pesan **"Uang kurang Rp46.800"** (tidak ada kembalian) |
| D | 1× menu id **99** | Tidak | Rp50.000 | Pesan **"Menu dengan id 99 tidak ditemukan"**, tidak ada struk |
| E | **0**× Espresso (id 1) | Tidak | Rp50.000 | Pesan **"Jumlah harus lebih dari 0"**, tidak ada struk |

Contoh menjalankan skenario A:

```js
console.log("--- Skenario A ---");
buatStruk([{ idMenu: 1, jumlah: 2 }, { idMenu: 5, jumlah: 1 }], false, 100000);
```

**✅ Cek:** kelima skenario menghasilkan angka/pesan yang tepat (teks pesannya boleh berbeda, asal maknanya sama).

> 🧠 Skenario D dan E adalah **validasi input**. Di backend nanti, validasi seperti ini **wajib**, karena data dari pengguna tidak boleh langsung dipercaya.

---

## 🎨 Bagian B: Tampilan Daftar Menu (Grid & Card)

> Bagian ini memakai **Bootstrap** lagi, sama seperti Case 02. Kode HTML Bootstrap **boleh disalin** dari contoh, yang penting pahami arti class-nya.
>
> Program kasir (Bagian A) tetap jalan di Console. Bagian B menambah **tampilan** di `menu.html`.

### [LANGKAH-12] Grid Bootstrap: Menyusun Kolom

**1. Tempatnya:** `menu.html`. Bootstrap dan `rimba.css` sudah terpasang sejak Case 02, jadi tinggal menulis grid di dalam `<main>`, **di bawah `<h1>`**:

```html
<main class="container my-5">
    <h1 class="text-rimba mb-4">Menu Kedai Kopi Rimba</h1>

    <!-- grid & card ditulis di sini -->

    <!-- tabel menu yang lama (boleh dihapus setelah card jadi, atau tetap disimpan) -->
</main>
```

> 💡 Setelah card selesai, **tabel menu yang lama boleh dihapus**, karena card sudah menampilkan isi yang sama dengan lebih menarik. Kalau mau, boleh juga tetap disimpan. Bebas.

**2. Pahami cara kerja grid.** Bayangkan satu baris (`row`) dibagi menjadi **12 kotak kecil** yang sama lebar. Setiap kolom (`col-…`) "mengambil" sebagian dari 12 kotak itu:

```
row:  [ 1 ][ 2 ][ 3 ][ 4 ][ 5 ][ 6 ][ 7 ][ 8 ][ 9 ][10 ][11 ][12 ]

col-12:  [ ─────────────────── 12 ─────────────────── ]           → 1 per baris
col-6:   [ ──────── 6 ──────── ][ ──────── 6 ──────── ]           → 2 per baris
col-4:   [ ──── 4 ──── ][ ──── 4 ──── ][ ──── 4 ──── ]            → 3 per baris
col-3:   [ ─ 3 ─ ][ ─ 3 ─ ][ ─ 3 ─ ][ ─ 3 ─ ]                     → 4 per baris
```

**3. Breakpoint: jumlah kolom berbeda di setiap ukuran layar.** Ini kunci tampilan *responsive*:

```html
<div class="row g-4">
    <div class="col-12 col-sm-6 col-lg-3"> ... </div>
    <div class="col-12 col-sm-6 col-lg-3"> ... </div>
    ...
</div>
```

| Class | Berlaku mulai lebar layar | Artinya |
|-------|---------------------------|---------|
| `col-12` | Semua ukuran (HP) | 12/12 = penuh, **1 per baris** |
| `col-sm-6` | ≥ 576px (HP besar / tablet kecil) | 6/12 = setengah, **2 per baris** |
| `col-lg-3` | ≥ 992px (laptop) | 3/12 = seperempat, **4 per baris** |

Bacanya: "di HP penuh, mulai tablet setengah, mulai laptop seperempat".

| Class lain | Artinya |
|------------|---------|
| `row` | Wadah baris. **Kolom harus selalu berada di dalam `row`** |
| `g-4` | *Gutter*: jarak antar-kolom (0–5) |

**📝 Tugas:** sebelum membuat card, coba dulu grid dengan **8 kotak berwarna** supaya terlihat jelas:

```html
<div class="row g-4">
    <div class="col-12 col-sm-6 col-lg-3">
        <div class="p-3 bg-rimba text-light rounded">Kotak 1</div>
    </div>
    <!-- ulangi sampai Kotak 8 -->
</div>
```

**✅ Cek:** persempit dan perlebar jendela browser (atau pakai ikon 📱 di DevTools). Di layar lebar ada **4 kotak per baris**, di layar sedang **2**, dan di layar HP **1**.

---

### [LANGKAH-13] Card: Kartu Menu

**Card** = kotak berbingkai berisi gambar, judul, teks, dan tombol. Cocok untuk menampilkan produk atau menu.

**Ganti kotak berwarna di Langkah 12 dengan card:**

```html
<div class="row g-4">
    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">kopi</span>
                <h2 class="card-title h5">Espresso</h2>
                <p class="card-text text-muted">Double shot coffee</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp18.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>
    <!-- card berikutnya ... -->
</div>
```

| Class | Artinya |
|-------|---------|
| `card` | Kotak kartu berbingkai |
| `h-100` | Tinggi 100% dari kolomnya, sehingga **semua card dalam satu baris sama tinggi** |
| `shadow-sm` | Bayangan tipis |
| `card-body` | Bagian isi card (sudah punya padding) |
| `card-title` / `card-text` | Judul / teks di dalam card |
| `badge` | Label kecil (di sini untuk kategori) |
| `d-flex flex-column` + `mt-auto` | Trik supaya **harga dan tombol selalu di bagian bawah card**, walaupun panjang deskripsinya berbeda |
| `align-self-start` | Badge tidak melebar penuh |

**Menambah gambar (opsional):** taruh tepat **di atas** `card-body`:

```html
<img src="Asset/nama-file.jpeg" class="card-img-top" alt="Secangkir espresso">
```

Gambarnya diambil dari folder `Asset/` milikmu. Atau pakai emoji besar sebagai pengganti gambar, misalnya `<div class="fs-1 text-center pt-3">☕</div>`.

### [KODE-CARD] Kode Lengkap Grid + 8 Card (siap disalin)

Salin semuanya ke `menu.html`, di dalam `<main>`, tepat **di bawah `<h1>`**. Deskripsinya boleh kamu ganti.

```html
<div class="row g-4 mb-5" id="daftar-menu">

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">kopi</span>
                <h2 class="card-title h5">Espresso</h2>
                <p class="card-text text-muted">Kopi pekat dalam cangkir kecil</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp18.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">kopi</span>
                <h2 class="card-title h5">Americano</h2>
                <p class="card-text text-muted">Espresso dengan tambahan air</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp24.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">kopi</span>
                <h2 class="card-title h5">Kopi Susu Gula Aren</h2>
                <p class="card-text text-muted">Kopi susu dengan manis gula aren</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp25.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">kopi</span>
                <h2 class="card-title h5">Rimba Coffee</h2>
                <p class="card-text text-muted">Kopi andalan Kedai Kopi Rimba</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp43.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">makanan</span>
                <h2 class="card-title h5">Nasi Goreng Ayam</h2>
                <p class="card-text text-muted">Nasi goreng dengan potongan ayam</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp35.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">makanan</span>
                <h2 class="card-title h5">Indomie Rebus</h2>
                <p class="card-text text-muted">Mie rebus hangat</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp20.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">platter</span>
                <h2 class="card-title h5">French Fries</h2>
                <p class="card-text text-muted">Kentang goreng renyah</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp20.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

    <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-rimba align-self-start mb-2">platter</span>
                <h2 class="card-title h5">Mix Platter</h2>
                <p class="card-text text-muted">Aneka camilan dalam satu piring</p>
                <p class="fw-bold fs-5 mt-auto mb-3">Rp40.000</p>
                <button type="button" class="btn btn-rimba">+ Tambah</button>
            </div>
        </div>
    </div>

</div>
```

### [KODE-CARD-JS] Cara Singkat: Card Dibuat Otomatis (opsional)

Daripada menulis 8 card, JavaScript bisa membuatnya dari `daftarMenu`. Di `menu.html` cukup tulis wadah kosong:

```html
<div class="row g-4 mb-5" id="daftar-menu"></div>
```

Lalu tambahkan di bagian **paling bawah** `kasir.js`:

```js
const wadah = document.querySelector("#daftar-menu")

if (wadah) {                          // hanya jalan di halaman yang punya #daftar-menu
    wadah.innerHTML = ""              // kosongkan dulu
    for (const menu of daftarMenu) {  // ulangi untuk setiap menu
        wadah.innerHTML += `
            <div class="col-12 col-sm-6 col-lg-3">
                <div class="card h-100 shadow-sm">
                    <div class="card-body d-flex flex-column">
                        <span class="badge bg-rimba align-self-start mb-2">${menu.kategori}</span>
                        <h2 class="card-title h5">${menu.nama}</h2>
                        <p class="fw-bold fs-5 mt-auto mb-3">${formatRupiah(menu.harga)}</p>
                        <button type="button" class="btn btn-rimba">+ Tambah</button>
                    </div>
                </div>
            </div>`
    }
}
```

> 💡 Pilih **salah satu** saja: card manual atau otomatis. Dengan cara otomatis, kalau harga di `daftarMenu` diubah, card-nya ikut berubah.

**📝 Tugas:**
1. Buat card untuk **semua menu** di `daftarMenu` (nama, kategori, harga sesuai data; deskripsi bebas)
2. Tombol "+ Tambah" **belum perlu berfungsi**. Nanti di Case 06 tombol ini akan menambahkan menu ke keranjang

**✅ Cek:**
- Semua menu tampil sebagai card dengan nama, kategori, dan harga yang benar
- Card dalam satu baris **sama tinggi**, dan tombolnya sejajar di bawah
- Tampilan berubah 4 → 2 → 1 kolom saat jendela disempitkan
- Console masih menampilkan hasil kasir dari Bagian A (artinya `kasir.js` tetap jalan)

<details>
<summary>[PETUNJUK-6] Bonus: kelompokkan card per kategori</summary>

Buat satu judul dan satu `row` untuk setiap kategori:

```html
<h2 class="text-rimba h4 mt-5 mb-3">☕ Kopi</h2>
<div class="row g-4">
    <!-- 4 card kopi -->
</div>

<h2 class="text-rimba h4 mt-5 mb-3">🍛 Makanan</h2>
<div class="row g-4">
    <!-- 2 card makanan -->
</div>
```

Ini mirip soal latihan logika nomor 10 (`kelompokkanMenu`), tapi masih ditulis manual. Di Case 06, keduanya akan digabung: JavaScript mengelompokkan data lalu membuat card-nya otomatis.

</details>

> 💭 **Terasa repetitif menulis card satu per satu?** Memang! Bayangkan kalau menunya 50. Itulah masalah yang akan diselesaikan **Case 06**: JavaScript membaca `daftarMenu` lalu **membuat card otomatis**, sehingga kalau harga di data berubah, tampilannya ikut berubah.


---

## 🧩 Latihan Logika (10 Soal)

Kerjakan di **`kasir.js`**, di bagian paling bawah. Setiap soal = **satu fungsi** yang memakai `return`. Urutannya dari mudah ke sulit.

| No | Soal | Contoh | Hasil |
|----|------|--------|-------|
| 1 | `cekGenap(n)`: `true` kalau genap | `cekGenap(4)` | `true` |
| 2 | `fizzBuzz(n)`: cetak 1 sampai n. Kelipatan 3 → "Fizz", kelipatan 5 → "Buzz", kelipatan keduanya → "FizzBuzz" | `fizzBuzz(15)` | `1, 2, Fizz, 4, Buzz, …, 14, FizzBuzz` |
| 3 | `terbesar(arr)`: angka terbesar, **tanpa `Math.max`** | `terbesar([3, 9, 2])` | `9` |
| 4 | `balikTeks(teks)`: balik urutan huruf | `balikTeks("kopi")` | `"ipok"` |
| 5 | `hitungVokal(teks)`: jumlah huruf a, i, u, e, o | `hitungVokal("rimba")` | `2` |
| 6 | `cekPalindrom(teks)`: `true` kalau dibaca dari belakang sama | `cekPalindrom("katak")` | `true` |
| 7 | `faktorial(n)`: n × (n−1) × … × 1 | `faktorial(5)` | `120` |
| 8 | `cekPrima(n)`: `true` kalau hanya habis dibagi 1 dan dirinya sendiri | `cekPrima(7)` / `cekPrima(9)` | `true` / `false` |
| 9 | `hitungHuruf(teks)`: berapa kali setiap huruf muncul (hasilnya **object**) | `hitungHuruf("kopi kopi")` | `{ k: 2, o: 2, p: 2, i: 2 }` (spasi diabaikan) |
| 10 | `kelompokkanMenu(daftarMenu)`: kelompokkan menu per kategori (hasilnya **object** berisi **array**) | `kelompokkanMenu(daftarMenu)` | `{ kopi: [4 menu], makanan: [2 menu], platter: [2 menu] }` |

<details>
<summary>[PETUNJUK-4] Petunjuk soal 1–5</summary>

1. Pakai `%` (sisa bagi). Angka genap → sisa bagi 2 adalah 0.
2. Cek **kelipatan 15 dulu**, baru 3 dan 5. Kenapa urutannya penting?
3. Mirip tugas "harga termahal" di Langkah 6.
4. String bisa dibaca per huruf dengan `for...of`. Tempelkan setiap huruf di **depan** hasil.
5. Siapkan `const vokal = "aiueo";` lalu cek setiap huruf dengan `vokal.includes(huruf)`.

</details>

<details>
<summary>[PETUNJUK-5] Petunjuk soal 6–10</summary>

6. Gunakan fungsi dari soal 4!
7. Mulai dari `let hasil = 1`, lalu kalikan dengan perulangan.
8. Coba bagi n dengan setiap angka dari 2 sampai n−1. Kalau ada yang sisa baginya 0, berarti bukan prima. (Ingat: 1 bukan prima.)
9. Siapkan object kosong `{}`. Untuk setiap huruf: kalau `hasil[huruf]` belum ada, isi `1`. Kalau sudah ada, tambah 1.
10. Mirip soal 9, tapi yang disimpan adalah **array menu**, dan kuncinya adalah `menu.kategori`.

</details>

> 💪 Soal 9 dan 10 adalah pola yang **sangat sering** dipakai di backend, misalnya untuk membuat laporan dan mengelompokkan data.

---

## 📒 Contekan JavaScript

### [JS-DASAR] Variabel & Tipe Data

```js
const tetap = "tidak bisa diganti";
let bisaBerubah = 0;
typeof 123;          // "number"
```

### [JS-OPERATOR] Operator

| Jenis | Operator |
|-------|----------|
| Matematika | `+` `-` `*` `/` `%` |
| Singkatan | `x += 5` (= `x = x + 5`), `x++` (tambah 1) |
| Perbandingan | `===` `!==` `>` `<` `>=` `<=` |
| Logika | `&&` (dan) · `\|\|` (atau) · `!` (bukan) |

### [JS-STRING] String

```js
const teks = "Kopi Rimba";
teks.length;              // 10
teks.toUpperCase();       // "KOPI RIMBA"
teks.includes("Rimba");   // true
`Halo ${teks}`;           // template string
```

### [JS-IF] Percabangan

```js
if (kondisi) {
    // ...
} else if (kondisiLain) {
    // ...
} else {
    // ...
}

const status = umur >= 17 ? "dewasa" : "anak";   // ternary: if/else versi singkat
```

### [JS-FUNGSI] Function

```js
function nama(param1, param2) {
    return hasil;
}

const namaSingkat = (param) => hasil;   // arrow function
```

### [JS-ARRAY] Array

```js
const arr = [10, 20, 30];
arr[0];            // 10
arr.length;        // 3
arr.push(40);      // tambah di akhir
arr.includes(20);  // true

for (const x of arr) { /* ... */ }
for (let i = 0; i < arr.length; i++) { /* ... */ }
```

### [JS-METHOD] Method Array

```js
arr.find((x) => x > 15);              // 20          (1 item pertama yang cocok)
arr.filter((x) => x > 15);            // [20, 30]    (semua yang cocok)
arr.map((x) => x * 2);                // [20, 40, 60]
arr.reduce((total, x) => total + x, 0); // 60
arr.sort((a, b) => a - b);            // urutkan angka kecil → besar
```

### [JS-OBJECT] Object

```js
const menu = { nama: "Espresso", harga: 18000 };
menu.nama;                 // "Espresso"
menu.harga = 20000;        // ubah nilai
menu.stok = 10;            // tambah properti baru
menu["nama"];              // cara lain mengakses (berguna kalau kuncinya dari variabel)
```

### [JS-ERROR] Membaca Error di Console

| Pesan error | Artinya | Biasanya karena |
|-------------|---------|-----------------|
| `ReferenceError: x is not defined` | Variabel/fungsi `x` tidak dikenal | Salah ketik nama, atau dipakai sebelum dibuat |
| `TypeError: Cannot read properties of undefined (reading 'nama')` | Mencoba membaca `.nama` dari sesuatu yang `undefined` | `find` tidak menemukan apa pun (cek dulu dengan `if`) |
| `TypeError: Assignment to constant variable` | Mengganti isi `const` | Pakai `let` kalau nilainya perlu berubah |
| `SyntaxError: Unexpected token` | Penulisan kode salah | Kurung `( ) { } [ ]` tidak lengkap, atau koma/kutip hilang |

---

## 📒 Contekan Bootstrap (Bagian B)

### [BS-GRID] Grid

| Breakpoint | Awalan class | Lebar layar |
|------------|--------------|-------------|
| Extra small | `col-` | < 576px (HP) |
| Small | `col-sm-` | ≥ 576px |
| Medium | `col-md-` | ≥ 768px (tablet) |
| Large | `col-lg-` | ≥ 992px (laptop) |
| Extra large | `col-xl-` | ≥ 1200px |
| XXL | `col-xxl-` | ≥ 1400px |

| Pola umum | Hasil |
|-----------|-------|
| `col-12 col-md-6` | HP 1 kolom, tablet ke atas 2 kolom |
| `col-12 col-sm-6 col-lg-3` | HP 1, tablet 2, laptop 4 |
| `col-md-4` | Tablet ke atas 3 kolom (HP otomatis penuh) |
| `col` (tanpa angka) | Semua kolom dibagi rata otomatis |

Ingat aturannya: **`container` → `row` → `col` → isi**. Jarak antar-kolom memakai `g-0` sampai `g-5`.

### [BS-CARD] Card

```html
<div class="card h-100">
    <img src="..." class="card-img-top" alt="...">       <!-- opsional -->
    <div class="card-body">
        <h5 class="card-title">Judul</h5>
        <p class="card-text">Teks</p>
        <a href="#" class="btn btn-rimba">Tombol</a>
    </div>
    <div class="card-footer text-muted">Catatan kaki</div> <!-- opsional -->
</div>
```

Label kecil: `<span class="badge bg-rimba">kopi</span>`. Dokumentasi lengkap: getbootstrap.com/docs/5.3/components/card


---

## 🧪 Uji Pemahaman

1. Apa beda `const` dan `let`? Kapan memakai masing-masing?
2. Apa hasil `10 % 4`? Untuk apa operator `%` berguna?
3. Apa beda `=` dan `===`?
4. Apa beda `console.log` dan `return` di dalam function?
5. Indeks item pertama sebuah array adalah berapa?
6. Kapan memakai `find`, dan kapan memakai `filter`?
7. Apa yang dikembalikan `find` kalau tidak ada yang cocok? Kenapa ini bisa menyebabkan error?
8. Pajak dihitung **setelah** diskon. Kalau dihitung sebelum diskon, apakah total skenario B berubah? Berapa?
9. Apa itu *guard clause*, dan kenapa berguna?
10. Kenapa validasi input (skenario D & E) penting?
11. Satu baris grid Bootstrap dibagi menjadi berapa kolom? Apa arti `col-12 col-sm-6 col-lg-3`?
12. Kenapa card perlu class `h-100`?

<details>
<summary>🔑 Klik untuk melihat kunci jawaban</summary>

1. `const` tidak bisa diisi ulang, `let` bisa. Default pakai `const`, dan `let` hanya kalau nilainya memang berubah (misalnya penghitung di perulangan).
2. `2`. Berguna untuk mengecek genap/ganjil, kelipatan, atau mengambil sisa.
3. `=` mengisi nilai ke variabel, `===` membandingkan apakah dua nilai sama.
4. `console.log` hanya menampilkan ke Console. `return` mengembalikan nilai sehingga bisa disimpan ke variabel atau dipakai fungsi lain.
5. `0`.
6. `find` untuk mencari **satu** item (misalnya berdasarkan id). `filter` untuk mengambil **semua** item yang cocok.
7. `undefined`. Kalau langsung dipakai, misalnya `undefined.nama`, terjadi `TypeError`. Maka hasilnya harus dicek dulu dengan `if`.
8. Berubah. Pajak = 10% × 113.000 = 11.300, sehingga total = 113.000 − 11.300 + 11.300 = **Rp113.000** (lebih mahal Rp1.130 daripada Rp111.870). Aturan bisnis yang berbeda menghasilkan angka yang berbeda, jadi aturannya harus jelas sejak awal.
9. `if` di awal fungsi yang langsung `return` kalau datanya salah. Kodenya jadi lebih rapi (tidak bersarang dalam) dan data yang salah tidak sempat diproses.
10. Karena pengguna bisa salah ketik (atau sengaja curang). Tanpa validasi, program bisa error atau menghasilkan angka yang salah (misalnya total negatif).
11. **12 kolom.** `col-12` = penuh (1 card per baris) di HP. `col-sm-6` = setengah (2 per baris) mulai layar kecil (≥576px). `col-lg-3` = seperempat (4 per baris) mulai layar besar (≥992px).
12. Supaya semua card dalam satu baris **sama tinggi**, walaupun panjang teksnya berbeda. Tanpa `h-100`, tinggi card mengikuti isinya masing-masing.

</details>

---

## 🤔 Refleksi

1. Bagian mana yang paling sulit: `if`, function, array, atau method array? Kenapa?
2. Apakah menulis pseudocode dulu membantu? Bagaimana rasanya dibandingkan langsung menulis kode?
3. Di Langkah 13 kamu menulis card **secara manual**, padahal datanya sudah ada di `daftarMenu`. Bagaimana kalau menunya ada 50? (Petunjuk: di **Case 06**, JavaScript akan membuat card secara otomatis dari data.)
4. Program kasir ini menyimpan menu di dalam kode. Apa masalahnya kalau pemilik kedai ingin **mengubah harga setiap minggu**? (Petunjuk: inilah alasan kita nanti butuh **database** dan **backend**.)

---

## 🔜 Setelah Case Ini

**Case 06:** logika kasir ini dipindah ke halaman **menu Kedai Kopi Rimba**: tombol "Tambah ke Keranjang", keranjang pesanan yang menghitung total otomatis, semuanya tampil di layar (DOM & event).

---

## ✍️ Hasil Koreksi

**Status: selesai, 11 dari 11 requirement terpenuhi.** Tidak diberi nilai angka, karena bagian akhir `kasir.js` dikerjakan dengan bantuan.

**Buatanmu sendiri:** `daftarMenu`, `findMenu`, `tax`, `hitungSubtotal`, `diskon`, `formatRupiah`, `hitungKembalian`, sebagian besar `buatStruk`, dan pemasangan card di `menu.html`.

**Yang dibantu:**

| Bagian | Perubahan | Kenapa |
|--------|-----------|--------|
| `diskon(...)` di `buatStruk` | Urutan menjadi `(subtotal, isMember)` | Data dikirim sesuai **urutan** parameter, bukan sesuai nama |
| Rumus total | `subtotal - discount + pajak` | Diskon mengurangi, pajak menambah |
| `tax` dan `diskon` | Ditambah `Math.round` | Supaya hasilnya selalu bilangan bulat |
| `cekPesanan` | Fungsi baru | Menolak menu yang tidak ada dan jumlah 0 (skenario D dan E) |
| `hitungJumlahItem` | Fungsi baru dengan `reduce` | Method array kedua, selain `find` |

**Coba jelaskan sendiri sebelum lanjut:** kenapa `cekPesanan` harus dipanggil **sebelum** `hitungSubtotal`? (Petunjuk: apa isi `menu` kalau id-nya 99, dan apa yang terjadi saat `menu.harga` dibaca?)

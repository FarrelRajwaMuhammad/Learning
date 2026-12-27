# Case 06 — Menu Interaktif & Keranjang (DOM & Event)

⬅️ [Case 05](case-05-js-kasir-kedai-kopi.md) | 🏠 [Daftar Materi](README.md)

> Di Case 05 kamu membuat **mesin kasir** yang hasilnya hanya terlihat di Console. Sekarang mesin itu **dipasang ke halaman**: tombol "+ Tambah" berfungsi, keranjang terisi, total dihitung, dan struk muncul di layar.
>
> 🔍 Cari cepat dengan `Ctrl + F`: ketik kodenya dengan kurung siku, misalnya LANGKAH-3 atau DOM-ERROR diapit `[` `]`.

---

## 📨 Brief dari Klien

> "Kasir saya tidak mungkin mengetik kode. Tolong buat supaya kasir bisa **klik menu**, melihat **keranjang dan totalnya**, memasukkan uang, lalu **struknya keluar di layar**."

---

## ✅ Requirement (yang dinilai)

Nama fungsi, teks, dan tampilan **bebas**. Yang dinilai: fiturnya berfungsi dan angkanya benar.

1. Card menu dibuat **otomatis** dari `daftarMenu`
2. Tombol **"+ Tambah"** memasukkan menu ke keranjang. Menu yang sama menambah **jumlah**, bukan membuat baris baru
3. Menu di keranjang bisa **dikurangi**, dan hilang kalau jumlahnya 0
4. **Subtotal, diskon, pajak, dan total** tampil dan langsung berubah saat keranjang atau centang member berubah
5. Tombol **Bayar** menampilkan **struk di halaman**, atau pesan kalau keranjang kosong / uang kurang
6. Menu bisa **difilter** per kategori
7. **Lulus 6 uji** di Langkah 8, tanpa error merah dari `kasir.js`

---

## 🧠 Dua Konsep Baru

**1. DOM: JavaScript mengubah isi halaman**

```js
document.querySelector("#total").textContent = "Rp78.100"
```

Bacanya: "di halaman ini, **cari** elemen dengan `id="total"`, lalu **ganti** teksnya".

**2. Event: menjalankan fungsi saat sesuatu terjadi**

```html
<button onclick="bayar()">Bayar</button>
```

Bacanya: "saat tombol ini **diklik**, jalankan fungsi `bayar`".

Pola seluruh case ini hanya satu:

```
klik tombol  →  data berubah (keranjang)  →  gambar ulang tampilan
```

---

## 🪜 Langkah Kerja

| Langkah | Hasil yang terlihat | Status |
|---------|---------------------|--------|
| 1 | Halaman terbagi dua: menu dan keranjang | ⬜ |
| 2 | Card muncul otomatis | ⬜ |
| 3 | Tombol "+ Tambah" berfungsi | ⬜ |
| 4 | Isi keranjang tampil dan bisa dikurangi | ⬜ |
| 5 | Total dihitung otomatis | ⬜ |
| 6 | Bayar dan struk | ⬜ |
| 7 | Filter kategori | ⬜ |
| 8 | Uji akhir | ⬜ |

**Aturan main:** HTML boleh disalin. Untuk JavaScript, isi bagian `___` sendiri dulu. Jawabannya ada di bawah setiap langkah kalau macet.

---

### [LANGKAH-1] Siapkan Halaman

**1.** Di `index.html`, **hapus** baris `<script src="js/kasir.js"></script>`. Kasir hanya dipakai di `menu.html`. Kalau tidak dihapus, nanti muncul error di halaman Home karena di sana tidak ada keranjang.

**2.** Di `kasir.js`, **hapus** bagian `UJI 5 SKENARIO` di paling bawah (dari komentarnya sampai akhir file). Sekarang kita mengetes lewat tombol.

**3.** Di `menu.html`, ganti **seluruh isi `<main>`** dengan ini. Ke-8 card lama ikut diganti, karena sebentar lagi dibuat otomatis:

```html
<main class="container my-5">
    <h1 class="text-rimba mb-4">Menu Kedai Kopi Rimba</h1>

    <div class="row g-4">
        <!-- KIRI: daftar menu -->
        <div class="col-lg-8">
            <div class="row g-3" id="daftar-menu"></div>
        </div>

        <!-- KANAN: keranjang -->
        <div class="col-lg-4">
            <div class="card shadow-sm">
                <div class="card-body">
                    <h2 class="h5 text-rimba">Keranjang</h2>
                    <ul class="list-unstyled" id="isi-keranjang"></ul>

                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="member" onchange="tampilkanKeranjang()">
                        <label class="form-check-label" for="member">Member (diskon 10%)</label>
                    </div>

                    <p class="mb-1">Subtotal: <span id="subtotal">Rp0</span></p>
                    <p class="mb-1">Diskon: <span id="diskon">Rp0</span></p>
                    <p class="mb-1">Pajak: <span id="pajak">Rp0</span></p>
                    <p class="fw-bold fs-5">Total: <span id="total">Rp0</span></p>

                    <label for="uang-bayar" class="form-label">Uang bayar</label>
                    <input type="number" class="form-control" id="uang-bayar" min="0">
                    <button type="button" class="btn btn-rimba w-100 mt-3" onclick="bayar()">Bayar</button>

                    <pre id="struk" class="mt-3 mb-0"></pre>
                </div>
            </div>
        </div>
    </div>
</main>
```

Perhatikan setiap `id`. Itulah "alamat" yang akan dicari JavaScript.

**✅ Cek:** kotak Keranjang muncul di kanan (di HP: di bawah). Daftar menu masih kosong, itu normal.

---

### [LANGKAH-2] Card Muncul Otomatis

Tambahkan di **paling bawah** `kasir.js`:

```js
// ===== TAMPILAN =====
function tampilkanMenu(daftar) {
    const wadah = document.querySelector("#daftar-menu")
    wadah.innerHTML = ""

    for (const menu of daftar) {
        wadah.innerHTML += `
            <div class="col-12 col-sm-6 col-xl-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body d-flex flex-column">
                        <span class="badge bg-rimba align-self-start mb-2">${menu.kategori}</span>
                        <h2 class="card-title h5">${__}</h2>
                        <p class="fw-bold fs-5 mt-auto mb-3">${__}</p>
                        <button type="button" class="btn btn-rimba" onclick="tambahKeKeranjang(${menu.id})">+ Tambah</button>
                    </div>
                </div>
            </div>`
    }
}

// ===== JALANKAN SAAT HALAMAN DIBUKA =====
tampilkanMenu(daftarMenu)
```

- `innerHTML` mengganti **isi HTML** sebuah elemen. `+=` menambahkan ke isi yang sudah ada
- `onclick="tambahKeKeranjang(${menu.id})"` membuat setiap tombol membawa **id menunya sendiri**

<details>
<summary>Jawaban Langkah 2</summary>

`${menu.nama}` dan `${formatRupiah(menu.harga)}`

</details>

**✅ Cek:** 8 card muncul. Coba ubah harga Espresso di `daftarMenu`, lalu refresh: card-nya ikut berubah. Kembalikan lagi ke 18000.

> Fungsi di langkah berikutnya ditulis **di atas** bagian `JALANKAN SAAT HALAMAN DIBUKA`, supaya bagian itu selalu paling bawah.

---

### [LANGKAH-3] Tombol "+ Tambah"

Keranjang adalah array dengan bentuk yang **sama seperti `pesanan`** di Case 05: `[{ idMenu: 1, jumlah: 2 }]`. Karena bentuknya sama, semua fungsi hitungmu bisa langsung dipakai.

```js
// ===== KERANJANG =====
let keranjang = []

function tambahKeKeranjang(id) {
    const item = keranjang.find((item) => item.idMenu === id)

    if (item) {
        item.jumlah = ___                        // sudah ada: jumlahnya naik 1
    } else {
        keranjang.push({ idMenu: ___, jumlah: 1 })   // belum ada: masukkan baru
    }
    console.log(keranjang)
}
```

`push` menambahkan data baru ke ujung array.

<details>
<summary>Jawaban Langkah 3</summary>

`item.jumlah + 1` dan `id`

</details>

**✅ Cek di Console:** klik Espresso 2 kali dan Nasi Goreng Ayam 1 kali. Isinya harus **2 baris**: `idMenu: 1` dengan `jumlah: 2`, dan `idMenu: 5` dengan `jumlah: 1`.

---

### [LANGKAH-4] Tampilkan dan Kurangi Isi Keranjang

**1.** Tambahkan dua fungsi ini:

```js
function tampilkanKeranjang() {
    const wadah = document.querySelector("#isi-keranjang")
    wadah.innerHTML = ""

    for (const item of keranjang) {
        const menu = findMenu(___)
        wadah.innerHTML += `
            <li class="d-flex justify-content-between align-items-center mb-2">
                <span>${menu.nama} x${item.jumlah}</span>
                <button type="button" class="btn btn-sm btn-outline-secondary" aria-label="Kurangi ${menu.nama}" onclick="kurangiDariKeranjang(${menu.id})">-</button>
            </li>`
    }
}

function kurangiDariKeranjang(id) {
    const item = keranjang.find((item) => item.idMenu === id)
    item.jumlah = item.jumlah - 1

    // simpan hanya item yang jumlahnya masih lebih dari 0
    keranjang = keranjang.filter((item) => ___)
    tampilkanKeranjang()
}
```

**2.** Di `tambahKeKeranjang`, ganti `console.log(keranjang)` menjadi `tampilkanKeranjang()`.

<details>
<summary>Jawaban Langkah 4</summary>

`item.idMenu` dan `item.jumlah > 0`

</details>

**✅ Cek:** klik "+ Tambah", nama menu muncul di keranjang. Klik `-` sampai habis, dan barisnya hilang.

---

### [LANGKAH-5] Total Otomatis

Di `buatStruk` kamu sudah menghitung subtotal sampai total. Hitungan itu sekarang dibutuhkan di **dua tempat** (keranjang dan struk), jadi pindahkan ke satu fungsi supaya tidak ditulis dua kali.

**1.** Tambahkan:

```js
function hitungTagihan(pesanan, isMember) {
    const subtotal = hitungSubtotal(pesanan)
    const discount = ___
    const pajak = ___
    const total = ___
    return { subtotal: subtotal, discount: discount, pajak: pajak, total: total }
}
```

Fungsi hanya bisa mengembalikan **satu** nilai. Supaya bisa mengembalikan empat angka, keempatnya dibungkus dalam satu **object**.

**2.** Di `tampilkanKeranjang`, tambahkan di **bagian akhir**, setelah `for` selesai tapi masih di dalam fungsi:

```js
    const isMember = document.querySelector("#member").checked
    const tagihan = hitungTagihan(keranjang, isMember)

    document.querySelector("#subtotal").textContent = formatRupiah(tagihan.subtotal)
    document.querySelector("#diskon").textContent = formatRupiah(tagihan.discount)
    document.querySelector("#pajak").textContent = formatRupiah(tagihan.pajak)
    document.querySelector("#total").textContent = formatRupiah(tagihan.total)
```

`.checked` bernilai `true` kalau kotaknya dicentang.

<details>
<summary>Jawaban Langkah 5</summary>

Sama seperti di `buatStruk`: `diskon(subtotal, isMember)`, `tax(subtotal - discount)`, dan `subtotal - discount + pajak`

</details>

**✅ Cek:** 2 Espresso + 1 Nasi Goreng Ayam menghasilkan total **Rp78.100**. Centang member, dan totalnya langsung menjadi **Rp70.290**.

---

### [LANGKAH-6] Bayar dan Struk

**1.** Di `cekPesanan`, tambahkan pengecekan keranjang kosong di **baris pertama** fungsi:

```js
    if (pesanan.length === 0) {
        return "Keranjang masih kosong"
    }
```

**2.** **Hapus** fungsi `buatStruk` yang lama, lalu ganti dengan ini. Bedanya, yang lama mencetak ke Console, sedangkan yang baru **mengembalikan teks** untuk ditampilkan di halaman:

```js
function buatStruk(pesanan, isMember, payment) {
    const kesalahan = cekPesanan(pesanan)
    if (kesalahan !== "") {
        return kesalahan
    }

    const tagihan = hitungTagihan(pesanan, isMember)
    if (payment < tagihan.total) {
        return `Uang kurang ${formatRupiah(___)}`
    }

    let teks = "==== Kedai Kopi Rimba ====\n"
    for (const item of pesanan) {
        const menu = findMenu(item.idMenu)
        teks += `${menu.nama} x${item.jumlah} = ${formatRupiah(menu.harga * item.jumlah)}\n`
    }
    teks += "--------------------------\n"
    teks += `Jumlah    : ${hitungJumlahItem(pesanan)} item\n`
    teks += `Subtotal  : ${formatRupiah(tagihan.subtotal)}\n`
    teks += `Diskon    : ${formatRupiah(tagihan.discount)}\n`
    teks += `Pajak     : ${formatRupiah(tagihan.pajak)}\n`
    teks += `Total     : ${formatRupiah(tagihan.total)}\n`
    teks += `Bayar     : ${formatRupiah(payment)}\n`
    teks += `Kembalian : ${formatRupiah(hitungKembalian(___, ___))}`
    return teks
}

function bayar() {
    const isMember = document.querySelector("#member").checked
    const payment = Number(document.querySelector("#uang-bayar").value)
    document.querySelector("#struk").textContent = buatStruk(keranjang, isMember, payment)
}
```

- `\n` artinya pindah baris
- `.value` dari input **selalu berupa teks**, jadi diubah dulu menjadi angka dengan `Number(...)`

<details>
<summary>Jawaban Langkah 6</summary>

`tagihan.total - payment`, lalu `tagihan.total, payment`

</details>

**✅ Cek:** 2 Espresso + 1 Nasi Goreng Ayam, bayar 100000. Struk muncul dengan kembalian **Rp21.900**.

---

### [LANGKAH-7] Filter Kategori

**1.** Di `menu.html`, taruh tombol ini tepat **di atas** `<div class="row g-3" id="daftar-menu">`:

```html
<div class="mb-3">
    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="filterMenu('semua')">Semua</button>
    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="filterMenu('kopi')">Kopi</button>
    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="filterMenu('makanan')">Makanan</button>
    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="filterMenu('platter')">Platter</button>
</div>
```

**2.** Di `kasir.js`:

```js
function filterMenu(kategori) {
    if (kategori === "semua") {
        tampilkanMenu(daftarMenu)
    } else {
        tampilkanMenu(daftarMenu.filter((menu) => ___))
    }
}
```

<details>
<summary>Jawaban Langkah 7</summary>

`menu.kategori === kategori`

</details>

**✅ Cek:** Kopi menampilkan 4 card, Makanan 2, Platter 2, Semua 8. Isi keranjang **tidak hilang** saat filter diganti.

---

### [LANGKAH-8] Uji Akhir

Refresh halaman sebelum setiap uji, supaya keranjangnya kosong lagi.

| # | Yang dilakukan | Hasil yang benar |
|---|----------------|------------------|
| 1 | 2 Espresso, 1 Nasi Goreng Ayam, bayar 100000 | Total Rp78.100, kembalian Rp21.900 |
| 2 | 2 Kopi Susu Gula Aren, 1 French Fries, 1 Rimba Coffee, **member**, bayar 120000 | Total Rp111.870, kembalian Rp8.130 |
| 3 | 1 Mix Platter, 2 Americano, bayar 50000 | Uang kurang Rp46.800 |
| 4 | Langsung klik Bayar | Keranjang masih kosong |
| 5 | 1 Espresso, lalu klik `-` | Keranjang kosong, total Rp0 |
| 6 | 1 Espresso, klik filter Makanan, tambah 1 Indomie Rebus | Keranjang berisi keduanya, total Rp41.800 |

Kalau semuanya cocok, bilang **"sudah"**.

---

### [LANGKAH-BONUS] Kalau Masih Semangat (tidak dinilai)

- **Pesanan baru:** tombol yang mengosongkan keranjang (`keranjang = []`), uang bayar, centang member, dan struk
- **Pencarian:** kotak input yang menyaring menu berdasarkan nama. Petunjuk: `oninput`, `.toLowerCase()`, dan `.includes()`

---

## [DOM-CONTEKAN] 📒 Contekan DOM & Event

| Kode | Fungsinya |
|------|-----------|
| `document.querySelector("#total")` | Mencari elemen dengan `id="total"` (pakai `#`) |
| `document.querySelector(".card")` | Mencari elemen **pertama** dengan class `card` (pakai `.`) |
| `elemen.textContent = "..."` | Mengganti teks |
| `elemen.innerHTML = "..."` | Mengganti isi, dan tag HTML di dalamnya ikut berfungsi |
| `input.value` | Isi input (selalu teks) |
| `checkbox.checked` | `true` atau `false` |
| `onclick="..."` | Dijalankan saat diklik |
| `onchange="..."` | Dijalankan saat pilihan atau centang berubah |

> ⚠️ Jangan memasukkan **ketikan pengunjung** ke `innerHTML`, karena bisa disisipi kode berbahaya. Untuk itu pakai `textContent`. Di case ini `innerHTML` aman karena isinya dari `daftarMenu` buatanmu sendiri.

## [DOM-ERROR] 🚑 Kalau Error

| Pesan di Console | Biasanya karena |
|------------------|-----------------|
| `Cannot set properties of null` | `id` di `querySelector` tidak ada di HTML. Cek ejaan dan tanda `#` |
| `tambahKeKeranjang is not defined` | Fungsinya belum dibuat, atau namanya berbeda dengan yang di `onclick` |
| `Identifier ... has already been declared` | Ada `const` / `let` dengan nama sama dua kali |
| `Cannot access 'keranjang' before initialization` | `let keranjang = []` ditulis di bawah bagian `JALANKAN`. Pindahkan ke atasnya |
| `runtime.lastError` | Biasanya dari ekstensi browser, bukan kodemu. Abaikan |

---

## 🧪 Uji Pemahaman

1. Apa bedanya `textContent` dan `innerHTML`?
2. Kenapa nilai dari `#uang-bayar` harus dibungkus `Number(...)`?
3. Setelah `keranjang` berubah, kenapa `tampilkanKeranjang()` harus dipanggil lagi?
4. Kenapa isi keranjang tidak hilang saat kategori difilter?
5. Kenapa keranjang kosong lagi setelah halaman di-refresh?

<details>
<summary>Kunci jawaban</summary>

1. `textContent` menampilkan semuanya sebagai teks biasa. `innerHTML` membaca tag HTML di dalamnya.
2. Karena `.value` selalu teks. Dengan `Number`, nilainya pasti angka dan aman untuk dihitung.
3. Karena halaman tidak otomatis mengikuti data. Mengubah array tidak mengubah layar sampai kita menggambarnya ulang.
4. Karena filter hanya mengubah **tampilan** menu. Data `keranjang` disimpan terpisah.
5. Karena `keranjang` hanya hidup di memori halaman. Menyimpannya adalah materi **Case 07** (`localStorage`).

</details>

---

## 🔜 Setelah Case Ini

**Case 07:** keranjang tetap ada setelah refresh, dan form reservasi divalidasi lalu disimpan di browser.

---

## ✍️ Hasil Koreksi

*(Akan diisi setelah kamu bilang "sudah".)*

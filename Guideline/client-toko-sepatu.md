# 💼 Proyek Klien: Toko Sepatu Online "Tapak Nusantara"

🏠 [Daftar Materi](README.md)

> Dokumen ini berisi **kebutuhan klien**, bukan panduan mengerjakan. Cara membuatnya, struktur kode, dan urutannya **kamu yang tentukan**.

---

## 📨 Pesan dari Klien

> "Halo, saya Dimas dari Tapak Nusantara. Kami menjual sepatu buatan pengrajin lokal, dan selama ini jualan lewat chat. Masalahnya:
>
> - Pembeli selalu bertanya 'ukuran 42 masih ada?', dan kami mengecek gudang satu per satu.
> - Pernah satu pasang terakhir terjual ke dua orang.
> - Admin sering salah menghitung ongkir dan potongan voucher.
> - Banyak yang pesan tapi tidak bayar, padahal barangnya sudah kami simpan.fix(qbank): use "_" instead of "/" in question references
>
> Saya mau **toko online sendiri**: pembeli memilih, membayar, dan memantau pesanan tanpa harus chat."

---

## 👥 Pengguna

| Peran | Bisa apa |
|-------|----------|
| **Pengunjung** | Lihat dan cari produk, isi keranjang |
| **Pembeli** (login) | Checkout, unggah bukti bayar, lihat riwayat pesanan, beri ulasan |
| **Admin** (login) | Kelola produk, stok, voucher, dan pesanan, serta lihat laporan |

---

## ✅ Kebutuhan

Dikirim dalam **4 rilis**. Setiap rilis harus bisa dipakai, bukan setengah jadi.


### [RILIS-1] Etalase dan Keranjang

- **R1.1** Halaman daftar produk dengan pencarian nama, filter kategori, dan urutan harga
- **R1.2** Halaman detail produk dengan pilihan **ukuran**. Ukuran yang habis tidak bisa dipilih
- **R1.3** Keranjang: ubah jumlah, hapus, dan jumlah tidak bisa melebihi stok
- **R1.4** Ringkasan belanja: subtotal, voucher, ongkir, dan total
- **R1.5** Keranjang **tidak hilang** saat halaman di-refresh
- **R1.6** Nyaman dipakai di layar HP

### [RILIS-2] Akun dan Pesanan

- **R2.1** Produk, stok, dan pesanan disimpan di **database**
- **R2.2** Pembeli bisa mendaftar, masuk, dan keluar
- **R2.3** Checkout membuat pesanan dengan nomor unik dan mengurangi stok
- **R2.4** Pembeli melihat riwayat dan detail pesanannya **sendiri**

### [RILIS-3] Pembayaran dan Admin

- **R3.1** Pembeli mengunggah foto bukti transfer, dan admin menerima atau menolaknya
- **R3.2** Pesanan yang tidak dibayar dalam **24 jam** batal otomatis, dan stoknya kembali
- **R3.3** Admin mengelola produk, foto, harga, stok per ukuran, dan voucher
- **R3.4** Admin mengubah status pesanan dan mengisi nomor resi

### [RILIS-4] Ulasan, Laporan, dan Online

- **R4.1** Pembeli memberi bintang 1–5 dan komentar, hanya untuk produk yang pesanannya sudah selesai
- **R4.2** Laporan per rentang tanggal: omzet, jumlah pesanan, rata-rata, dan produk terlaris
- **R4.3** Toko bisa dibuka lewat internet

---

## 👟 [DATA-PRODUK] Data Awal

| Produk | Kategori | Harga | Berat | Ukuran (stok) |
|--------|----------|-------|-------|---------------|
| Tapak Lari | lari | Rp450.000 | 800 g | 40 (3), 41 (5), 42 (1), 43 (0) |
| Tapak Harian | kasual | Rp325.000 | 700 g | 39 (4), 40 (6), 41 (2) |
| Tapak Gunung | outdoor | Rp620.000 | 1.200 g | 41 (2), 42 (3), 43 (2) |
| Sandal Santai | sandal | Rp120.000 | 400 g | 39 (10), 40 (8), 41 (0) |
| Tapak Anak | anak | Rp210.000 | 500 g | 30 (4), 31 (4), 32 (2) |
| Kaus Kaki Katun | aksesori | Rp35.000 | 100 g | All size (30) |

---

## 📐 [ATURAN-BISNIS] Aturan Bisnis

1. Stok dihitung **per ukuran**, bukan per produk
2. Ongkir dihitung dari **total berat dibulatkan ke atas** per kg: Pulau Jawa Rp12.000/kg, luar Jawa Rp30.000/kg
3. **Gratis ongkir** khusus Pulau Jawa kalau belanja **setelah voucher** minimal Rp750.000
4. Satu pesanan hanya bisa memakai **satu voucher**. Voucher hanya memotong harga produk, bukan ongkir

   | Kode | Potongan | Minimal belanja |
   |------|----------|-----------------|
   | `HEMAT10` | 10%, maksimal Rp50.000 | Rp300.000 |
   | `TAPAK25` | Rp25.000 | Rp200.000 |

5. Status pesanan: `menunggu pembayaran` → `diproses` → `dikirim` → `selesai`. Tidak boleh melompat atau mundur
6. Pembatalan hanya bisa selama `menunggu pembayaran`, dan stoknya kembali
7. Kalau harga produk berubah, **pesanan lama tetap memakai harga saat dipesan**
8. Omzet = harga produk setelah voucher, **tanpa ongkir**, dan hanya dari pesanan `selesai`

---

## 🔒 [KEAMANAN] Syarat Keamanan (mulai Rilis 2)

- Harga, voucher, dan ongkir **dihitung ulang di server**. Angka dari browser tidak boleh dipercaya
- Password tidak disimpan dalam bentuk asli
- Pembeli tidak bisa membuka pesanan orang lain dengan mengganti nomor di alamat halaman
- Fitur admin tertutup untuk pembeli, **termasuk kalau API-nya dipanggil langsung**
- File unggahan hanya boleh gambar dan dibatasi ukurannya
- Input pengguna tidak bisa merusak database atau menyisipkan script ke halaman

---

## 🧪 [UJI-TERIMA] Uji Penerimaan Klien

| # | Rilis | Yang dilakukan | Hasil yang diterima |
|---|-------|----------------|---------------------|
| 1 | 1 | 1 Tapak Lari + 2 Kaus Kaki, Jawa, lalu refresh | Keranjang tetap ada, total **Rp532.000** |
| 2 | 1 | Isi sama dengan uji 1, ditambah `HEMAT10` | Potongan Rp50.000, total **Rp482.000** |
| 3 | 1 | 1 Tapak Harian + 1 Sandal Santai, luar Jawa, `HEMAT10` | Potongan Rp44.500, ongkir Rp60.000, total **Rp460.500** |
| 4 | 1 | 1 Tapak Gunung + 4 Kaus Kaki, Jawa | Gratis ongkir, total **Rp760.000** |
| 5 | 1 | Isi sama dengan uji 4, ditambah `HEMAT10` | Gratis ongkir **batal**, total **Rp734.000** |
| 6 | 1 | 2 Sandal Santai, Jawa, `HEMAT10` | Voucher ditolak, total **Rp252.000** |
| 7 | 1 | Pilih Tapak Lari ukuran 43, lalu ukuran 42 sebanyak 2 | Ukuran 43 tidak bisa dipilih, dan ukuran 42 maksimal 1 |
| 8 | 2 | Kirim pesanan dengan harga diubah menjadi Rp1 | Total tetap dihitung benar, atau pesanan ditolak |
| 9 | 2 | Dua pembeli checkout Tapak Lari 42 di saat bersamaan | Hanya **satu** yang berhasil, dan stok tidak minus |
| 10 | 2 | Pembeli A membuka alamat pesanan milik pembeli B | Ditolak |
| 11 | 3 | Pesanan tidak dibayar lebih dari 24 jam | Batal otomatis, dan stok kembali |
| 12 | 4 | Laporan berisi pesanan uji 1 dan 3 (`selesai`), ditambah 1 pesanan batal | Omzet **Rp920.500**, 2 pesanan, rata-rata **Rp460.250** |

---

## 🚫 Di Luar Proyek Ini

Pembayaran otomatis, lacak kurir otomatis, retur barang, dan aplikasi HP.

---

## 🤝 Cara Kerja Kita

- **"Tanya klien: ..."** untuk kebutuhan yang belum jelas. Klien menjawab soal bisnis, bukan soal kode
- **"Tanya senior: ..."** untuk diskusi desain, macet, atau error. Kode diberikan kalau kamu minta
- **"Rilis 1 siap"** kalau sudah selesai, lalu diuji dan di-review

Teknologi bebas. Folder proyeknya: `TapakNusantara/`.

---

## ✍️ Catatan Review

| Rilis | Status | Catatan |
|-------|--------|---------|
| 1 | 🟡 Berjalan | |
| 2 | ⬜ | |
| 3 | ⬜ | |
| 4 | ⬜ | |

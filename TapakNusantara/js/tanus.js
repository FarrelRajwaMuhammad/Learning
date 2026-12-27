const daftarProduk = [
    {
        id: 1,
        nama: "Tapak Lari",
        kategori: "Lari",
        harga: 450000,
        berat: 800,
        ukuran: [
            { size: 40, stok: 3 },
            { size: 41, stok: 5 },
            { size: 42, stok: 1 },
            { size: 43, stok: 0 }
        ],
        gambar: "Asset/tapak-lari.svg"
    },
    {
        id: 2,
        nama: "Tapak Harian",
        kategori: "Kasual",
        harga: 325000,
        berat: 700,
        ukuran: [
            { size: 39, stok: 4 },
            { size: 40, stok: 6 },
            { size: 41, stok: 2 },
        ],
        gambar: "Asset/tapak-harian.svg"
    },
    {
        id: 3,
        nama: "Tapak Gunung",
        kategori: "Outdoor",
        harga: 620000,
        berat: 1200,
        ukuran: [
            { size: 41, stok: 2 },
            { size: 42, stok: 3 },
            { size: 43, stok: 2 },
        ],
        gambar: "Asset/tapak-gunung.svg"
    },
    {
        id: 4,
        nama: "Sandal Santai",
        kategori: "Sandal",
        harga: 120000, berat: 400,
        ukuran: [
            { size: 39, stok: 10 },
            { size: 40, stok: 8 },
            { size: 41, stok: 0 },
        ],
        gambar: "Asset/sandal-santai.svg"
    },
    {
        id: 5,
        nama: "Tapak Anak",
        kategori: "Anak",
        harga: 210000,
        berat: 500,
        ukuran: [
            { size: 30, stok: 4 },
            { size: 31, stok: 4 },
            { size: 32, stok: 2 },
        ],
        gambar: "Asset/tapak-anak.svg"
    },
    {
        id: 6,
        nama: "Kaus Kaki Katun",
        kategori: "Aksesori",
        harga: 35000,
        berat: 100,
        ukuran: [
            { size: "All size", stok: 30 }
        ],
        gambar: "Asset/kaus-kaki.svg"
    },
];

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function tampilkanProduk(daftar) {
    const wadah = document.querySelector("#daftar-produk")
    wadah.innerHTML = ""

    for (const produk of daftar) {
        wadah.innerHTML += `
            <div class="col-12 col-sm-6 col-xl-4">
                <div class="card h-100 shadow-sm">
                        <img src="${produk.gambar}" class="card-img-top" alt="${produk.nama}">
                        <div class="card-body">
                            <span class="badge bg-tapak">${produk.kategori}</span>
                            <h3 class="card-title h5">${produk.nama}</h3>
                            <p class="card-text">${formatRupiah(produk.harga)}</p>
                            <a href="#" class="btn btn-pilihan">Lihat Detail</a>
                        </div>
                    </div>
            </div>`
    }
}

tampilkanProduk(daftarProduk)

function temukanProduk(id) {
    const cariProduk = daftarProduk.find ((produk) => produk.id === id)
    return (cariProduk)
}



console.log(temukanProduk(2))
// Fungsi untuk memfilter/memilih kategori lomba
// Perbaikan: Menambahkan parameter 'e' untuk menangkap data event klik secara aman
function filterLomba(kategori, e) {

    // Mengambil semua card lomba
    const cards = document.querySelectorAll(".profil-cards .card");
    
    // Mengulang semua card satu per satu
    cards.forEach(card => {

        // Jika kategori yang dipilih adalah "semua"
        if (kategori === 'semua') {

            // Dikembangkan kembali ke "flex" agar layout kartu Anda tetap rapi sesuai CSS
            card.style.display = "flex"; 

        } else {

            // Mengecek apakah card memiliki class sesuai kategori
            if (card.classList.contains(kategori)) {

                // Jika sesuai kategori maka card ditampilkan
                card.style.display = "flex"; 

            } else {

                // Jika tidak sesuai kategori maka card disembunyikan
                card.style.display = "none"; 

            }
        }
    });

    // Mengambil semua tombol filter
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Menghapus class aktif dari semua tombol
    filterButtons.forEach(btn => btn.classList.remove("btn-active"));
    
    // Mengecek apakah parameter event klik terkirim dengan aman
    if (e && e.target) {

        // Menambahkan class aktif ke tombol yang dipencet
        e.target.classList.add("btn-active");

    }
}
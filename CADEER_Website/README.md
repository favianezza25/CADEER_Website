# CADEER: Website Edukasi Kesejahteraan Kucing

Website statis (HTML, CSS, JavaScript) berbahasa Indonesia. Tidak memerlukan server, database, atau koneksi ke Stasiun CADEER.

## Struktur folder
```text
CADEER_Website/
├── index.html      Beranda
├── breeds.html     Jenis Kucing
├── health.html     Kesehatan Kucing
├── care.html       Perawatan Kucing
├── station.html    Stasiun CADEER
├── about.html      Tentang CADEER
└── assets/
    ├── css/styles.css
    ├── js/app.js   Menu, pencarian, daftar cek, header dan footer bersama
    ├── js/data.js  Isi jenis kucing, kesehatan, daftar cek, dan sumber
    └── images/     logo.svg, foto, dan CREDITS.md
```

## Menjalankan di VS Code
1. Ekstrak ZIP, lalu buka folder `CADEER_Website` lewat **File > Open Folder**.
2. Pasang ekstensi **Live Server** jika belum ada.
3. Klik kanan `index.html`, pilih **Open with Live Server**.

## Mengubah isi
- Teks jenis kucing, kesehatan, daftar cek, dan sumber: `assets/js/data.js`
- Warna, ukuran huruf, dan tata letak: `assets/css/styles.css` (warna ada di bagian `:root`)
- Menu navigasi dan footer: `assets/js/app.js`

## Foto
Baca `assets/images/CREDITS.md`. Foto jenis kucing dan sebagian foto halaman sudah terpasang. `hero.jpg` dan `beranda-2.jpg` masih memakai foto cadangan dan perlu diganti sebelum publikasi.

## Catatan
- Informasi kesehatan bersifat edukatif, bukan diagnosis. Visi dan misi di halaman Tentang adalah rancangan awal; sesuaikan dengan versi resmi.
- Font Manrope dimuat dari Google Fonts. Tanpa internet, huruf beralih ke font sistem.
- Publikasi: unggah seluruh isi folder ke layanan hosting statis seperti GitHub Pages.

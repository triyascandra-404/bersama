# Tabungan Bersama — Four Members

```
index.html          halaman utama (memuat semua file di bawah)
config.js           URL & kunci Supabase (isi sendiri)
app/                aplikasi utama
  style.css           tampilan utama (tema Deep Cosmic)
  script.js           logika bagian 1  ┐ satu program,
  script2.js          logika bagian 2  ┘ jangan dipisah
  ui.js               notifikasi, loading, validasi form
efek/               efek visual
  cosmos.js           latar bintang, nebula, partikel
  chaos.js + chaos.css  kejutan acak (UFO, planet, komet, koin, perayaan)
karakter/           easter egg tiga karakter
  chars.js + chars.css  Astronaut David, Sunop, Alien
img/                gambar (char-astro, char-sunop, char-alien)
database/           supabase.sql (dijalankan di Supabase, bukan di website)
```

Urutan pemuatan ada di `index.html`; jangan mengubah urutannya.
Gambar karakter harus yang sudah dipotong (transparan), bukan foto asli berlatar putih.

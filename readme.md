## MINITASK CSS

membuat sebuah navigation baru dengan ketentuan:
1. jika ukuran layar dibawah breakpoint medium, maka buatkan navigation bar menurun.
2. jika ukuran layar diatas breakpoint medium, maka buatkan navigation bar menjadi melebar.

## Tag HTML yang Dipakai

- `<!DOCTYPE html>` : Menandakan dokumen HTML5.
- `<html>` : Tag utama pembungkus halaman (`lang="en"`).
- `<head>` : Bagian informasi halaman.
- `<meta>` : Pengaturan karakter (`UTF-8`) dan layar responsif (`viewport`).
- `<link>` : Menghubungkan file CSS eksternal (`style/style.css`).
- `<title>` : Judul di tab browser (`Navigation Bar`).
- `<body>` : Isi utama halaman yang tampil.
- `<div class="container">` : Pembungkus utama navigation bar agar berada di tengah.
- `<div class="box">` : Wadah berbentuk kapsul (pill) putih untuk menu navigasi.
- `<nav>` : Pembungkus bagian navigasi utama.
- `<ul>` : Daftar tidak berurutan pembungkus item menu.
- `<li>` : Item menu navigasi (`Home`, `Products`, `Blog`, `About`) dengan class `.active` pada menu yang sedang aktif.
- `<span class="badge">` : Pembungkus angka notifikasi (`4`) di sebelah teks `Home`.

## Selektor & Properti CSS (`style/style.css`)

- `*` : Mengatur `box-sizing: border-box` serta mereset `margin` dan `padding`.
- `body` : Mengatur `font-family`, jarak tepi (`padding: 40px 16px`), dan warna latar belakang (`lightgreen`).
- `.container` : Membuat pembungkus responsif (`position: relative`, `width: 100%`, `max-width: 760px`) di tengah halaman (`margin: 0 auto`).
- `.box` : Membuat wadah navigasi berwarna putih (`white`), sudut membulat penuh (`border-radius: 999px`), dan efek bayangan (`box-shadow`).
- `ul` : Menghapus tanda titik daftar (`list-style: none`), mengatur `position: relative`, dan `width: 100%`.
- `li` : Mengatur warna teks (`black`), perataan tengah (`text-align: center`), bentuk kapsul (`border-radius: 999px`), dan kursor (`cursor: pointer`).
- `li.active`, `li:hover` : Memberi warna sorotan hijau muda (`lightgreen`) pada menu aktif dan saat kursor diarahkan ke menu.
- `.badge` : Membuat lingkaran angka notifikasi hitam (`background-color: black`, `color: white`, `border-radius: 50%`) di sebelah teks `Home`.
- `@media (width >= 768px)` : Mengatur keempat `<li>` sejajar ke samping pada layar tablet/desktop menggunakan `position: absolute`, `top: 10px`, `width: 23%`, `height: 48px`, `padding-top: 15px`, dan `left` (`li:nth-child(1)` – `li:nth-child(4)`).
- `@media (width < 768px)` : Mengatur menu menumpuk ke bawah pada layar HP dengan `position: relative`, `width: 100%`, `padding: 14px 20px`, `margin: 6px 0`, dan sudut wadah `border-radius: 24px`.

### Contoh Navigation Bar

<p align="center">
  <img src="./images/nav-web.jpg" alt="navbar" width="500">
</p>

### Hasil Tampilan Navigation Bar

<p align="center">
  <img src="./images/media-query.gif" alt="hasil navbar" width="500">
</p>

## MINITASK CSS
memodifikasi navigation bar dengan ketentuan:
1. menggunakan flexbox.
2. sesuaikan responsive.
3. buatkan konten untuk halamannya, semenarik mungkin dengan menggunakan memanfaatkan tata letak flexbox.

## MINITASK jsDOM

1. tambahkan navbar pada tugas sebelumnnya html6.
2. membuat hamburger menu pada navbar.
3. hamburger menu ditampilkan pada navbar dan dapat membuka/menutup navigasi.
4. berikan interaksi, ketika ditekan maka akan memunculkan link navigasi lainnya dalam navbar tersebut.
5. ketika sudah muncul dan ditekan kembali, akan menghilangkan link navigasi.

## Tag HTML yang Dipakai

- `<!DOCTYPE html>` : Menandakan dokumen HTML5.
- `<html>` : Tag utama pembungkus halaman (`lang="en"`).
- `<head>` : Bagian informasi halaman.
- `<meta>` : Pengaturan karakter (`UTF-8`) dan layar responsif (`viewport`).
- `<link>` : Menghubungkan file CSS eksternal (`css/style.css`).
- `<title>` : Judul di tab browser (`Navigation Bar`).
- `<body>` : Isi utama halaman yang tampil.
- `<div class="container">` : Pembungkus utama seluruh halaman agar rapi dan berada di tengah.
- `<header>` : Bagian kepala yang menampung navigation bar.
- `<nav>` : Pembungkus daftar tautan navigasi.
- `<ul>` : Daftar tidak berurutan pembungkus menu navigasi dan tautan di footer.
- `<li>` : Item menu navigasi (`Home`, `Products`, `Blog`, `About`) serta item tautan di footer.
- `<span class="home">` : Pembungkus badge angka notifikasi (`4`) di sebelah teks `Home`.
- `<main>` : Bagian konten utama halaman yang dibagi menjadi dua kolom (`.left-col` dan `.right-col`).
- `<section>` : Pembungkus kolom kiri (`.left-col`).
- `<div>` : Pembungkus elemen tata letak seperti `.top-cards`, `.bottom-cards`, `.right-col`, `.right-button`, serta bagian-bagian di dalam `<footer>`.
- `<h1>` : Judul utama halaman (`FOR EVERYONE BUT NOT ANYONE`).
- `<h2>` : Judul brand di bagian footer (`EVERYONE`).
- `<h3>` : Subjudul kolom tautan di bagian footer (`MENU`, `COLLECTIONS`, `SUPPORT`).
- `<span class="title-arrow">`, `<span class="arrow">` : Pembungkus teks `FOR` dan garis panah horizontal.
- `<p>` : Paragraf deskripsi singkat di dalam `.top-cards`, `.footer-brand`, dan teks hak cipta di `.footer-bottom`.
- `<a>` : Tautan/tombol interaktif untuk kartu `#RIPSTOP`, `#INSULATED`, tombol bulat `SHOP NOW`, `LEARN MORE`, `CONTACT US`, serta tautan navigasi dan legal di footer.
- `<footer>` : Bagian kaki halaman yang berisi informasi brand, kolom tautan navigasi, hak cipta, serta link legal.
- `<script>` : Menghubungkan file JavaScript eksternal (`js/script.js`).

## Selektor & Properti CSS (`css/style.css`)

- `*` : Mengatur `box-sizing: border-box` serta mereset `margin` dan `padding`.
- `body` : Mengatur `font-family`, jarak tepi (`padding: 20px`), dan warna latar belakang (`whitesmoke`).
- `.container` : Mengatur pembungkus responsif (`width: 100%`, `max-width: 1120px`, `margin: 0 auto`) dengan `display: flex`, `flex-direction: column`, dan `gap: 16px`.
- `header`, `header nav`, `header ul` : Mengatur wadah navigation bar berbentuk kapsul (`border-radius: 1000px`, latar `white`) dan menyusun item menu secara horizontal dengan `display: flex`.
- `.hamb`, `.bar`, `.icon-x`, `.top-text` : Mengatur tombol hamburger menu dan label `Menu` yang selalu tampil di semua ukuran layar.
- `.hamb.open .bar`, `.hamb.open .icon-x` : Mengubah tampilan 3 garis hamburger menjadi ikon tutup (`images/x.svg`) saat menu dibuka.
- `header li`, `header li:nth-child(1)`, `header li:hover` : Mengatur lebar item yang sama (`flex: 1`), perataan tengah dengan Flexbox, serta sorotan warna `beige` pada menu aktif dan saat di-hover.
- `.home` : Membuat lingkaran badge angka hitam (`background-color: black`, `color: white`, `border-radius: 50%`) dengan Flexbox untuk menengahkan angka.
- `main`, `.left-col` : Membagi area konten menjadi dua kolom berdampingan (`display: flex`, `gap: 12px`) dan menumpuk kartu di kolom kiri secara vertikal (`flex-direction: column`).
- `.top-cards`, `.title-arrow`, `.arrow` : Mengatur kartu utama berwarna `beige`, ukuran judul `46px`, dan garis panah fleksibel (`flex: 1`, `max-width: 275px`, `height: 2px`).
- `.bottom-cards`, `.small-cards`, `.ripstop`, `.insulated` : Menata dua kartu kategori berdampingan dengan gambar latar belakang (`background-size: cover`, `background-position: center`) dan teks di sudut bawah (`align-items: flex-end`).
- `.right-col` : Menampilkan kartu kolom kanan berlatar gambar (`adventure.jpg`) dengan penataan vertikal menggunakan Flexbox (`justify-content: space-between`).
- `.shop-now` : Membuat tombol bulat transparan (`background-color: rgba(0, 0, 0, 0.55)`, `border-radius: 50%`) di area tengah-bawah kolom kanan.
- `.right-button`, `.btn-light`, `.btn-outline` : Menata tombol `LEARN MORE` dan `CONTACT US` sejajar ke kanan (`justify-content: flex-end`) dengan `flex-wrap: wrap` beserta efek `:hover` berwarna `beige`.
- `footer`, `.footer-top`, `.footer-brand`, `.footer-links`, `.footer-col` : Menata bagian footer berwarna `white` dengan Flexbox untuk menyusun info brand dan 3 kolom tautan navigasi.
- `.footer-bottom`, `.footer-legal` : Menata baris hak cipta dan tautan legal (`Privacy`, `Terms`) dengan garis pemisah atas (`border-top: 1px solid beige`).
- `@media (width >= 768px)` : Menyembunyikan label `.top-text` dan menampilkan `header ul` secara horizontal saat tombol hamburger ditekan (`.show-nav`).
- `@media (width < 768px)` : Menampilkan `header ul` secara vertikal di bawah tombol hamburger saat `.show-nav` aktif, serta mengubah layout `main`, `.bottom-cards`, `.right-button`, `.footer-top`, dan `.footer-bottom` menjadi vertikal (`flex-direction: column`).

### Contoh Navigation Bar

<p align="center">
  <img src="./images/nav-web.jpg" alt="contoh navbar" width="250">
</p>

### Contoh Content

<p align="center">
  <img src="./images/content-web.jpg" alt="contoh content web" width="250">
</p>

### Hasil Navigation Bar Menggunakan "Styling Flexbox"

<p align="center">
  <img src="./images/media-query.gif" alt="hasil flexbox" width="250">
</p>

### Hasil Navigation Bar Menggunakan jsDOM

<p align="center">
  <img src="./images/navbar.gif" alt="hasil flexbox" width="250">
</p>

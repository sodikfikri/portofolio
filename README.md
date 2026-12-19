# Moh. Sodik Fikri — Portfolio Website

Website portofolio profesional untuk **Moh. Sodik Fikri** (**Product Team Lead & Software Engineer**) yang disusun dari profil LinkedIn dan CV terbaru.

## Fitur Utama
- **Dual-Track Positioning:** Menyoroti perjalanan karier dari *Software Engineer / Web Developer* menjadi *Product Team Lead*.
- **Bilingual (EN / ID):** Tombol alih bahasa instan Bahasa Inggris ↔ Bahasa Indonesia di bilah navigasi.
- **Dark & Light Theme:** Tema gelap (*Obsidian Slate + Teal*) secara default dengan tombol alih ke tema terang.
- **Filter Pengalaman Kerja:** Filter interaktif untuk melihat seluruh peran, khusus *Product & Leadership*, atau *Engineering*.
- **Cetak / Simpan PDF:** Tombol **Print PDF** dengan tata letak cetak (`@media print`) yang rapi.
- **Tanpa Build Step:** Dibangun dengan HTML5, CSS3, dan Vanilla JavaScript murni sehingga dapat langsung dibuka lewat browser maupun di-deploy ke layanan hosting statis mana pun.

## Struktur File
- `index.html` — Struktur semantik seluruh bagian portofolio (Hero, Profil, Pengalaman, Proyek, Keahlian, Pendidikan, Kontak).
- `styles.css` — Desain responsif, sistem tema gelap/terang, dan gaya cetak PDF.
- `script.js` — Terjemahan EN/ID, alih tema, filter pengalaman, tombol salin kontak, formulir `mailto`, dan animasi scroll.

## Cara Menjalankan Secara Lokal
1. Buka langsung file `index.html` di browser, **atau**
2. Jalankan server lokal dari folder proyek:
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Ide Pengembangan Selanjutnya
- Tambahkan tautan **GitHub**, demo produk, atau *screenshot* proyek pada bagian **Systems & Products Delivered**.
- Tambahkan metrik dampak bisnis yang terukur di posisi **Product Team Lead** (misalnya jumlah anggota tim yang dipimpin, frekuensi rilis Scrum, atau peningkatan performa/adopsi produk).
- Deploy gratis menggunakan **GitHub Pages**, **Vercel**, **Netlify**, atau **Cloudflare Pages**.

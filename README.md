# Personal Portfolio Website

Website portofolio satu halaman untuk Hikmal Fauzan Ardiansyah. Tampilan menggunakan Taste kit **Swiss Editorial / Personal Digital Studio**: satu sistem grid, tipografi, spacing, radius, tombol, kartu, dan ikon. Halaman memakai latar off-white/charcoal, aksen vermilion, hero split, daftar `rows`, mosaik ikon, kartu proyek dengan panel besar, satu moments `word-highlight`, dan penutup `close-type`.

## Fitur Utama

- Hero `data-enter` dengan satu gambar proyek sebagai objek utama.
- Navigasi dari `assets/system.js` (termasuk sheet mobile) ditambah `js/navigation.js` untuk smooth scroll, `aria-current`, dan tombol kembali ke atas.
- Dark mode / light mode dengan preferensi di `localStorage`, script anti-flash, dan transisi **Ink Bleed** (WebGL2 + fallback CSS).
- Proyek data-driven dari `js/projects.js`: lima entri, dua kartu di baris pertama dan tiga di baris kedua, masing-masing membuka modal detail.
- Form kontak memakai `.form`, `.field`, `.field__error`, dan `data-form-status` dari Taste kit; validasi ditangani `assets/system.js`.
- Ikon merek memakai SVG full-color dari `assets/icons/`; ikon UI memakai Lucide.
- Responsif untuk layar 320–1440px+, semantic HTML, skip link, focus ring, dan modal dengan focus trap, `Escape`, overlay, serta drag di desktop.

## Sistem Desain

- Font: `Space Grotesk` untuk heading dan `Inter` untuk body/label. Pasangan ini adalah keputusan pengguna; `scripts/start.mjs types --page service` tidak menyediakan pasangan tersebut, jadi WARN/FAIL dari aturan font Taste perlu dicatat sebagai waiver.
- Light: `#f4f2ed` (background), `#e9e7e1` (surface), `#171918` (ink), `#4c524e` (muted), `#e24b26` (accent).
- Dark: `#171918` (background), `#222523` (surface), `#f4f2ed` (ink), `#aeb4af` (muted), `#ff7251` (accent untuk kontras).
- Footer memakai token inverse: `#171918`, `#222523`, `#f4f2ed`, dan aksen `#ff7251`.
- Grid 12 kolom, delapan kolom, dan empat kolom berasal dari `assets/system.css`; local CSS hanya menambahkan override kecil untuk warna, gambar panel, frame profil, modal, dan back-to-top.
- Token whitespace, type scale, radius, dan tombol tidak didefinisasi ulang di local CSS.

## Teknologi

- HTML5, CSS3, Vanilla JavaScript (ES Modules), Vite.
- Taste kit: `system.css/js`, `ui/cards.css`, `layout/layout.css`, `motion/motion.css`, `icons/icon.css`, dan `moments/word-highlight/`.
- GSAP dan html2canvas untuk transisi tema Ink Bleed; WebGL2 dengan fallback CSS.
- Lucide dan Simple Icons untuk ikon UI/merek.

## Struktur Folder

```text
.
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── css/
│   ├── themes.css
│   ├── style.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── icons.js
│   ├── projects.js
│   ├── navigation.js
│   ├── animations.js
│   ├── windows.js
│   └── contact.js
├── public/assets/
│   ├── system.css
│   ├── system.js
│   ├── ui/
│   ├── layout/
│   ├── motion/
│   ├── icons/
│   ├── moments/
│   └── images/
├── assets/images/
```

Stylesheet dimuat dari `index.html` secara berurutan: font link, kit CSS, lalu local CSS. Modul `js/main.js` menginisialisasi projects, Lucide, navigasi, form, animasi, dan window setelah DOM siap.

## Instalasi & Menjalankan

Prasyarat: Node.js dan npm terpasang.

```bash
npm install
npm run build
npm run preview
```

`npm run dev` tersedia, tetapi audit dilakukan terhadap `dist/` karena dev server tidak stabil di lingkungan ini.

## Menyesuaikan Konten

- Identitas, salin, tautan, dan struktur bagian ada di `index.html`.
- Alamat email belum diberikan; form dan tautan kontak memakai stand-in `hello@hikmal.example`. Ganti dengan alamat nyata dan `data-endpoint` sebelum dipublikasikan.
- Akun sosial belum diberikan; tautan sosial saat ini mengarah ke homepage platform, bukan profil klien.
- Data proyek, deskripsi, teknologi, gambar, dan isi modal ada di `js/projects.js`.
- Thumbnail proyek ada di `public/assets/images/` dan `assets/images/`; keduanya sudah memakai `Space Grotesk` dan `#E24B26`.
- Warna dan font berpusat di `css/themes.css`.

## Catatan

- Form tidak menampilkan pesan sukses karena tidak ada endpoint; `mailto:` hanya membuka aplikasi email.
- Tidak ada caption di bawah gambar; kredit tidak diperlukan karena visual berupa SVG buatan sendiri.
- Gate Taste perlu dijalankan ulang pada `dist/index.html --root dist` setelah perubahan. Dua WARN yang diharapkan: font pilihan pengguna dan `mailto:` stand-in.

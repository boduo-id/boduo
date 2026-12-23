# Panduan Build & Deployment Astro (Niagahoster Cloud Hosting)

Proyek ini telah dimigrasikan dari HTML/CSS/JS statis ke **Astro (Static Site Generation / SSG)** dengan output statis murni di folder `dist/`.

## Prasyarat

- Node.js 18+ (disarankan LTS)
- npm

## Perintah Lokal

```bash
# Install dependensi
npm install

# Jalankan server development lokal
npm run dev

# Build versi produksi (output statis ke folder dist/)
npm run build

# Preview hasil build produksi secara lokal
npm run preview
```

## Struktur Output `dist/`

Setelah `npm run build`, folder `dist/` berisi seluruh file statis siap deploy:

```text
dist/
├── _astro/          # CSS & JS hasil bundle (otomatis ter-hash)
├── fonts/           # Font Metropolis (.woff2)
├── img/             # Seluruh aset gambar (.webp, .png)
├── index.html       # Halaman utama statis
└── robots.txt       # Konfigurasi crawler
```

## Cara Deploy ke Niagahoster Cloud Hosting

1. Jalankan `npm run build` di komputer lokal hingga berhasil tanpa error.
2. Kompres isi folder `dist/` (bukan folder `dist`-nya sendiri, melainkan seluruh file dan subfolder **di dalam** `dist/`).
3. Login ke **hPanel / cPanel Niagahoster**, lalu buka **File Manager**.
4. Masuk ke direktori document root domain Anda (umumnya `public_html/`).
5. (Opsional) Backup isi `public_html/` sebelumnya jika ada file lama.
6. Upload arsip ZIP isi `dist/` ke `public_html/`, lalu **Extract** sehingga `index.html`, `_astro/`, `fonts/`, `img/`, dan `robots.txt` berada langsung di dalam `public_html/`.
7. Hapus file ZIP sementara setelah ekstraksi selesai.
8. Buka domain Anda di browser dan lakukan hard refresh (`Ctrl + Shift + R` / `Cmd + Shift + R`) untuk memastikan aset terbaru dimuat.

## Catatan Migrasi & Backup

- File website statis asli tetap utuh dan tidak diubah di folder `boduo-landing/` serta arsip `boduo-landing.zip`.
- Untuk integrasi **WordPress + WooCommerce Store API** di masa depan, titik integrasi telah disiapkan secara modular di `src/lib/woocommerce.ts` tanpa mengubah layer tampilan yang ada.

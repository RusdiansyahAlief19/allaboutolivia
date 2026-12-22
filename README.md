# Olivia Portfolio

Website portofolio Amanda Olivia Safitri.

## Cara membuka

Klik dua kali `dist/index.html`. Tidak perlu internet atau instalasi.

## Cara mengubah isi

Semua teks ada di `src/content/data.js`. Setelah mengubah, buat ulang folder `dist`:

```
npm install
npm run build
```

Untuk melihat perubahan langsung sambil mengedit, jalankan `npm run dev`. Butuh Node.js 20.19 ke atas.

## Cara mengganti gambar

Timpa file di `src/assets` dengan nama yang sama, lalu `npm run build`.

| Folder | Isi | Asal |
|---|---|---|
| `oliv` | foto dan stiker Olivia | ASSETFOTOPRIBADI |
| `scrap` | denim, kotak hijau, tiket, prangko | template 1 |
| `desk` | desktop hitam putih, dock, folder | template 2 |
| `y2k` | bukit, komputer, ikon piksel | template 3 |
| `book` | macan tutul, mutiara, peniti, klip | template 4 |

## Versi

- Branch `fokus-informatika` (sekarang): sorot OLIVIA, fokus pemrograman, computer vision, dan UI/UX.
- Branch `main`: versi pertama, sorot OLIV, dengan halaman usaha.
- `dist` adalah hasil versi sekarang, `dist-v1` hasil versi pertama.

## Susunan kode

- `src/worlds`: satu file per bagian (Hero, Story, Work, Highlights, Desk, Book, Scrap, Contact)
- `src/three`: komputer 3D dan bintang denim 3D
- `src/lib/motion.js`: scroll halus dan alat bantu animasi

## Cara online

Unggah isi folder `dist` ke Vercel, Netlify, atau GitHub Pages.

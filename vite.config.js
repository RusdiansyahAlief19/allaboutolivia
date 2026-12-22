import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Hasil build dibuat bisa dibuka langsung (klik dua kali dist/index.html) tanpa server:
// satu berkas skrip biasa, bukan type="module", dan semua alamat berkas relatif.
const bukaTanpaServer = () => ({
  name: 'buka-tanpa-server',
  enforce: 'post',
  apply: 'build',
  transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, ''),
})

export default defineConfig({
  base: './',
  plugins: [react(), bukaTanpaServer()],
  build: {
    // Ikon piksel kecil ditanam langsung di CSS/JS supaya bisa dipakai sebagai mask.
    assetsInlineLimit: 9000,
    chunkSizeWarningLimit: 4000,
    modulePreload: false,
    rollupOptions: { output: { format: 'iife', name: 'Oliv' } },
  },
})

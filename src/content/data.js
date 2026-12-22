// Semua teks website diambil dari CV Amanda Olivia Safitri. Ubah isi di sini, tampilan mengikuti.
// Nomor telepon dan alamat rumah dari CV sengaja tidak ditampilkan di halaman publik.
export const person = {
  first: 'Amanda', mid: 'Olivia', last: 'Safitri', nick: 'Olivia',
  file: 'Amanda Olivia Safitri_Teknik Informatika.file',
  role: 'Mahasiswa Teknik Informatika', campus: 'Universitas Brawijaya', city: 'Kota Malang',
  email: 'safitriamanda293@gmail.com',
  instagram: { label: '@iloovia', url: 'https://instagram.com/iloovia' },
  linkedin: { label: 'amanda-olivia-safitri', url: 'https://www.linkedin.com/in/amanda-olivia-safitri-0a57b0370' },
}

export const story = [
  'Mahasiswa Teknik Informatika Universitas Brawijaya yang tertarik pada teknologi, khususnya industri kreatif dan pengolahan data.',
  'Berpengalaman dalam proyek computer vision dan perancangan UI/UX, dari mereproduksi paper riset sampai merancang aplikasi stok warung.',
  'Terbuka terhadap peluang baru, akademik maupun non-akademik, dan mudah menyesuaikan diri, sendiri atau dalam tim.',
]

export const education = [
  { name: 'Universitas Brawijaya', note: 'Teknik Informatika', when: '2025 - Sekarang' },
  { name: 'SMA Negeri 2 Lumajang', note: 'Lumajang, Jawa Timur', when: 'Juli 2022 - April 2025' },
]
export const interests = ['Computer Vision', 'UI/UX', 'Pengolahan Data', 'Industri Kreatif', 'Pemrograman', 'Deep Learning']

// Layar "What I Do": dua bidang informatika yang paling kuat di CV.
export const informatics = [
  { name: 'Computer Vision', when: 'Proyek tim, 2026', text: 'Mereproduksi dan mengembangkan PneuNet untuk deteksi pneumonia.' },
  { name: 'UI/UX Design', when: 'Proyek tim, Warung Madura', text: 'Merancang halaman Barang & Stok.' },
]
export const dataset = { count: 5856, text: 'citra rontgen dada untuk mereproduksi paper PneuNet.', stack: ['Python', 'PyTorch', 'scikit-learn', 'OpenCV'] }

export const pneunet = {
  title: 'PneuNet | Computer Vision', year: '2026',
  repo: 'https://github.com/arsyad429/pneunet-reproduction-and-improvements',
  left: 'Proyek tim, 2 orang. Mereproduksi paper PneuNet (Frontiers in Medicine) pada 5.856 citra rontgen dada dan mendokumentasikan inkonsistensinya.',
  right: 'Mengembangkan PneuNet-LGR: segmentasi paru dengan U-Net ResNet34, lalu Context Bottleneck dan Global Response Normalization. Rerata 91,78% pada 3 seed.',
  steps: ['Rontgen', 'U-Net ResNet34', 'Paru saja', 'Context Bottleneck', 'GRN', 'Klasifikasi'],
}
export const warung = {
  title: 'Warung Madura | UI/UX',
  left: 'Proyek tim: Sistem Penjualan dan Stok Warung. Olivia merancang halaman Barang & Stok: ringkasan stok, tabel, dan form data barang.',
  right: 'Dikerjakan dari low-fidelity sampai high-fidelity. Geser garis di gambar untuk melihat perubahannya.',
}
export const films = {
  title: 'Film Pendek | Sutradara',
  list: [
    { name: 'RUWATAN', year: '2024', pic: 'y2k/pic-tv-1' },
    { name: 'WIDHIWASA', year: '2025', pic: 'y2k/pic-tv-2' },
  ],
}
export const traces = ['HMDTIF UB', 'Ini Lho ITS', 'OLFACTION ITS', 'Amazing Concert', 'SMA Awards']

export const skills = {
  code: ['C', 'C++', 'Java', 'Python'],
  vision: ['PyTorch', 'scikit-learn', 'OpenCV'],
  tools: ['Figma', 'Kamera', 'Canva', 'CapCut', 'Alight Motion'],
}
export const roles = [
  { n: '01', name: 'Programmer', cut: 'oliv/cut-senyum' },
  { n: '02', name: 'Peneliti AI', cut: 'oliv/cut-mikir' },
  { n: '03', name: 'Desainer UI/UX', cut: 'oliv/cut-kafe' },
  { n: '04', name: 'Sutradara', cut: 'oliv/cut-lirik' },
]
export const whatIDo = [
  { name: 'Pemrograman', text: 'Menulis program dengan C, C++, Java, dan Python.' },
  { name: 'Computer Vision', text: 'Klasifikasi rontgen dada dengan PyTorch dan OpenCV.' },
  { name: 'UI/UX Design', text: 'Dari low-fidelity sampai high-fidelity.' },
  { name: 'Film & Konten', text: 'Menyutradarai film pendek, mengedit video dan visual.' },
]

export const orgs = [
  { name: 'HMDTIF Universitas Brawijaya', when: '2025 - 2026', role: 'Staff Ahli (2026), Staff Muda (2025)', text: 'Menulis naskah company profile himpunan.' },
  { name: 'Studi Banding HMDTIF UB x Himanika UB', when: 'April - Mei 2026', role: 'Ketua Divisi Acara', text: 'Menyusun seluruh rangkaian acara dan memastikan kebutuhan terpenuhi hingga hari H.' },
  { name: 'Amazing Concert 2026', when: 'Februari 2026', role: 'Volunteer Tim Ticketing VIP', text: 'Bertugas di tim ticketing untuk tamu VIP.' },
  { name: 'Paskibra SMA Negeri 2 Lumajang', when: 'Juli 2024 - Mei 2025', role: 'Ketua Sekretaris Bidang Tata Tertib', text: 'Bertanggung jawab atas ketertiban latihan rutin dan konsekuensi pelanggaran disiplin seluruh anggota.' },
]
export const awardsTop = [
  { title: 'Juara 1 OSN-K Informatika', text: 'Olimpiade Sains Nasional tingkat kabupaten, bidang Informatika/Komputer.', year: '2023' },
  { title: 'Juara 1 Student Ambassador', text: 'OLFACTION ITS.', year: '2024' },
  { title: 'Staff of the Month', text: 'Departemen Informasi dan Komunikasi.', year: 'Mei 2026' },
]
export const awardsMore = [
  { title: 'Best Content', text: 'Student Ambassador Ini Lho ITS', year: '2025' },
  { title: 'OSN Provinsi', text: 'Perwakilan sekolah, bidang Informatika', year: '2023' },
  { title: 'SMA Awards', text: 'Perwakilan sekolah, Technopreneur', year: '2023' },
  { title: 'Paskibraka', text: 'Anggota tingkat Kabupaten Lumajang', year: '2023' },
  { title: 'Sutradara Film', text: 'RUWATAN (2024) dan WIDHIWASA (2025)', year: '' },
]
export const softSkills = [
  { name: 'Public Speaking', pic: 'scrap/illus-speak' },
  { name: 'Leadership', pic: 'scrap/illus-megaphone' },
  { name: 'Organization', pic: 'scrap/illus-chat' },
  { name: 'Teamwork', pic: 'scrap/illus-mail' },
]

// Dock: warna persis dari template desktop.
export const dock = [
  { id: 'story', label: 'tentang', icon: 'desk/ic-notes', c: 'linear-gradient(#fff,#fc0 45%,#9f8000)' },
  { id: 'work', label: 'informatika', icon: 'desk/ic-compass', c: 'linear-gradient(#fff,#009cff)' },
  { id: 'projects', label: 'proyek', icon: 'desk/ic-photo', c: 'linear-gradient(#fff,#ff00c7)' },
  { id: 'skills', label: 'keahlian', icon: 'desk/ic-camera', c: 'linear-gradient(#fff,#3b3829)' },
  { id: 'orgs', label: 'organisasi', icon: 'desk/ic-calendar', c: 'linear-gradient(#fff,#f11600)' },
  { id: 'awards', label: 'prestasi', icon: 'desk/ic-heart', c: 'linear-gradient(#fff,#ff6b00)' },
  { id: 'soft', label: 'soft skill', icon: 'desk/ic-chat', c: 'linear-gradient(#fff,#03a600)' },
  { id: 'contact', label: 'kontak', icon: 'desk/ic-mail', c: 'linear-gradient(#fff,#c0f)' },
]

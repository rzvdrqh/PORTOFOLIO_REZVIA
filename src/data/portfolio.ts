export interface NavItem {
  id: string;
  label: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  proofUrl?: string;
}

export interface FeaturedAchievement {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  certificateUrl?: string;
}

export interface CertificateItem {
  id: string;
  period: string;
  title: string;
  issuer: string;
  description?: string;
  certificateUrl?: string;
}

export interface FocusArea {
  icon: 'code' | 'briefcase' | 'sparkles';
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  features: string[];
  visualType: 'dashboard' | 'studio' | 'video';
  previewImage?: string;
  actionLabel: string;
  actionVariant: 'detail' | 'collection';
  actionUrl?: string;
  youtubeUrl?: string;
  driveUrl?: string;
}

export const PROFILE = {
  brand: 'Rezvia',
  firstName: 'Rezvia',
  lastName: 'Dwi Rofiqoh',
  fullName: 'Rezvia Dwi Rofiqoh',
  badge: 'S1 Sistem Informasi · Universitas Semarang',
  role: 'Full Stack Web Developer | Data Analyst | UIUX',
  tagline:
    'Mengembangkan aplikasi web untuk mendukung layanan IT, pemeliharaan, dan penyelesaian masalah.',
  location: 'Semarang, Indonesia',
  email: 'rezviaadr@gmail.com',
  phone: '089699210339',
  whatsapp: '6289699210339',
  educationShort: 'S1 Sistem Informasi',
  experienceCount: '3',
  cvUrl: '/cv-rezvia-dwi-rofiqoh.pdf',
  profileImage: '/images/rezvia-profile.png',
  aboutParagraphs: [
    'Lulusan S1 Sistem Informasi Universitas Semarang dengan minat pada bidang teknologi informasi dan pengembangan aplikasi berbasis web. Memiliki pengalaman magang di PT KAI (Persero) Daop 4 Semarang dalam mengembangkan Sistem Tiket Digital untuk pemeliharaan dan troubleshooting IT, lalu dikembangkan lebih lanjut sebagai proyek Tugas Akhir.',
    'Memahami pengembangan aplikasi menggunakan Laravel, PHP, MySQL, HTML, CSS, dan JavaScript, serta memiliki pengalaman dalam UI/UX menggunakan Figma. Aktif mengikuti workshop pemrograman dan komunitas pengembangan aplikasi selama masa perkuliahan. Memiliki kemampuan komunikasi, kerja sama tim, pemecahan masalah, serta kemauan untuk terus belajar dan berkembang di bidang teknologi informasi.',
  ],
  stats: [
    { label: 'IPK S1 Sistem Informasi', value: '3.76' },
    { label: 'Pengalaman kerja', value: '3' },
    { label: 'Proyek', value: '10+' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'kontak', label: 'Kontak' },
];

export const EXPERIENCES: TimelineEntry[] = [
  {
    id: 'exp-ejaan-coffee',
    period: '19 Agustus 2025 — 20 Mei 2026',
    title: 'Front of House',
    organization: 'Ejaan Coffee House',
    subtitle: 'Semarang Tengah, Kota Semarang',
    description:
      'Melayani pelanggan, menjaga kebersihan dan merawat area operasional, melakukan inventory report dan keuangan, serta bekerja sama dengan tim dalam menjalankan kegiatan operasional sehari-hari.',
    highlights: [
      'Melayani pelanggan dan mendukung pengalaman layanan.',
      'Menjaga kebersihan serta merawat area operasional.',
      'Membuat laporan inventaris dan keuangan.',
      'Bekerja sama dengan tim dalam operasional harian.',
    ],
    tags: ['Pelayanan Pelanggan', 'Inventory Report'],
    proofUrl:
      'https://drive.google.com/drive/folders/1v3hqVEXFV2YmhPbCZnBw_UeSoN1JwtKI?usp=sharing',
  },
  {
    id: 'exp-kai-daop4',
    period: '3 Februari — 3 Juli 2025',
    title: 'Intern Divisi IT · Magang MBKM',
    organization: 'PT Kereta Api Indonesia (Persero) — Daop 4 Semarang',
    subtitle: 'Miroto, Semarang Tengah, Kota Semarang',
    description:
      'Mengembangkan Sistem Tiket Digital berbasis web untuk mendukung proses pelaporan dan penanganan gangguan IT menggunakan Laravel, PHP, dan MySQL. Sistem tersebut kemudian dikembangkan lebih lanjut sebagai proyek Tugas Akhir.',
    highlights: [
      'Mengembangkan sistem tiket digital untuk pelaporan dan penanganan gangguan IT.',
      'Bekerja sebagai full-stack web developer menggunakan Laravel, PHP, dan MySQL.',
      'Melanjutkan pengembangan sistem sebagai proyek Tugas Akhir.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL'],
    proofUrl:
      'https://drive.google.com/drive/folders/1EZ6mAa2E-_ZXzdlofGf2XZ04nYoiPzA3?usp=sharing',
  },
  {
    id: 'exp-asdos-usm',
    period: 'Januari — Juni 2024',
    title: 'Asisten Dosen — Desain Grafis',
    organization: 'FTIK Universitas Semarang',
    subtitle: 'Pedurungan, Semarang',
    description:
      'Membantu dosen dalam kegiatan perkuliahan Desain Grafis, termasuk mendampingi mahasiswa selama praktikum.',
    highlights: [
      'Mendampingi mahasiswa dalam praktikum desain grafis.',
      'Membantu persiapan materi dan kegiatan perkuliahan.',
    ],
    tags: ['Desain Grafis', 'Komunikasi'],
  },
];

export const EDUCATIONS: TimelineEntry[] = [
  {
    id: 'edu-usm',
    period: '2022 — 2026',
    title: 'S1 Sistem Informasi',
    organization: 'Universitas Semarang',
    subtitle: 'IPK 3.76',
    description:
      'Mempelajari Basis Data, Data Mining, REST API, Web Development, Manajemen Layanan IT, dan AI. Berpengalaman menggunakan Google Colab untuk analisis data dan karya tulis ilmiah, serta StarUML dan Odoo untuk pemodelan sistem.',
    highlights: [
      'Mempelajari Data Mining, Manajemen Layanan IT, dan kecerdasan buatan.',
      'Menggunakan Google Colab untuk analisis data dan karya tulis ilmiah.',
      'Menggunakan StarUML dan Odoo untuk pemodelan sistem.',
    ],
    tags: ['Web Development', 'Basis Data', 'REST API'],
  },
  {
    id: 'edu-smk',
    period: '2018 — 2021',
    title: 'Multimedia',
    organization: 'SMK Muhammadiyah 3 Weleri',
    subtitle: 'Nilai 83',
    description:
      'Mempelajari dasar pengembangan web menggunakan HTML dan CSS, desain grafis menggunakan CorelDRAW, serta pembuatan animasi menggunakan Adobe Animate. Pernah membuat karya desain yang diuji oleh TVKU.',
    highlights: [
      'Mempelajari dasar pengembangan web dan desain grafis.',
      'Membuat animasi menggunakan Adobe Animate.',
      'Karya desain pernah diuji oleh TVKU.',
    ],
    tags: ['HTML & CSS', 'CorelDRAW', 'Adobe Animate'],
  },
];

export const FEATURED_ACHIEVEMENTS: FeaturedAchievement[] = [
  {
    id: 'ach-sinatti-2024',
    period: 'Juni 2024',
    title: 'Karya Ilmiah Terpublikasi — SINATTI 2024',
    organization:
      'Seminar Nasional Inovasi dan Tren Teknologi Informasi, Universitas Semarang',
    description:
      'Pemakalah dan ketua kelompok untuk karya ilmiah "Implementasi Algoritma K-Means Clustering untuk Analisis Perilaku Seksual dan Pengetahuan tentang Penyakit Seksual" menggunakan data mining di Google Colab.',
  },
  {
    id: 'ach-hki-2025',
    period: 'Juli 2025',
    title: 'Hak Kekayaan Intelektual (HKI)',
    organization: 'Sistem Tiket Digital PT KAI (Persero) Daop 4 Semarang',
    description:
      'Karya "Sistem Tiket Digital untuk Pemeliharaan dan Troubleshooting IT PT KAI (Persero) Daop 4 Semarang" memperoleh perlindungan kekayaan intelektual.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-ai-vibe',
    period: 'Oktober 2026',
    title: 'AI Vibe Coding & Dev Environment',
    issuer: 'LPKL FTIK Universitas Semarang',
    description:
      'Pemanfaatan AI dalam pemrograman dan pengenalan lingkungan pengembangan perangkat lunak.',
  },
  {
    id: 'cert-office-365',
    period: 'Mei 2025',
    title: 'Microsoft Office 365 (24 Jam)',
    issuer: 'UPT Komputer Universitas Semarang',
    description:
      'Rumus lanjutan Excel, dokumen profesional Word, referensi ilmiah, dan desain PowerPoint.',
  },
  {
    id: 'cert-oracle-sql',
    period: 'April — Juli 2024',
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    description: 'Pemrograman basis data menggunakan SQL selama satu semester.',
  },
  {
    id: 'cert-basic-web',
    period: 'Januari 2023',
    title: 'Introduction to Basic Web Development',
    issuer: 'Programmer Males',
    description: 'Dasar-dasar pengembangan web dengan HTML dan CSS.',
  },
  {
    id: 'cert-decomus',
    period: 'Desember 2022',
    title: 'Short Course Fundamentals Web Programming',
    issuer: 'DECOMUS Universitas Semarang',
    description:
      'Tampilan website dengan HTML & CSS serta data dinamis menggunakan JavaScript.',
  },
  {
    id: 'cert-toefl',
    period: 'November 2026',
    title: 'TOEFL — Skor 410',
    issuer: 'BBJ Universitas Semarang',
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    icon: 'code',
    title: 'Pengembangan Aplikasi Web',
    description:
      'Membangun aplikasi web untuk mendukung alur pelaporan, pengelolaan data, dan kebutuhan operasional.',
    tags: ['Laravel', 'PHP', 'MySQL', 'HTML & CSS', 'JavaScript'],
  },
  {
    icon: 'briefcase',
    title: 'Dukungan & Pemeliharaan IT',
    description:
      'Mendukung pemeliharaan dan troubleshooting melalui pencatatan gangguan serta alur penanganan yang terpantau.',
    tags: ['Troubleshooting', 'Sistem tiket', 'Monitoring'],
  },
  {
    icon: 'sparkles',
    title: 'Perancangan UI/UX',
    description:
      'Menyusun tampilan dan alur aplikasi dengan memperhatikan kebutuhan serta kemudahan penggunaan.',
    tags: ['Figma', 'UI/UX'],
  },
];

export const TECHNICAL_SKILLS: string[] = [
  'Laravel',
  'PHP',
  'MySQL',
  'HTML & CSS',
  'JavaScript',
  'REST API',
  'Figma',
  'UI/UX',
  'Git',
  'StarUML',
  'Data Mining',
  'Microsoft Office',
];

export const LANGUAGES = [
  { name: 'Bahasa Indonesia', level: 'Profesional — Mahir' },
  { name: 'English', level: 'Menengah' },
];

export const SOFT_SKILLS: string[] = [
  'Problem Solving',
  'Time Management',
  'Kemauan Belajar',
  'Komunikasi',
  'Kerja Tim',
  'Adaptasi',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-tiket-kai',
    category: 'Laravel · Sistem Informasi',
    title: 'Sistem Tiket Digital & Troubleshooting IT',
    subtitle: 'Tugas Akhir · PT KAI (Persero) Daop 4 Semarang · 2025',
    description:
      'Sistem pengelolaan pelaporan, penugasan teknisi, dan monitoring gangguan IT berbasis web untuk mendukung operasional divisi IT (ber-HKI).',
    stack: ['Laravel', 'PHP', 'MySQL'],
    features: [
      'Pengelolaan dan penugasan tiket kepada teknisi',
      'Riwayat penanganan dan perubahan status',
      'Notifikasi perubahan status',
      'Chatbox untuk mendukung komunikasi',
      'Laporan bulanan untuk monitoring dan evaluasi',
    ],
    visualType: 'dashboard',
    previewImage: '/assets/aistudio/Screenshot_2026-07-11_150403_2365d453.png',
    actionLabel: 'Lihat detail',
    actionVariant: 'detail',
    actionUrl: 'https://youtu.be/ToaGSljll0k',
    youtubeUrl: 'https://youtu.be/ToaGSljll0k',
  },
  {
    id: 'proj-uiux-ghibli',
    category: 'UI/UX Design · Figma',
    title: 'Perancangan UI/UX Aplikasi Streaming Ghibli',
    subtitle: 'Figma · Desain Antarmuka & Prototipe Aplikasi',
    description:
      'Perancangan antarmuka, katalog film, serta alur pengguna aplikasi streaming bertema Studio Ghibli menggunakan Figma.',
    stack: ['Figma', 'UI/UX', 'Wireframe', 'Prototype'],
    features: [
      'Desain beranda, detail film, dan katalog kurasi Studio Ghibli',
      'Penyusunan user flow daftar tontonan dan pemutar video',
      'Sistem komponen antarmuka yang rapi dan responsif di Figma',
      'Prototipe interaktif untuk simulasi pengalaman pengguna',
    ],
    visualType: 'studio',
    previewImage: '/assets/aistudio/image_515c5e8a.png',
    actionLabel: 'Lihat detail',
    actionVariant: 'detail',
    actionUrl:
      'https://drive.google.com/drive/folders/1E2CpWUPZ_FYWnyNmyUocKKCv_YQJYhbw?usp=sharing',
    driveUrl:
      'https://drive.google.com/drive/folders/1E2CpWUPZ_FYWnyNmyUocKKCv_YQJYhbw?usp=sharing',
  },
  {
    id: 'proj-ecommerce-laravel',
    category: 'Laravel · REST API · E-Commerce',
    title: 'Sistem Web E-Commerce',
    subtitle: 'Laravel · PHP · MySQL · Integrasi REST API',
    description:
      'Aplikasi web e-commerce berbasis Laravel dengan katalog produk, keranjang belanja, manajemen alamat, alur transaksi, serta konfigurasi REST API untuk integrasi data.',
    stack: ['Laravel', 'REST API', 'PHP', 'MySQL'],
    features: [
      'Katalog produk dan pengelolaan keranjang belanja pengguna',
      'Manajemen alamat pengiriman dan proses transaksi pesanan',
      'Konfigurasi dan integrasi REST API untuk pertukaran data sistem',
      'Autentikasi akun pengguna berbasis web',
    ],
    visualType: 'video',
    previewImage: '/assets/aistudio/image_13116d5a.png',
    actionLabel: 'Lihat detail',
    actionVariant: 'detail',
    actionUrl: 'https://youtu.be/-k6-FjD2MY4',
    youtubeUrl: 'https://youtu.be/-k6-FjD2MY4',
  },
];

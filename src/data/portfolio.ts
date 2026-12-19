export interface SkillItem {
  name: string
  category: 'Development' | 'Database & Backend' | 'Design & UI/UX' | 'Modern Workflow'
  note: string
  accent: 'cyan' | 'purple' | 'pink'
  iconKey:
    | 'html'
    | 'css'
    | 'js'
    | 'php'
    | 'mysql'
    | 'react'
    | 'nextjs'
    | 'uiux'
    | 'figma'
    | 'canva'
    | 'ai'
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  shortDescription: string
  detailNote: string
  accent: 'cyan' | 'purple' | 'pink'
  knownTech: string[]
  visualType: 'school' | 'dpdf' | 'eternalis' | 'mart' | 'cafe' | 'stock'
}

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  date: string
  category: 'AI & Data' | 'Webinar Nasional' | 'Keuangan'
  credentialInfo?: string
  verifyUrl?: string
  pdfUrl: string
  previewUrl: string
  originalFileName: string
  orientation: 'landscape' | 'portrait'
  pageCount: number
  note?: string
}

export interface ExperienceItem {
  id: string
  title: string
  type: string
  description: string
  accent: 'cyan' | 'purple' | 'pink'
  iconKey: 'hima' | 'seminar' | 'workshop'
}

export interface ContactItem {
  id: string
  label: string
  value: string
  href: string
  actionLabel: string
  copyValue: string
  accent: 'cyan' | 'purple' | 'pink'
  external?: boolean
}

export const PROFILE = {
  fullName: 'Nurul Fadila',
  nickname: 'Dila',
  role: 'Web Developer',
  tagline: 'Crafting Digital Experiences, Building the Future.',
  education: {
    university: 'Universitas Syedza Saintika',
    program: 'Bisnis Digital',
    period: '2024 – Sekarang',
    semester: 'Semester 5',
    entryYear: '2024',
  },
  typingPhrases: [
    'Web Developer',
    'Digital Business Student',
    'UI/UX Design Enthusiast',
    'Building Digital Solutions',
  ],
  aboutParagraphs: [
    'Saya adalah mahasiswa Bisnis Digital Universitas Syedza Saintika yang memiliki ketertarikan dalam pengembangan website, teknologi digital, UI/UX Design, dan pengembangan aplikasi.',
    'Saya senang mengeksplorasi teknologi baru serta mengembangkan ide menjadi solusi digital yang bermanfaat.',
  ],
  musicPath: '/audio/bg-music.mp4',
  musicTitle: 'Ambient Portfolio Soundtrack',
  profileImagePath: '/images/profile.png?v=1790220611574',
} as const

export const SKILLS: SkillItem[] = [
  {
    name: 'HTML',
    category: 'Development',
    note: 'Struktur dokumen web semantik & fondasi antarmuka',
    accent: 'pink',
    iconKey: 'html',
  },
  {
    name: 'CSS',
    category: 'Development',
    note: 'Styling modern, layout responsif, dan efek visual',
    accent: 'cyan',
    iconKey: 'css',
  },
  {
    name: 'JavaScript',
    category: 'Development',
    note: 'Logika interaktif dan fungsionalitas sisi klien',
    accent: 'purple',
    iconKey: 'js',
  },
  {
    name: 'PHP',
    category: 'Database & Backend',
    note: 'Pemrograman sisi server untuk aplikasi web dinamis',
    accent: 'purple',
    iconKey: 'php',
  },
  {
    name: 'MySQL',
    category: 'Database & Backend',
    note: 'Pengelolaan basis data relasional terstruktur',
    accent: 'cyan',
    iconKey: 'mysql',
  },
  {
    name: 'React',
    category: 'Development',
    note: 'Pembangunan antarmuka berbasis komponen interaktif',
    accent: 'cyan',
    iconKey: 'react',
  },
  {
    name: 'Next.js',
    category: 'Development',
    note: 'Framework React modern untuk aplikasi web terstruktur',
    accent: 'pink',
    iconKey: 'nextjs',
  },
  {
    name: 'UI/UX Design',
    category: 'Design & UI/UX',
    note: 'Perancangan pengalaman dan antarmuka pengguna',
    accent: 'pink',
    iconKey: 'uiux',
  },
  {
    name: 'Figma',
    category: 'Design & UI/UX',
    note: 'Desain antarmuka, wireframe, dan kolaborasi visual',
    accent: 'purple',
    iconKey: 'figma',
  },
  {
    name: 'Canva',
    category: 'Design & UI/UX',
    note: 'Pembuatan aset visual, presentasi, dan materi digital',
    accent: 'cyan',
    iconKey: 'canva',
  },
  {
    name: 'AI-Assisted Application Development',
    category: 'Modern Workflow',
    note: 'Pemanfaatan teknologi AI dalam eksplorasi & pengembangan aplikasi',
    accent: 'pink',
    iconKey: 'ai',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sistem-informasi-sekolah',
    title: 'Sistem Informasi Sekolah',
    category: 'Web Application',
    shortDescription:
      'Proyek pengembangan sistem informasi berbasis web untuk konteks lingkungan sekolah.',
    detailNote:
      'Rincian fitur spesifik, tech stack final, serta tangkapan layar aplikasi belum dilampirkan ke dalam portofolio ini. Visual yang tampil merupakan ilustrasi konseptual placeholder.',
    accent: 'cyan',
    knownTech: [],
    visualType: 'school',
  },
  {
    id: 'dpdf',
    title: 'DPDF',
    category: 'Digital Utility',
    shortDescription:
      'Proyek digital berfokus pada pengelolaan atau utilitas dokumen PDF.',
    detailNote:
      'Dokumentasi detail fitur, alur kerja pengguna, dan tangkapan layar DPDF belum ditambahkan. Tampilan kartu ini menggunakan visual placeholder abstrak bertema dokumen digital.',
    accent: 'purple',
    knownTech: [],
    visualType: 'dpdf',
  },
  {
    id: 'eternalis-game',
    title: 'ETERNALIS Game',
    category: 'Interactive Experience',
    shortDescription:
      'Proyek bertema game dan pengalaman digital interaktif.',
    detailNote:
      'Mekanik permainan, engine yang digunakan, serta preview aset asli belum dilampirkan. Visual kartu ini adalah ilustrasi CSS bergaya futuristik sebagai placeholder.',
    accent: 'pink',
    knownTech: [],
    visualType: 'eternalis',
  },
  {
    id: 'kampus-mart',
    title: 'Kampus Mart',
    category: 'Digital Commerce',
    shortDescription:
      'Proyek bertema layanan ritel dan perdagangan digital untuk ekosistem kampus.',
    detailNote:
      'Detail modul transaksi, peran pengguna, maupun screenshot aplikasi belum ditambahkan pada portofolio ini. Ilustrasi kartu bersifat placeholder visual.',
    accent: 'cyan',
    knownTech: [],
    visualType: 'mart',
  },
  {
    id: 'smart-cafe',
    title: 'SMART CAFÉ',
    category: 'Digital Solution',
    shortDescription:
      'Proyek digital yang mengusung konsep modern untuk pengalaman kafe.',
    detailNote:
      'Spesifikasi fitur, arsitektur sistem, serta screenshot tampilan belum disediakan. Slot ini menampilkan ilustrasi konseptual sebagai placeholder profesional.',
    accent: 'pink',
    knownTech: [],
    visualType: 'cafe',
  },
  {
    id: 'stock-flow',
    title: 'Stock Flow',
    category: 'Inventory Concept',
    shortDescription:
      'Proyek bertema pengelolaan dan alur pencatatan stok secara digital.',
    detailNote:
      'Rincian teknis, daftar modul, serta tampilan asli aplikasi belum dilampirkan. Grafik geometris pada kartu merupakan placeholder visual semata.',
    accent: 'purple',
    knownTech: [],
    visualType: 'stock',
  },
]

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'camy-keuangan',
    title: 'Perencanaan Keuangan dan Pengelolaan Aset: Membangun Masa Depan Finansial yang Kuat',
    issuer: 'CAMY Collaboration Academy',
    date: '18 Desember 2026',
    category: 'Keuangan',
    credentialInfo: 'Nilai: 100',
    pdfUrl: '/certificates/camy-keuangan.pdf',
    previewUrl: '/certificates/previews/camy-keuangan.png',
    originalFileName: 'dbeff6c3-d6a6-4833-ab8a-c98660400a2d.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
  {
    id: 'ibm-ai-agents',
    title: 'Unleashing the Power of AI Agents',
    issuer: 'IBM SkillsBuild',
    date: '11 Desember 2026',
    category: 'AI & Data',
    credentialInfo: 'ALM-COURSE_3825456 • 1 hr 30 mins',
    pdfUrl: '/certificates/ibm-ai-agents.pdf',
    previewUrl: '/certificates/previews/ibm-ai-agents.png',
    originalFileName: 'Completion Certificate _ SkillsBuild.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
  {
    id: 'ibm-data',
    title: 'Getting Started with Data',
    issuer: 'IBM SkillsBuild',
    date: '11 Desember 2026',
    category: 'AI & Data',
    credentialInfo: 'Badge Credly Terverifikasi',
    verifyUrl: 'https://www.credly.com/badges/eca619ae-7edf-4ce3-9064-bfedc8a8ae7c',
    pdfUrl: '/certificates/ibm-data.pdf',
    previewUrl: '/certificates/previews/ibm-data.png',
    originalFileName: 'IBMDesign20261211-20-umf1y1.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
  {
    id: 'ibm-granite',
    title: 'Classifying Data Using IBM Granite',
    issuer: 'IBM SkillsBuild',
    date: '11 Desember 2026',
    category: 'AI & Data',
    credentialInfo: 'ALM-COURSE_4058910 • 1 hr 30 mins',
    pdfUrl: '/certificates/ibm-granite.pdf',
    previewUrl: '/certificates/previews/ibm-granite.png',
    originalFileName: 'Sertifikat.pdf',
    orientation: 'landscape',
    pageCount: 1,
    note: 'Preview ditampilkan lurus agar mudah dibaca; file PDF asli tersedia untuk diunduh atau diputar di viewer.',
  },
  {
    id: 'stekom-dkv-ai',
    title: 'Tren Desain Komunikasi Visual di Era AI: Kreativitas, Teknologi, dan Inovasi',
    issuer: 'Universitas STEKOM (Webinar Nasional)',
    date: '26 September 2025',
    category: 'Webinar Nasional',
    credentialInfo: 'No.8/061058/WB/JTS/09/2025 • Peserta',
    pdfUrl: '/certificates/stekom-dkv-ai.pdf',
    previewUrl: '/certificates/previews/stekom-dkv-ai.png',
    originalFileName: '25-11-03-10-43-25-sertifikat.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
  {
    id: 'nvidia-deep-learning',
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: '12 Agustus 2025',
    category: 'AI & Data',
    credentialInfo: 'ID: _LNoiIe2QdyyGR1Ec56V9w',
    verifyUrl: 'https://learn.nvidia.com/certificates?id=_LNoiIe2QdyyGR1Ec56V9w',
    pdfUrl: '/certificates/nvidia-deep-learning.pdf',
    previewUrl: '/certificates/previews/nvidia-deep-learning.png',
    originalFileName: 'My Learning _ NVIDIA..pdf',
    orientation: 'portrait',
    pageCount: 2,
    note: 'Halaman utama sertifikat ditampilkan pada halaman 1 (dokumen sumber memiliki 2 halaman).',
  },
  {
    id: 'stekom-society-5',
    title: 'Menjadi Desainer Adaptif di Era Society 5.0: Kolaborasi, Empati, dan Teknologi dalam DKV',
    issuer: 'Universitas STEKOM (Webinar Nasional)',
    date: '23 Juli 2025',
    category: 'Webinar Nasional',
    credentialInfo: 'No.6/061058/WB/JTS/07/2025 • Peserta',
    pdfUrl: '/certificates/stekom-society-5.pdf',
    previewUrl: '/certificates/previews/stekom-society-5.png',
    originalFileName: '25-11-03-10-44-14-sertifikat.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
  {
    id: 'stekom-desain-ai',
    title: 'Desain AI dan Estetika: Sinergi Baru dalam Dunia Visual Modern',
    issuer: 'Universitas STEKOM (Webinar Nasional)',
    date: '9 Juli 2025',
    category: 'Webinar Nasional',
    credentialInfo: 'No.3/061058/WB/JTS/07/2025 • Peserta',
    pdfUrl: '/certificates/stekom-desain-ai.pdf',
    previewUrl: '/certificates/previews/stekom-desain-ai.png',
    originalFileName: '25-11-03-10-44-43-sertifikat.pdf',
    orientation: 'landscape',
    pageCount: 1,
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'hima',
    title: 'Himpunan Mahasiswa (HIMA)',
    type: 'Organisasi Kampus',
    description:
      'Terlibat dalam kegiatan organisasi mahasiswa di lingkungan kampus untuk melatih kolaborasi, komunikasi, dan pengembangan diri.',
    accent: 'cyan',
    iconKey: 'hima',
  },
  {
    id: 'panitia-seminar',
    title: 'Panitia Seminar',
    type: 'Kepanitiaan',
    description:
      'Berpartisipasi sebagai panitia dalam pelaksanaan kegiatan seminar, mendukung koordinasi dan kelancaran acara.',
    accent: 'pink',
    iconKey: 'seminar',
  },
  {
    id: 'kegiatan-workshop',
    title: 'Kegiatan Workshop',
    type: 'Pengembangan Kompetensi',
    description:
      'Mengikuti kegiatan workshop sebagai sarana belajar langsung dan memperluas wawasan praktis.',
    accent: 'purple',
    iconKey: 'workshop',
  },
]

export const CONTACTS: ContactItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'nurulfadilaa736@gmail.com',
    href: 'mailto:nurulfadilaa736@gmail.com',
    actionLabel: 'Kirim Email',
    copyValue: 'nurulfadilaa736@gmail.com',
    accent: 'cyan',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '08387779264',
    href: 'https://wa.me/628387779264',
    actionLabel: 'Chat WhatsApp',
    copyValue: '08387779264',
    accent: 'pink',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@zzy.fadila',
    href: 'https://www.instagram.com/zzy.fadila/',
    actionLabel: 'Buka Instagram',
    copyValue: 'zzy.fadila',
    accent: 'purple',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Nurul Fadila',
    href: 'https://www.linkedin.com/search/results/people/?keywords=Nurul%20Fadila',
    actionLabel: 'Cari di LinkedIn',
    copyValue: 'Nurul Fadila',
    accent: 'cyan',
    external: true,
  },
]

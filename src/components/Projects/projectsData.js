/*
  DATA PROYEK
  Jumlah "(05)" di judul dihitung otomatis dari panjang array ini.

  Field:
    id     : string unik
    title  : nama proyek
    type   : jenis proyek
    role   : peran kamu
    year   : tahun (string)
    image  : path gambar preview di /public, atau null untuk placeholder
    alt    : deskripsi gambar untuk pembaca layar
    href   : link tujuan (demo atau detail), atau null jika belum tersedia
*/
export const PROJECTS = [
  {
    id: 'project-01',
    title: 'ReviewLens',
    type: 'Machine Learning / Data Science',
    role: 'Machine Learning Developer',
    year: '2026',
    alt: 'ReviewLens sentiment analysis visualization',
    href: 'https://reviewlensapp.streamlit.app/',
    placeholder: false,
  },
  {
    id: 'project-02',
    title: 'Lembar Sewa E-book',
    type: 'Full-Stack Web (PHP OOP)',
    role: 'Backend Developer · Fitur Perpanjangan Sewa',
    year: '2026',
    alt: 'Lembar, aplikasi sewa e-book dengan fitur perpanjangan masa sewa dan perhitungan biaya otomatis',
    href: 'https://github.com/Rombongan-Wong-Tulus/library-system',
    placeholder: false,
  },
  {
    id: 'project-03',
    title: 'SiLuPa',
    type: 'Web & AI integration',
    role: 'Data Management & Processing',
    year: '2024',
    alt: 'A collaborative rice storage management system evolving from a C++ application into a modern inventory platform with dashboard visualization and AI-powered data insights.',
    href: 'https://github.com/figadafa/SiLuPa',
    placeholder: false,
  },
  {
    id: 'project-04',
    title: 'SIMORG',
    type: 'Desktop Application',
    role: 'Java Developer & Data Persistence',
    year: '2024',
    href: 'https://github.com/akbarrt/simorg-java-inventory',
    alt: 'SIMORG is a desktop application designed to manage and organize data efficiently, providing users with a seamless experience in handling their information.',
    placeholder: false,
  },
  {
    id: 'project-05',
    title: 'Old Web Portofolio',
    type: 'Web Portfolio',
    role: 'Web Developer',
    year: '2026',
    alt: 'Old Web Portfolio showcasing my skills and projects.',
    href: 'https://github.com/figadafa/web-porto',
    placeholder: false,
  },
   {
  id: 'project-07',
  title: 'Lost & Found System',
  type: 'UI/UX Design · Human-Computer Interaction',
  role: 'UI/UX Designer & Researcher (Team)',
  year: '2025',
  image: '/images/lostfound-thumb.png',
  alt: 'Figma UI design for a lost-and-found system, created as a team project in a Human-Computer Interaction course',
  href: 'https://www.figma.com/design/mKgcsTs0720TVGCvRekixp/Lost---Found-UMM?node-id=0-1&t=ZIvK1UsrGgGCMi1m-1X', // ganti dengan link Figma kamu, atau null
  placeholder: false,
},
];
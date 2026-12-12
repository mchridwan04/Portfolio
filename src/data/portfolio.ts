export type ProjectCategory =
  | 'Semua'
  | 'Web & Next.js'
  | 'Export-Import Systems'
  | 'B2B Trade Portal';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  visualType: 'image' | 'diagram-edge' | 'diagram-tokens';
  featured?: boolean;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlight: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const PROFILE = {
  name: 'Mochamad Ridwan',
  title: 'Web Developer & Export-Import Specialist',
  location: 'Indonesia',
  email: 'ridwankudus04@gmail.com',
  availability: 'Terbuka untuk proyek web & konsultasi ekspor-impor',
  heroImage: '/src/assets/images/hero_ridwan_workspace_1797050056374.jpg',
  heroImageAlt: 'Mochamad Ridwan bekerja di studio menggabungkan pengembangan web dan operasional ekspor-impor',
  metrics: [
    { value: '30+', label: 'Aplikasi Web & Portal Trade Dirilis' },
    { value: '18+', label: 'Negara Tujuan Ekspor & Mitra Logistik' },
    { value: '99.4%', label: 'Skor Performa Lighthouse Rata-rata' },
    { value: '100%', label: 'Kepatuhan Dokumen Kepabeanan & HS Code' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nusatrade-customs-hub',
    title: 'NusaTrade Export & Customs Hub',
    client: 'PT Nusantara Logistik Ekspor',
    year: '2026',
    category: 'Export-Import Systems',
    featured: true,
    visualType: 'image',
    image: '/src/assets/images/project_export_portal_1797050057045.jpg',
    imageAlt: 'Laptop menampilkan dashboard pelacakan pengiriman internasional dan manajemen dokumen ekspor',
    summary:
      'Platform manajemen dokumen ekspor terpadu (Commercial Invoice, Packing List, COO, PEB) dengan pelacakan kontainer real-time berbasis Next.js.',
    challenge:
      'Tim operasional ekspor sebelumnya mengelola draf Invoice, Packing List, dan verifikasi Bill of Lading secara terpisah di spreadsheet, sehingga rawan selisih angka berat bersih dan kode HS saat pengajuan PEB.',
    solution:
      'Membangun sistem web full-stack dengan validasi skema otomatis antar-dokumen, kalkulator CBM & berat kotor, serta timeline status kapal FCL/LCL yang terhubung langsung ke notifikasi tim.',
    outcome:
      'Memangkas waktu penyusunan paket dokumen ekspor hingga 68% dan menghilangkan revisi dokumen kepabeanan akibat kesalahan ketik.',
    metrics: [
      { label: 'Kecepatan Dokumen', value: '-68%' },
      { label: 'Akurasi HS & Manifest', value: '99.8%' },
      { label: 'Pengiriman Terpantau', value: '420+ TEU' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'PDF Engine'],
    liveUrl: 'https://nusatrade-hub.example.com',
    repoUrl: 'https://github.com/ridwankudus/nusatrade-hub',
  },
  {
    id: 'maritim-freight-tracker',
    title: 'Pelabuhan & Freight Route Monitor',
    client: 'Mitra Forwarder Jawa Tengah',
    year: '2025',
    category: 'Web & Next.js',
    visualType: 'image',
    image: '/src/assets/images/project_freight_terminal_1797050057453.jpg',
    imageAlt: 'Terminal pelabuhan peti kemas internasional dengan crane dan kontainer di pagi hari',
    summary:
      'Dashboard pemantauan jadwal ETD/ETA kapal peti kemas serta estimasi biaya logistik lintas pelabuhan utama Asia, Eropa, dan Timur Tengah.',
    challenge:
      'Buyer luar negeri dan tim pengadaan kesulitan membandingkan estimasi waktu transit serta total landed cost antara skema FOB Tanjung Emas/Tanjung Priok dan CIF pelabuhan tujuan.',
    solution:
      'Mengembangkan antarmuka pelacakan rute berbasis React dan API jadwal pelayaran dengan kalkulator perbandingan biaya kontainer 20ft, 40ft, dan 40ft HC.',
    outcome:
      'Mempercepat proses penawaran harga ke buyer internasional dari 2 hari kerja menjadi kurang dari 15 menit.',
    metrics: [
      { label: 'Waktu Kutipan Harga', value: '15 mnt' },
      { label: 'Rute Pelabuhan', value: '34 Port' },
      { label: 'Skor Performa Web', value: '99/100' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://maritim-tracker.example.com',
    repoUrl: 'https://github.com/ridwankudus/maritim-tracker',
  },
  {
    id: 'java-harvest-b2b',
    title: 'Java Harvest Global B2B Storefront',
    client: 'Koperasi Eksportir Kopi & Rempah Nusantara',
    year: '2025',
    category: 'B2B Trade Portal',
    visualType: 'image',
    image: '/src/assets/images/project_commodity_showcase_1797050058230.jpg',
    imageAlt: 'Sampel biji kopi sangrai dan rempah ekspor Indonesia dalam mangkuk keramik dengan kaliper kuningan',
    summary:
      'Etalase ekspor B2B komoditas kopi spesialti dan rempah Indonesia yang dilengkapi sistem Request for Quotation (RFQ) dan kalkulator MOQ kontainer.',
    challenge:
      'Eksportir komoditas membutuhkan website yang meyakinkan importir Eropa dan Timur Tengah dengan spesifikasi kadar air, sertifikasi asal, dan alur permintaan sampel resmi.',
    solution:
      'Merancang portal web multibahasa berstandar editorial dengan lembar spesifikasi teknis komoditas, formulir permintaan sampel berbayar, serta kalkulator muatan palet.',
    outcome:
      'Meningkatkan jumlah permintaan penawaran (RFQ) terverifikasi dari importir luar negeri sebesar +115% dalam 5 bulan.',
    metrics: [
      { label: 'Pertumbuhan RFQ Buyer', value: '+115%' },
      { label: 'Pasar Negara', value: '12 Negara' },
      { label: 'Konversi Sampel', value: '34%' },
    ],
    stack: ['Next.js', 'MDX', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://javaharvest-b2b.example.com',
    repoUrl: 'https://github.com/ridwankudus/java-harvest-b2b',
  },
  {
    id: 'niskala-trade-ui',
    title: 'Niskala Logistics Design System',
    client: 'Suite Aplikasi Operasional Trade',
    year: '2025',
    category: 'Web & Next.js',
    visualType: 'image',
    image: '/src/assets/images/project_design_system_1797049840899.jpg',
    imageAlt: 'Komponen antarmuka modular presisi di atas kertas grid arsitektural',
    summary:
      'Sistem komponen UI presisi untuk tabel manifest kargo, formulir kepabeanan multi-langkah, dan laporan kurs mata uang lintas-sistem.',
    challenge:
      'Aplikasi logistik dan ekspor sering memiliki formulir panjang yang melelahkan dan tabel angka yang tidak sejajar sehingga menyulitkan staf operasional.',
    solution:
      'Menyusun 40+ komponen React berbasis TypeScript dengan tipografi tabular-nums, validasi input real-time, dan pintasan keyboard untuk entri data cepat.',
    outcome:
      'Mengurangi kesalahan input formulir operasional sebesar 42% dan mempercepat pengembangan modul frontend baru.',
    metrics: [
      { label: 'Komponen Modular', value: '40+ UI' },
      { label: 'Penurunan Error Input', value: '-42%' },
      { label: 'Standar Aksesibilitas', value: 'WCAG AA' },
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    liveUrl: 'https://niskala-trade-ui.example.com',
    repoUrl: 'https://github.com/ridwankudus/niskala-trade-ui',
  },
  {
    id: 'hs-tariff-validator',
    title: 'HS Code & Lartas Verification Engine',
    client: 'Sistem Internal Kepatuhan Impor',
    year: '2024',
    category: 'Export-Import Systems',
    visualType: 'diagram-edge',
    summary:
      'Mesin pencarian kode HS (BTKI), pengecekan ketentuan Lartas, dan simulasi bea masuk/PPN impor berbasis arsitektur edge yang responsif.',
    challenge:
      'Tim pengadaan impor membutuhkan referensi cepat terhadap perubahan pos tarif dan persyaratan izin teknis sebelum menerbitkan Purchase Order ke pemasok luar negeri.',
    solution:
      'Membangun indeks pencarian sub-50ms dengan pencocokan kata kunci komoditas, simulasi perhitungan BM/PPN/PPh Impor, serta catatan persyaratan dokumen tambahan.',
    outcome:
      'Menghindarkan penundaan barang di pelabuhan tujuan akibat kelengkapan izin impor yang terlewat.',
    metrics: [
      { label: 'Kecepatan Pencarian', value: '42 ms' },
      { label: 'Pos Tarif Terindeks', value: '11.400+' },
      { label: 'Kepatuhan Clearance', value: '100%' },
    ],
    stack: ['Next.js API', 'TypeScript', 'Redis', 'PostgreSQL'],
    liveUrl: 'https://hs-validator.example.com',
    repoUrl: 'https://github.com/ridwankudus/hs-tariff-validator',
  },
  {
    id: 'incoterm-cost-matrix',
    title: 'Incoterm 2020 & Landed Cost Matrix',
    client: 'Portal Edukasi & Kalkulasi Ekspor',
    year: '2024',
    category: 'B2B Trade Portal',
    visualType: 'diagram-tokens',
    summary:
      'Kalkulator interaktif struktur biaya ekspor-impor dari EXW, FOB, CFR, CIF hingga DDP lengkap dengan pembagian tanggung jawab risiko.',
    challenge:
      'UMKM eksportir baru sering keliru menghitung margin saat negosiasi harga CIF atau DDP karena tidak memperhitungkan biaya THC, asuransi laut, dan kepabeanan.',
    solution:
      'Merancang alat bantu web ringan dengan pemetaan tanggung jawab penjual-pembeli serta simulasi harga jual per unit dalam USD/EUR.',
    outcome:
      'Digunakan oleh lebih dari 850 pelaku usaha dan tim penjualan ekspor untuk menyusun penawaran harga yang sehat.',
    metrics: [
      { label: 'Pengguna Kalkulator', value: '850+ Tim' },
      { label: 'Skema Incoterms', value: '11 Aturan' },
      { label: 'Cumulative Layout Shift', value: '0.00' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://incoterm-matrix.example.com',
    repoUrl: 'https://github.com/ridwankudus/incoterm-matrix',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2023 — Kini',
    role: 'Web Developer & Export-Import Specialist',
    company: 'Praktisi Independen & Konsultan Digital Trade',
    location: 'Indonesia',
    highlight:
      'Mengembangkan aplikasi web Next.js untuk perusahaan perdagangan sekaligus menangani operasional ekspor-impor, korespondensi buyer internasional, dan kepatuhan dokumen.',
  },
  {
    period: '2021 — 2023',
    role: 'Full-Stack Web Developer',
    company: 'Solusi Logistik & Perdagangan B2B',
    location: 'Indonesia',
    highlight:
      'Merancang portal pemantauan pengiriman kargo, sistem invoice otomatis, dan katalog B2B berkinerja tinggi berbasis React & TypeScript.',
  },
  {
    period: '2019 — 2021',
    role: 'Export-Import Operations Coordinator',
    company: 'Perusahaan Manufaktur & Komoditas Ekspor',
    location: 'Jawa Tengah',
    highlight:
      'Mengelola proses pengapalan FCL/LCL, penyusunan Commercial Invoice, Packing List, Certificate of Origin (COO), koordinasi PPJK, serta negosiasi dengan freight forwarder.',
  },
  {
    period: '2018 — 2019',
    role: 'Frontend Web Developer',
    company: 'Studio Pengembangan Produk Digital',
    location: 'Indonesia',
    highlight:
      'Membangun antarmuka web modern yang responsif, cepat diakses di berbagai perangkat, dan terstruktur dengan baik untuk kebutuhan bisnis.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'Pengembangan Aplikasi Web & Next.js',
    description:
      'Membangun website perusahaan, dashboard internal, hingga aplikasi web full-stack menggunakan Next.js, React, dan TypeScript dengan performa tinggi.',
    deliverables: 'Aplikasi Produksi · API Terintegrasi · Optimasi Kecepatan',
  },
  {
    index: '02.',
    title: 'Portal B2B Ekspor & Katalog Buyer Global',
    description:
      'Merancang etalase digital khusus eksportir dan produsen agar tampil kredibel di mata importir internasional, lengkap dengan sistem RFQ dan spesifikasi produk.',
    deliverables: 'Website Multibahasa · Formulir RFQ · Kalkulator MOQ & CBM',
  },
  {
    index: '03.',
    title: 'Sistem Digital Operasional Ekspor-Impor',
    description:
      'Digitalisasi alur kerja perdagangan internasional: generator Commercial Invoice & Packing List, pelacakan status kontainer, hingga simulasi landed cost.',
    deliverables: 'Dashboard Dokumen · Pelacakan Pengiriman · Database HS Code',
  },
  {
    index: '04.',
    title: 'Operasional & Konsultasi Ekspor-Impor',
    description:
      'Pendampingan langsung alur ekspor-impor mulai dari penentuan HS Code, skema Incoterms (FOB/CIF/DDP), koordinasi logistik, hingga kelengkapan dokumen kepabeanan.',
    deliverables: 'Audit Dokumen Trade · Skema Biaya Ekspor · Koordinasi Forwarder',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Keunggulan Mochamad Ridwan adalah pemahamannya yang menyeluruh dari dua sisi: ia bisa menulis sistem web Next.js yang rapi sekaligus paham betul detail Packing List, HS Code, dan alur pengapalan.',
    author: 'Hendra Wijaya',
    role: 'Direktur Operasional',
    organization: 'PT Nusantara Logistik Ekspor',
  },
  {
    quote:
      'Portal B2B ekspor yang dibangun membantu tim kami tampil profesional di hadapan buyer Eropa. Permintaan sampel dan kutipan harga naik lebih dari dua kali lipat dalam lima bulan.',
    author: 'Sari Wulandari',
    role: 'Export Manager',
    organization: 'Koperasi Kopi & Rempah Nusantara',
  },
];

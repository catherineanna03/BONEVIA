export const BONEVIA_ASSETS = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_12.51.21_1977f5d9.jpeg',
  mascots: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_12.51.20_145b097e.jpeg',
  product: '/assets/aistudio/Bonevia_Organic_Fertilizer_Product_Shot__1__298ea85e.png',
};

export const BONEVIA_CONTACT = {
  whatsappNumber: '000000000000',
  whatsappDisplay: '+00 XXX-XXXX-XXXX (Mockup)',
  email: 'halo@bonevia.example',
  instagram: '@bonevia.id',
  tiktok: '@bonevia.official',
  shopee: 'Shopee: BONEVIA Official Store',
  facebook: 'BONEVIA Pertanian Berkelanjutan',
  address: 'Sentra Produksi & Riset Agronomi BONEVIA, Surabaya, Jawa Timur',
  hours: 'Senin – Sabtu, 08.00 – 17.00 WIB',
};

export interface PricingTier {
  id: 'b2c' | 'b2b';
  label: string;
  segment: string;
  pricePerKg: number;
  minKg: number;
  recommendedKg: number[];
  description: string;
  perks: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'b2c',
    label: 'Eceran (B2C)',
    segment: 'Urban Farming, Kebun Rumah & Hobi Tanaman',
    pricePerKg: 36000,
    minKg: 1,
    recommendedKg: [1, 2, 3, 5],
    description:
      'Kemasan pouch praktis 1 kg lengkap dengan segel ulang dan QR Code panduan dosis instan untuk perawatan tanaman harian.',
    perks: [
      'Kemasan pouch 1 kg tahan lembab dengan zipper',
      'Akses penuh QR Scan & Learn di setiap kemasan',
      'Konsultasi dosis gratis via WhatsApp agronomi',
    ],
  },
  {
    id: 'b2b',
    label: 'Grosir (B2B)',
    segment: 'Toko Pertanian, Distributor, Reseller & Poktan / Gapoktan',
    pricePerKg: 32000,
    minKg: 10,
    recommendedKg: [10, 25, 50, 100],
    description:
      'Harga khusus mitra distribusi, kelompok tani, usaha pembibitan, dan reseller dengan dukungan stok berkelanjutan.',
    perks: [
      'Hemat Rp4.000/kg dibanding harga eceran reguler',
      'Program loyalitas diskon ulang, bundling & referral',
      'Dukungan materi edukasi dan hasil uji laboratorium',
    ],
  },
];

export interface KaryaPillar {
  letter: string;
  title: string;
  summary: string;
  detail: string;
}

export const KARYA_PILLARS: KaryaPillar[] = [
  {
    letter: 'K',
    title: 'Kelola Limbah',
    summary: 'Mengubah limbah tulang ayam menjadi nutrisi pertanian bernilai guna.',
    detail:
      'Bekerja sama dengan Rumah Potong Ayam (RPA) mitra untuk menampung tulang ayam sisa konsumsi agar tidak mencemari lingkungan dan terkelola secara sirkular.',
  },
  {
    letter: 'A',
    title: 'Andal Mineral',
    summary: 'Sumber kalsium (Ca) dan fosfor (P) organik pelepasan bertahap.',
    detail:
      'Tepung tulang ayam kaya akan mineral kalsium untuk memperkuat dinding sel dan batang tanaman, serta fosfor untuk merangsang perakaran, pembungaan, dan pembuahan.',
  },
  {
    letter: 'R',
    title: 'Ramah Lingkungan',
    summary: 'Mendukung pertanian berkelanjutan tanpa residu kimia keras.',
    detail:
      'Menjaga ekosistem mikroba tanah tetap hidup, membantu menetralkan keasaman media tanam secara alami, serta aman digunakan di lingkungan pekarangan rumah.',
  },
  {
    letter: 'Y',
    title: 'Yakin Teruji',
    summary: 'Melalui proses sanitasi termal dan pengujian laboratorium kualitas.',
    detail:
      'Setiap batch produksi menjalani pengeringan higienis, penggilingan serbuk halus, penyaringan merata, dan pemeriksaan mutu bersama laboratorium pertanian.',
  },
  {
    letter: 'A',
    title: 'Akses Digital',
    summary: 'Terhubung langsung ke panduan dosis melalui QR Code pada kemasan.',
    detail:
      'Setiap kemasan dilengkapi QR Code Scan & Learn yang membuka panduan dosis interaktif, cara penyimpanan, dan konsultasi WhatsApp tanpa instalasi aplikasi.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PRODUCTION_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Kemitraan Pengumpulan Limbah RPA',
    description:
      'Tulang ayam segar dikumpulkan secara terjadwal dari Rumah Potong Ayam mitra dan dipisahkan dari residu non-tulang.',
  },
  {
    step: '02',
    title: 'Sanitasi Termal & Pengeringan Higienis',
    description:
      'Bahan baku dicuci, disterilisasi dengan suhu terkontrol untuk menghilangkan patogen serta bau, lalu dikeringkan hingga kadar air rendah.',
  },
  {
    step: '03',
    title: 'Penggilingan Halus & Pengayakan',
    description:
      'Tulang kering digiling menjadi partikel tepung lembut agar mineral Kalsium dan Fosfor lebih cepat menyatu dengan tanah.',
  },
  {
    step: '04',
    title: 'Quality Control & Pengemasan QR Digital',
    description:
      'Ditimbang presisi (1 kg), diuji kualitasnya sesuai SOP laboratorium, lalu disegel dalam pouch bertanda QR Scan & Learn.',
  },
];

export interface MascotCharacter {
  id: string;
  name: string;
  tagline: string;
  role: string;
  focus: string;
}

export const MASCOT_CHARACTERS: MascotCharacter[] = [
  {
    id: 'semangat',
    name: 'Si Semangat',
    tagline: 'Selalu memberi energi untuk pertanian lebih hijau!',
    role: 'Energi & Produktivitas Panen',
    focus: 'Mengajak petani dan pekebun memulai budidaya organik dengan dosis tepat sejak awal tanam.',
  },
  {
    id: 'peneliti',
    name: 'Si Peneliti',
    tagline: 'Terus berinovasi untuk solusi pertanian berkelanjutan.',
    role: 'Uji Laboratorium & Formulasi Ca-P',
    focus: 'Memastikan kadar Kalsium dan Fosfor BONEVIA tetap stabil, aman, dan tervalidasi uji mutu.',
  },
  {
    id: 'petani',
    name: 'Si Petani',
    tagline: 'Menumbuhkan harapan untuk masa depan pertanian.',
    role: 'Pendamping Lapangan & Poktan',
    focus: 'Hadir mendampingi kelompok tani (Poktan/Gapoktan) dan usaha pembibitan di seluruh wilayah.',
  },
  {
    id: 'pelindung',
    name: 'Si Pelindung',
    tagline: 'Menjaga lingkungan dengan mengurangi limbah organik.',
    role: 'Ekonomi Sirkular & Kelestarian Tanah',
    focus: 'Mengawal pengolahan limbah tulang ayam agar kembali menyehatkan tanah tanpa pencemaran.',
  },
  {
    id: 'sahabat',
    name: 'Si Sahabat',
    tagline: 'Bersama BONEVIA, untuk pertanian yang lebih baik!',
    role: 'Komunitas BONEVIA Growers',
    focus: 'Menghubungkan sesama pekebun rumahan dan petani untuk saling berbagi hasil panen dan tips.',
  },
];

export interface CropPreset {
  id: string;
  name: string;
  category: string;
  gramsPerPlant: number;
  gramsPerSqm: number;
  intervalDays: number;
  applicationTip: string;
  phaseNote: {
    awal: string;
    vegetatif: string;
    generatif: string;
  };
}

export const CROP_PRESETS: CropPreset[] = [
  {
    id: 'sayuran-daun',
    name: 'Sayuran Daun (Sawi, Kangkung, Bayam, Selada)',
    category: 'Hortikultura Daun',
    gramsPerPlant: 12,
    gramsPerSqm: 85,
    intervalDays: 14,
    applicationTip: 'Taburkan melingkar 4–5 cm dari pangkal batang lalu aduk tipis dengan lapisan tanah atas dan siram.',
    phaseNote: {
      awal: 'Campurkan langsung ke media tanam 3–5 hari sebelum pindah tanam.',
      vegetatif: 'Aplikasikan setiap 2 minggu untuk memperkuat batang dan ketahanan daun.',
      generatif: 'Pertahankan dosis ringan bila ditujukan untuk produksi benih.',
    },
  },
  {
    id: 'tanaman-buah',
    name: 'Tanaman Buah & Sayur Buah (Cabai, Tomat, Terong, Melon)',
    category: 'Hortikultura Buah',
    gramsPerPlant: 25,
    gramsPerSqm: 120,
    intervalDays: 14,
    applicationTip: 'Benamkan pada alur dangkal di sekitar zona perakaran (tajuk daun terluar) sebelum penyiraman.',
    phaseNote: {
      awal: 'Dosis dasar di lubang tanam membantu pembentukan akar serabut yang kuat.',
      vegetatif: 'Memperkokoh percabangan agar siap menopang bobot buah.',
      generatif: 'Fosfor dan kalsium menekan kerontokan bunga serta mencegah busuk ujung buah.',
    },
  },
  {
    id: 'tanaman-hias',
    name: 'Tanaman Hias & Kebun Rumah (Monstera, Mawar, Bougenville)',
    category: 'Urban Farming',
    gramsPerPlant: 15,
    gramsPerSqm: 90,
    intervalDays: 21,
    applicationTip: 'Tabur merata di permukaan media pot bagian tepi, tutup tipis kompos atau sekam, lalu siram secukupnya.',
    phaseNote: {
      awal: 'Campur 1–2 sendok makan per pot diameter 20–25 cm saat repotting.',
      vegetatif: 'Mendukung pertumbuhan tunas baru dan struktur tangkai yang kokoh.',
      generatif: 'Merangsang pembungaan lebih serempak dengan warna bunga lebih cerah.',
    },
  },
  {
    id: 'pembibitan',
    name: 'Pembibitan & Semai (Polybag Bibit Buah / Kayu / Sayur)',
    category: 'Nursery & Pembibitan',
    gramsPerPlant: 8,
    gramsPerSqm: 70,
    intervalDays: 21,
    applicationTip: 'Aduk merata bersama campuran tanah gembur dan kompos (2:1) sebelum dimasukkan ke polybag semai.',
    phaseNote: {
      awal: 'Ideal sebagai nutrisi awal media semai agar akar tunggang dan lateral cepat terbentuk.',
      vegetatif: 'Tambahkan taburan tipis di tepi polybag pada minggu ke-3 pasca tumbuh.',
      generatif: 'Fokuskan pada perkuatan perakaran sebelum bibit dipindah ke lahan.',
    },
  },
  {
    id: 'padi-palawija',
    name: 'Padi, Jagung & Palawija',
    category: 'Tanaman Pangan',
    gramsPerPlant: 18,
    gramsPerSqm: 100,
    intervalDays: 30,
    applicationTip: 'Sebarkan merata pada larikan atau bedengan saat pengolahan tanah dasar dan susulan fase anakan/berbunga.',
    phaseNote: {
      awal: 'Berikan saat olah tanah akhir agar mineral Ca-P tersedia sejak fase perkecambahan.',
      vegetatif: 'Memperkuat anakan dan batang agar tidak mudah rebah oleh angin.',
      generatif: 'Mendukung pengisian bulir dan tongkol lebih padat dan bernas.',
    },
  },
];

export interface CareGuideItem {
  title: string;
  detail: string;
}

export const STORAGE_GUIDELINES: CareGuideItem[] = [
  {
    title: 'Tutup Rapat Kemasan Setelah Dipakai',
    detail: 'Pastikan segel pouch tertutup rapat atau pindahkan ke wadah kedap udara agar serbuk tidak menggumpal oleh uap air.',
  },
  {
    title: 'Simpan di Tempat Kering & Teduh',
    detail: 'Hindari paparan sinar matahari langsung dan lantai lembab. Suhu ruang sejuk menjaga stabilitas mineral alami.',
  },
  {
    title: 'Jauhkan dari Jangkauan Anak & Hewan Peliharaan',
    detail: 'Meski berbahan dasar alami tulang ayam, simpan di rak penyimpanan perlengkapan kebun bersama alat berkebun lainnya.',
  },
  {
    title: 'Gunakan Sendok Takar Bersih & Kering',
    detail: 'Hindari mengambil serbuk dengan sendok basah agar sisa pupuk di dalam kemasan tetap awet hingga 24 bulan.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const PLANT_CARE_FAQS: FaqItem[] = [
  {
    question: 'Apa fungsi utama Kalsium (Ca) dan Fosfor (P) pada BONEVIA bagi tanaman?',
    answer:
      'Fosfor (P) berperan penting mempercepat pertumbuhan akar muda, pembentukan bunga, serta pematangan buah dan biji. Sementara Kalsium (Ca) memperkuat struktur dinding sel, memperkokoh batang, dan mencegah masalah kerontokan bunga maupun busuk ujung buah pada tomat dan cabai.',
  },
  {
    question: 'Apakah pupuk BONEVIA berbau menyengat atau mengundang lalat?',
    answer:
      'Tidak. Tulang ayam melewati proses pembersihan, sterilisasi panas, dan pengeringan menyeluruh sebelum digiling halus. Hasilnya berupa serbuk kering beraroma ringan alami sehingga nyaman digunakan untuk kebun rumah tangga maupun urban farming.',
  },
  {
    question: 'Bolehkah BONEVIA dicampur dengan pupuk kompos atau pupuk kandang?',
    answer:
      'Sangat disarankan. BONEVIA kaya akan Ca dan P, sehingga memadukannya dengan kompos atau pupuk organik kaya Nitrogen (N) akan menghasilkan profil hara yang lebih lengkap dan menjaga aktivitas mikroba tanah tetap optimal.',
  },
  {
    question: 'Berapa lama efek BONEVIA terlihat pada tanaman?',
    answer:
      'Sebagai pupuk organik pelepas lambat (slow-release), mineral bekerja bertahap mengikuti aktivitas mikroba tanah. Penguatan akar dan tunas biasanya terlihat dalam 14–21 hari, dengan daya tahan nutrisi bertahan lebih lama dibanding pupuk sintetis.',
  },
  {
    question: 'Bagaimana ketentuan pembelian Grosir (B2B) dan Eceran (B2C)?',
    answer:
      'Pembelian Eceran (B2C) dibanderol Rp36.000/kg mulai dari 1 kg. Pembelian Grosir (B2B) seharga Rp32.000/kg berlaku mulai minimal 10 kg untuk toko pertanian, reseller, kelompok tani (Poktan/Gapoktan), maupun usaha pembibitan.',
  },
];

export interface GrowerStory {
  id: string;
  name: string;
  role: string;
  organization: string;
  city: string;
  segment: 'Urban Farming' | 'Petani & Poktan' | 'Pembibitan';
  crop: string;
  duration: string;
  before: string;
  outcome: string;
  quote: string;
}

export const INITIAL_GROWER_STORIES: GrowerStory[] = [
  {
    id: 'grower-1',
    name: 'Hendra Wijaya',
    role: 'Ketua Kelompok Tani',
    organization: 'Poktan Tani Makmur',
    city: 'Malang, Jawa Timur',
    segment: 'Petani & Poktan',
    crop: 'Cabai Rawit & Tomat (Lahan 1.200 m²)',
    duration: '2 Musim Tanam',
    before: 'Bunga cabai sering rontok saat peralihan musim dan ujung buah tomat mudah busuk.',
    outcome: 'Kerontokan bunga berkurang drastis dan bobot panen meningkat sekitar 22% dibanding musim sebelumnya.',
    quote:
      'Sejak kami campurkan tepung tulang BONEVIA saat olah bedengan dan fase pembungaan, batang cabai lebih kokoh dan buah tomat jauh lebih padat.',
  },
  {
    id: 'grower-2',
    name: 'Nadia Kusuma',
    role: 'Penggiat Urban Farming',
    organization: 'Kebun Atap Rungkut',
    city: 'Surabaya, Jawa Timur',
    segment: 'Urban Farming',
    crop: 'Selada, Pakcoy & Lemon Cui (45 Pot)',
    duration: '4 Bulan Pemakaian',
    before: 'Media tanam pot cepat memadat dan pertumbuhan akar tanaman buah dalam pot lambat.',
    outcome: 'Tunas baru muncul lebih serempak dalam 2 minggu dan tidak ada bau menyengat di area teras rumah.',
    quote:
      'QR Code di kemasan langsung mengarahkan saya ke kalkulator dosis. Untuk pemula kebun atap seperti saya, takaran gram per potnya sangat membantu.',
  },
  {
    id: 'grower-3',
    name: 'Sutrisno Pratama',
    role: 'Pengelola Usaha Pembibitan',
    organization: 'CV Bibit Nusantara',
    city: 'Kediri, Jawa Timur',
    segment: 'Pembibitan',
    crop: 'Bibit Alpukat, Durian & Sayur Polybag',
    duration: '6 Bulan Pemakaian',
    before: 'Akar bibit di polybag sering rapuh saat dipindah tanam ke lahan terbuka.',
    outcome: 'Perakaran serabut lebih padat menggenggam media sehingga tingkat keberhasilan pindah tanam mencapai 96%.',
    quote:
      'Paket grosir Rp32.000/kg sangat efisien untuk stok nursery kami. Campuran tanah semai jadi jauh lebih subur secara berkelanjutan.',
  },
];

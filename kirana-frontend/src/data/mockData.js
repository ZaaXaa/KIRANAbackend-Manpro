export const CATEGORIES = [
  'Semua',
  'Budaya & Seni',
  'Festival Kuliner',
  'Musik & Konser',
  'Wisata Alam',
  'Olahraga',
  'Edukasi & UMKM',
];

export const VENUES = [
  {
    id: 1,
    name: 'Alun-Alun Kabupaten ABC',
    address: 'Jl. Merdeka No. 1, Pusat Kota',
    capacity: 5000,
    type: 'Ruang Terbuka',
    facilities: ['Panggung Utama', 'Parkir Luas', 'Area Kuliner', 'Toilet Umum'],
  },
  {
    id: 2,
    name: 'Gedung Kesenian Nusantara',
    address: 'Jl. Diponegoro No. 24, Kecamatan Kota',
    capacity: 800,
    type: 'Indoor',
    facilities: ['AC', 'Sound System', 'Tribun', 'Ruang Ganti'],
  },
  {
    id: 3,
    name: 'Pantai Harapan Indah',
    address: 'Kawasan Wisata Pesisir Km. 12',
    capacity: 3000,
    type: 'Outdoor',
    facilities: ['Gazebo', 'Area Camping', 'Pos Medis', 'Area Parkir'],
  },
  {
    id: 4,
    name: 'Pusat Konvensi & UMKM ABC',
    address: 'Jl. Pemuda No. 88, Kawasan Niaga',
    capacity: 1500,
    type: 'Indoor',
    facilities: ['Booth Pameran', 'Wi-Fi', 'Ruang Seminar', 'Mushola'],
  },
];

export const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Festival Budaya & Tari Nusantara 2027',
    category: 'Budaya & Seni',
    date: '2027-04-12',
    time: '09:00 - 21:00 WIB',
    location: 'Alun-Alun Kabupaten ABC',
    venueId: 1,
    price: 0,
    quota: 500,
    registered: 342,
    organizer: 'Dinas Kebudayaan & Pariwisata',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80',
    description:
      'Perayaan tahunan seni tari tradisional, parade kostum daerah, dan pertunjukan musik etnik dari seluruh penjuru Kabupaten ABC. Cocok untuk keluarga dan wisatawan.',
    highlights: ['Parade 20 sanggar tari daerah', 'Workshop batik gratis', 'Pentas malam kolosal'],
    tags: ['budaya', 'tari', 'keluarga', 'gratis'],
  },
  {
    id: 2,
    title: 'Jelajah Kuliner Pesisir & Kopi Lokal',
    category: 'Festival Kuliner',
    date: '2027-04-18',
    time: '15:00 - 22:00 WIB',
    location: 'Pantai Harapan Indah',
    venueId: 3,
    price: 25000,
    quota: 400,
    registered: 289,
    organizer: 'Komunitas Kuliner ABC',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    description:
      'Nikmati lebih dari 60 tenant makanan khas pesisir, racikan kopi lokal dari petani Kabupaten ABC, serta live acoustic di tepi pantai menjelang senja.',
    highlights: ['60+ booth kuliner autentik', 'Sesi cupping kopi lokal', 'Live acoustic sunset'],
    tags: ['kuliner', 'kopi', 'pantai', 'senja'],
  },
  {
    id: 3,
    title: 'Konser Senandung Malam di Gedung Kesenian',
    category: 'Musik & Konser',
    date: '2027-05-03',
    time: '19:00 - 22:30 WIB',
    location: 'Gedung Kesenian Nusantara',
    venueId: 2,
    price: 75000,
    quota: 350,
    registered: 310,
    organizer: 'ABC Creative Sound',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80',
    description:
      'Pertunjukan musik akustik dan orkestra modern yang memadukan instrumen tradisional dengan aransemen kontemporer bersama musisi lokal berbakat.',
    highlights: ['Kolaborasi orkestra & gamelan', 'Tata akustik indoor premium', 'Meet & greet musisi'],
    tags: ['musik', 'konser', 'akustik', 'indoor'],
  },
  {
    id: 4,
    title: 'ABC Fun Run & Eco Trail 10K',
    category: 'Olahraga',
    date: '2027-05-16',
    time: '06:00 - 11:00 WIB',
    location: 'Alun-Alun Kabupaten ABC',
    venueId: 1,
    price: 100000,
    quota: 600,
    registered: 428,
    organizer: 'Komunitas Lari ABC',
    image: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1000&q=80',
    description:
      'Ajang lari santai dan lintas alam 10K melewati rute ikonik kota dan perbukitan hijau. Termasuk jersey, medali finisher, dan aksi bersih lingkungan.',
    highlights: ['Kategori 5K & 10K', 'Medali finisher eksklusif', 'Refreshment & pos medis lengkap'],
    tags: ['lari', 'olahraga', 'sehat', 'outdoor'],
  },
  {
    id: 5,
    title: 'Pameran Ekonomi Kreatif & Workshop UMKM',
    category: 'Edukasi & UMKM',
    date: '2027-05-24',
    time: '09:00 - 17:00 WIB',
    location: 'Pusat Konvensi & UMKM ABC',
    venueId: 4,
    price: 0,
    quota: 300,
    registered: 176,
    organizer: 'Dinas Koperasi & UMKM',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    description:
      'Pameran produk kreatif lokal dilengkapi seminar pemasaran digital, fotografi produk, dan pendampingan perizinan usaha bagi pelaku UMKM Kabupaten ABC.',
    highlights: ['Sertifikat peserta', 'Klinik bisnis 1-on-1', 'Bazaar produk unggulan'],
    tags: ['umkm', 'edukasi', 'workshop', 'gratis'],
  },
  {
    id: 6,
    title: 'Kemah Wisata & Pengamatan Bintang Bukit Asri',
    category: 'Wisata Alam',
    date: '2027-06-05',
    time: '14:00 - 09:00 WIB',
    location: 'Pantai Harapan Indah',
    venueId: 3,
    price: 50000,
    quota: 150,
    registered: 98,
    organizer: 'Komunitas Pecinta Alam ABC',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80',
    description:
      'Pengalaman berkemah di alam terbuka dengan sesi edukasi astronomi sederhana, api unggun bersama, dan jalan pagi menyusuri kawasan wisata pesisir.',
    highlights: ['Teleskop pengamatan bintang', 'Api unggun & sarapan lokal', 'Pemandu berpengalaman'],
    tags: ['alam', 'camping', 'wisata', 'bintang'],
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Pendaftaran Festival Budaya Dibuka',
    message: 'Kuota tersisa 158 tiket gratis untuk Festival Budaya & Tari Nusantara 2027.',
    time: '2 jam lalu',
    read: false,
  },
  {
    id: 2,
    title: 'Pengingat Check-in QR Code',
    message: 'Siapkan QR Code e-tiket Anda pada aplikasi KIRANA saat tiba di lokasi event.',
    time: '1 hari lalu',
    read: false,
  },
  {
    id: 3,
    title: 'Rekomendasi Event Baru',
    message: 'Ada 2 event baru sesuai minat Budaya & Kuliner di Kabupaten ABC.',
    time: '3 hari lalu',
    read: true,
  },
];

export const MOCK_CLUSTERS = [
  {
    id: 'cluster-a',
    name: 'Antusias Budaya & Keluarga',
    share: 38,
    count: 625,
    color: 'bg-brand-500',
    description: 'Peserta dominan memilih event gratis, ruang terbuka, dan kategori Budaya & Seni.',
    topCategory: 'Budaya & Seni',
  },
  {
    id: 'cluster-b',
    name: 'Pencinta Kuliner & Hiburan',
    share: 34,
    count: 558,
    color: 'bg-accent-500',
    description: 'Tertarik pada Festival Kuliner, Musik & Konser dengan jadwal sore hingga malam.',
    topCategory: 'Festival Kuliner',
  },
  {
    id: 'cluster-c',
    name: 'Aktif, Olahraga & Alam',
    share: 28,
    count: 460,
    color: 'bg-emerald-500',
    description: 'Memilih kegiatan pagi/akhir pekan seperti Fun Run dan Wisata Alam.',
    topCategory: 'Olahraga',
  },
];

export function formatRupiah(amount) {
  if (!amount || amount === 0) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDateID(dateStr) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

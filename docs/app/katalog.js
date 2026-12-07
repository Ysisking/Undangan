/* =====================================================================
   Katalog template: satu daftar yang dipakai etalase dan editor.
   - key      : nama folder di klasik/ atau 'studio-<preset>' untuk template susun bebas
   - kat      : kategori (lihat KATALOG.kategori)
   - demo     : alamat contoh, relatif terhadap akar situs
   - gambar   : gambar pratinjau, relatif terhadap akar situs
   Urutan di sini adalah urutan tampil.
   ===================================================================== */
(function () {
  'use strict';
  // Naikkan setiap kali gambar pratinjau dibuat ulang, supaya peramban tidak memakai gambar lama.
  const VERSI = '20261207b';
  const klasik = (key, nama, kat, slogan, ket, fitur) => ({ key, nama, kat, slogan, ket, fitur, jenis: 'desain', demo: `klasik/${key}/`, gambar: `klasik/pratinjau/${key}.jpg?v=${VERSI}`, gulir: `klasik/pratinjau/gulir/${key}.webp?v=${VERSI}` });
  const studio = (preset, nama, kat, slogan, ket) => ({ key: 'studio-' + preset, nama, kat: kat.concat('bebas'), slogan, ket, fitur: ['Bagian bisa ditambah, dihapus, dan diurutkan', 'Bentuk bingkai foto dan ornamen bisa dipilih', 'Warna dan huruf bebas diganti', 'RSVP, ucapan, amplop digital'], jenis: 'bebas', demo: `?u=contoh&t=${preset}`, gambar: `klasik/pratinjau/studio-${preset}.jpg?v=${VERSI}`, gulir: `klasik/pratinjau/gulir/studio-${preset}.webp?v=${VERSI}` });

  window.KATALOG = {
    kategori: [
      { id: 'semua', nama: 'Semua' },
      { id: 'adat', nama: 'Adat Nusantara' },
      { id: 'islami', nama: 'Islami' },
      { id: 'elegan', nama: 'Elegan' },
      { id: 'kreatif', nama: 'Kreatif' },
      { id: 'bebas', nama: 'Susun bebas' },
    ],
    template: [
      klasik('11-wayang', 'Pagelaran', ['adat', 'kreatif'], 'Pertunjukan wayang kulit Jawa',
        'Kelir jingga disinari blencong dari belakang. Siluet wayang berukir Arjuna dan Sumbadra bergerak seperti dimainkan dalang, mengapit gunungan yang berpijar.',
        ['Foto wayang kulit asli', 'Selingan gara-gara & perang kembang beranimasi', 'Weton dihitung otomatis', 'Hitung mundur di bilah saron yang bisa ditabuh', 'Rangkaian upacara adat beserta maknanya', 'Aksara Jawa dan iringan bernuansa gamelan']),
      klasik('7-zamrud', 'Zamrud', ['elegan', 'islami'], 'Hijau zamrud dan emas',
        'Monogram berbingkai laurel, lencana ikon acara, kalender, susunan acara, dan pemutar musik di dok bawah.',
        ['Monogram laurel', 'Kalender dan susunan acara', 'Dress code dengan contoh warna', 'QRIS dan amplop digital', 'Dok navigasi dengan pemutar musik']),
      klasik('10-kabar', 'Kabar Bahagia', ['kreatif'], 'Koran edisi khusus pernikahan',
        'Koran terlipat yang membentang, label pelanggan bernama tamu, ticker hitung mundur, dan rubrik-rubrik koran.',
        ['Sampul koran terlipat', 'Ticker berjalan berisi hitung mundur', 'Kuis seberapa kenal tamu dengan mempelai', 'Surat Pembaca untuk RSVP', 'Iklan Baris untuk amplop digital']),
      klasik('8-lintas', 'Lintas', ['kreatif', 'elegan'], 'Tiket perjalanan menuju pelaminan',
        'Boarding pass yang tersobek saat dibuka, paspor mempelai, tiket acara, rute kisah, dan label bagasi.',
        ['Boarding pass bernama tamu', 'Paspor mempelai', 'Tiket acara dengan barcode', 'Rute kisah cinta', 'Kalender keberangkatan']),
      klasik('9-gonjong', 'Gonjong', ['adat'], 'Adat Minang, marun dan emas',
        'Rumah gadang bergonjong, rangkaian bunga marun, pita nama, dan motif songket emas.',
        ['Rumah gadang bergonjong', 'Rangkaian bunga marun', 'Pita nama mempelai', 'Motif songket emas', 'Dok navigasi dengan musik']),
      klasik('1-sekar-jagad', 'Sekar Jagad', ['adat', 'elegan'], 'Adat Jawa, pintu gebyok',
        'Pintu gebyok terbuka saat undangan dibuka, batik kawung, gunungan, dan sogan cokelat keemasan.',
        ['Pintu gebyok yang terbuka', 'Batik kawung', 'Paribasan Jawa', 'Hitung mundur', 'RSVP dan amplop digital']),
      klasik('4-mihrab', 'Mihrab', ['islami', 'elegan'], 'Lengkung mihrab hijau dan emas',
        'Tamu masuk lewat lengkung mihrab; pola bintang, kaligrafi basmalah, dan tanggal Hijriah.',
        ['Lengkung mihrab sebagai pintu masuk', 'Tanggal Masehi dan Hijriah', 'Ayat dalam huruf Arab', 'Pola bintang delapan', 'RSVP dan amplop digital']),
      klasik('5-rasi', 'Rasi', ['kreatif', 'elegan'], 'Zamrud malam & mawar',
        'Hijau zamrud berselang kertas greige bertepi sobek, rangkaian mawar zamrud dan putih asli, judul serif besar, dan foto bulan sesuai fase hari pernikahan.',
        ['Rangkaian mawar foto asli', 'Kertas bertepi sobek', 'Fase bulan sesuai tanggal acara', 'Susunan acara dengan jam besar', 'Palet dress code', 'RSVP dan amplop digital']),
      klasik('3-surat-kebun', 'Surat Kebun', ['elegan'], 'Editorial hitam-putih',
        'Gaya majalah monokrom: foto hitam-putih penuh, nama huruf tinggi yang tipis, teks tegak di samping foto, dan segel lilin merah asli untuk membuka undangan.',
        ['Semua foto otomatis hitam-putih', 'Segel lilin asli', 'Hitung mundur angka besar', 'Lokasi dengan foto bulat', 'Dress code dan susunan acara', 'RSVP dan amplop digital']),
      klasik('2-rol-film', 'Rol Film', ['kreatif'], 'Analog, tiket bioskop kuning',
        'Hitung mundur proyektor, tiket bioskop, bingkai film, dan polaroid yang bisa digeser.',
        ['Tiket bioskop bernama tamu', 'Hitung mundur proyektor', 'Bingkai film dan lembar kontak', 'Polaroid yang bisa digeser', 'RSVP dan amplop digital']),
      klasik('6-dusty-rose', 'Dusty Rose', ['elegan'], 'Taman malam, mawar putih',
        'Taman malam dengan rangkaian mawar putih asli, kartu gading berbingkai ukir, kertas sobek, dan kalender bulan pernikahan.',
        ['Rangkaian mawar foto asli', 'Kartu gading berbingkai ukir', 'Kalender dengan tanda hati', 'Susunan acara dan dress code', 'RSVP dan amplop digital']),
      studio('dusty-rose', 'Mawar Lapang', ['elegan'], 'Dusty rose, susun sendiri', 'Mawar pudar, foto oval dan lengkung. Semua bagian bisa disusun ulang.'),
      studio('ivory', 'Ivory Minimal', ['elegan'], 'Gading yang rapi dan lapang', 'Gading dan abu hangat, bingkai kotak, tata letak lapang.'),
      studio('sage', 'Sage Eucalyptus', ['elegan'], 'Hijau sage, kesan taman', 'Hijau sage lembut dengan foto bulat.'),
      studio('monokrom', 'Monokrom Editorial', ['kreatif'], 'Hitam putih ala majalah', 'Hitam putih tanpa ornamen, seperti halaman majalah.'),
      studio('pasir', 'Lengkung Pasir', ['elegan'], 'Pasir dan biru kabut', 'Pasir dan biru kabut, bingkai lengkung, galeri geser.'),
      studio('malam', 'Langit Malam', ['elegan'], 'Biru malam dan emas', 'Biru malam dan emas dengan foto bulat.'),
    ],
  };
  window.KATALOG.cari = (key) => window.KATALOG.template.find((t) => t.key === key) || null;
  window.KATALOG.namaKategori = (id) => (window.KATALOG.kategori.find((k) => k.id === id) || {}).nama || id;
  /* Slug khusus di tabel undangan */
  window.KATALOG.SLUG_PENGATURAN = 'pengaturan-etalase';
})();

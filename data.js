/* =====================================================
   URBANPASAR — Marketplace Fashion & Streetwear Data
   ===================================================== */

const CATEGORIES = [
  { id: 'all', name: 'Semua Produk', icon: 'grid', countLabel: '12 item' },
  { id: 'kaos', name: 'Kaos & Tee', icon: 'shirt', countLabel: '2 item' },
  { id: 'jaket', name: 'Jaket & Hoodie', icon: 'jacket', countLabel: '3 item' },
  { id: 'sepatu', name: 'Sepatu', icon: 'shoe', countLabel: '2 item' },
  { id: 'tas', name: 'Tas & Bag', icon: 'bag', countLabel: '2 item' },
  { id: 'celana', name: 'Celana Cargo', icon: 'pants', countLabel: '1 item' },
  { id: 'aksesoris', name: 'Topi & Aksesoris', icon: 'cap', countLabel: '2 item' }
];

const HERO_SLIDES = [
  {
    id: 'payday-sale',
    badge: 'PAYDAY STREETWEAR SALE • HINGGA 45%',
    title: 'Upgrade Gaya Streetwear Lokalmu Hari Ini',
    desc: 'Kurasi brand lokal terbaik dari Bandung, Jakarta & Yogyakarta. Gratis ongkir & garansi tukar ukuran 7 hari.',
    ctaText: 'Belanja Flash Sale',
    ctaAction: { type: 'flash' },
    secondaryText: 'Lihat Semua Katalog',
    secondaryAction: { type: 'catalog' },
    image: 'assets/images/hero-streetwear.jpg',
    theme: 'dark'
  },
  {
    id: 'outerwear-drop',
    badge: 'KOLEKSI TERBARU 2026',
    title: 'Hoodie Boxy & Jaket Varsity Heavyweight',
    desc: 'Material cotton fleece 380gsm & wol premium. Potongan boxy modern yang nyaman dipakai seharian.',
    ctaText: 'Jelajahi Jaket & Hoodie',
    ctaAction: { type: 'category', value: 'jaket' },
    secondaryText: 'Klaim Voucher 20%',
    secondaryAction: { type: 'voucher', value: 'STREET20' },
    image: 'assets/images/prod-varsity-jacket.jpg',
    theme: 'forest'
  },
  {
    id: 'footwear-drop',
    badge: 'BESTSELLER MINGGU INI',
    title: 'Sneakers & Tas Harian Paling Dicari',
    desc: 'Dari chunky retro sneakers sampai technical nylon sling bag tahan air. Siap kirim di hari yang sama.',
    ctaText: 'Lihat Koleksi Sepatu',
    ctaAction: { type: 'category', value: 'sepatu' },
    secondaryText: 'Lihat Koleksi Tas',
    secondaryAction: { type: 'category', value: 'tas' },
    image: 'assets/images/prod-sneaker-chunky.jpg',
    theme: 'ember'
  }
];

const OFFICIAL_STORES = [
  {
    id: 'kota-studio',
    name: 'KOTA STUDIO Official',
    city: 'Bandung',
    rating: 4.9,
    followers: '128rb',
    badge: 'Official Store',
    accent: '#111318',
    tagline: 'Heavyweight Tee & Hoodie'
  },
  {
    id: 'langkah-footwear',
    name: 'LANGKAH Footwear',
    city: 'Jakarta Selatan',
    rating: 4.9,
    followers: '94rb',
    badge: 'Official Store',
    accent: '#F94D1C',
    tagline: 'Sneakers Lokal & Vulcanized'
  },
  {
    id: 'sudut-gear',
    name: 'SUDUT Urban Gear',
    city: 'Yogyakarta',
    rating: 4.8,
    followers: '67rb',
    badge: 'Official Store',
    accent: '#0F766E',
    tagline: 'Technical Bags & Caps'
  },
  {
    id: 'arus-outerwear',
    name: 'ARUS Streetwear Co.',
    city: 'Surabaya',
    rating: 4.9,
    followers: '82rb',
    badge: 'Official Store',
    accent: '#1D4ED8',
    tagline: 'Varsity, Coach & Cargo'
  }
];

const VOUCHERS = [
  {
    code: 'BARU50',
    title: 'Diskon Rp50.000 Pengguna Baru',
    desc: 'Potongan langsung Rp50.000 untuk minimal belanja Rp200.000.',
    type: 'flat',
    amount: 50000,
    minSpend: 200000
  },
  {
    code: 'STREET20',
    title: 'Diskon 20% Streetwear Payday',
    desc: 'Potongan 20% maksimal Rp120.000 untuk minimal belanja Rp250.000.',
    type: 'percent',
    percent: 20,
    maxDiscount: 120000,
    minSpend: 250000
  },
  {
    code: 'ONGKIR',
    title: 'Gratis Ongkir Tanpa Minimum',
    desc: 'Bebas biaya pengiriman reguler ke seluruh Indonesia.',
    type: 'shipping',
    amount: 25000,
    minSpend: 0
  }
];

const PRODUCTS = [
  {
    id: 'p-hoodie-01',
    name: 'KOTA STUDIO Heavyweight Boxy Hoodie Washed Charcoal 380gsm',
    category: 'jaket',
    categoryLabel: 'Jaket & Hoodie',
    storeId: 'kota-studio',
    storeName: 'KOTA STUDIO Official',
    city: 'Bandung',
    official: true,
    freeShipping: true,
    flashSale: true,
    flashStockPercent: 86,
    flashStockLeft: 5,
    price: 279000,
    originalPrice: 469000,
    rating: 4.9,
    reviewCount: 412,
    soldCount: 1840,
    stock: 24,
    image: 'assets/images/prod-hoodie-charcoal.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Washed Charcoal', hex: '#373A40' },
      { name: 'Jet Black', hex: '#141517' },
      { name: 'Ash Grey', hex: '#9CA3AF' }
    ],
    description: 'Hoodie boxy dengan bahan cotton fleece 380gsm yang tebal, lembut di dalam, dan jatuh sempurna di bahu. Proses garment-wash memberikan karakter warna vintage yang unik.',
    specs: [
      'Material: 100% Cotton Combed Fleece 380gsm',
      'Cutting: Dropped-shoulder Boxy Oversized Fit',
      'Detail: Double-layer hood tanpa tali, rib elastis tebal',
      'Perawatan: Cuci terbalik dengan air dingin'
    ],
    reviews: [
      { user: 'Raka P.', rating: 5, date: '2 hari lalu', variant: 'L • Washed Charcoal', comment: 'Bahan tebel banget tapi tetep adem dipake sore-sore. Cutting boxy-nya pas banget di badan 173cm.' },
      { user: 'Dinda A.', rating: 5, date: '5 hari lalu', variant: 'M • Washed Charcoal', comment: 'Pengiriman dari Bandung super cepat, packing rapi dan dapet stiker gratis!' }
    ]
  },
  {
    id: 'p-sneaker-01',
    name: 'LANGKAH Retro Chunky Sneakers Suede Off-White Ember Edition',
    category: 'sepatu',
    categoryLabel: 'Sepatu',
    storeId: 'langkah-footwear',
    storeName: 'LANGKAH Footwear',
    city: 'Jakarta Selatan',
    official: true,
    freeShipping: true,
    flashSale: true,
    flashStockPercent: 91,
    flashStockLeft: 3,
    price: 429000,
    originalPrice: 699000,
    rating: 4.9,
    reviewCount: 528,
    soldCount: 2350,
    stock: 15,
    image: 'assets/images/prod-sneaker-chunky.jpg',
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Off-White Ember', hex: '#E5E2DC' },
      { name: 'Triple Stone', hex: '#B4B4B8' }
    ],
    description: 'Sneakers siluet retro runner dengan kombinasi panel suede asli, mesh breathable, dan insole foam empuk untuk mobilitas urban sepanjang hari.',
    specs: [
      'Upper: Genuine Split Suede + Breathable Air Mesh',
      'Outsole: Phylon ringan + rubber grip anti-slip',
      'Insole: Ortholite-style memory foam removable',
      'Bonus: Tali sepatu ekstra warna cream'
    ],
    reviews: [
      { user: 'Bagas W.', rating: 5, date: '1 hari lalu', variant: '42 • Off-White Ember', comment: 'Empuk banget dipake jalan jauh di mall. Finishing lem rapi banget untuk harga segini!' },
      { user: 'Kevin T.', rating: 5, date: '4 hari lalu', variant: '43 • Off-White Ember', comment: 'True to size! Warna aksen oranye di heel-nya bikin kelihatan mahal.' }
    ]
  },
  {
    id: 'p-tee-01',
    name: 'KOTA STUDIO Boxy Oversized Graphic Tee 240gsm Jet Black',
    category: 'kaos',
    categoryLabel: 'Kaos & Tee',
    storeId: 'kota-studio',
    storeName: 'KOTA STUDIO Official',
    city: 'Bandung',
    official: true,
    freeShipping: true,
    flashSale: true,
    flashStockPercent: 78,
    flashStockLeft: 9,
    price: 119000,
    originalPrice: 199000,
    rating: 4.9,
    reviewCount: 689,
    soldCount: 4120,
    stock: 60,
    image: 'assets/images/prod-tee-black.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#141517' },
      { name: 'Faded Slate', hex: '#4B5563' }
    ],
    description: 'Kaos oversized andalan harian dengan kain heavy cotton 16s (240gsm) yang kokoh, kerah rib tebal anti-melar, dan sablon plastisol high-density yang tahan cuci.',
    specs: [
      'Material: 100% Cotton Heavyweight 16s (240gsm)',
      'Kerah: Seamless mock-neck rib 2.8cm anti-melar',
      'Sablon: Plastisol Matte High-Density',
      'Cutting: Boxy Oversized Unisex'
    ],
    reviews: [
      { user: 'Fajar N.', rating: 5, date: '3 hari lalu', variant: 'L • Jet Black', comment: 'Sudah beli ke-4 kalinya di toko ini. Kerahnya nggak gampang kendor walau sering dicuci mesin.' },
      { user: 'Nadia R.', rating: 5, date: '1 minggu lalu', variant: 'M • Jet Black', comment: 'Tebal tapi tetap menyerap keringat, sablonnya halus dan tajam.' }
    ]
  },
  {
    id: 'p-sling-01',
    name: 'SUDUT Tech-Nylon Crossbody Sling Bag Water Repellent Matte Black',
    category: 'tas',
    categoryLabel: 'Tas & Bag',
    storeId: 'sudut-gear',
    storeName: 'SUDUT Urban Gear',
    city: 'Yogyakarta',
    official: true,
    freeShipping: true,
    flashSale: true,
    flashStockPercent: 82,
    flashStockLeft: 6,
    price: 169000,
    originalPrice: 289000,
    rating: 4.8,
    reviewCount: 294,
    soldCount: 1590,
    stock: 32,
    image: 'assets/images/prod-slingbag.jpg',
    sizes: ['All Size (4.5L)'],
    colors: [
      { name: 'Matte Black', hex: '#18181B' },
      { name: 'Tactical Olive', hex: '#4D5B45' }
    ],
    description: 'Sling bag urban berbahan ballistic nylon anti-air dengan kompartemen terorganisir untuk HP, powerbank, dompet, hingga tablet 8 inci. Dilengkapi buckle magnetis cepat lepas.',
    specs: [
      'Material: Water-repellent Ballistic Nylon 1000D',
      'Zipper: YKK AquaGuard Waterproof Zipper',
      'Kapasitas: 4.5 Liter dengan 4 kompartemen internal',
      'Strap: Nylon webbing adjustable + quick-release buckle'
    ],
    reviews: [
      { user: 'Arif H.', rating: 5, date: '2 hari lalu', variant: 'All Size • Matte Black', comment: 'Kemarin kehujanan naik motor, dompet dan HP di dalam tetap kering total. Mantap!' }
    ]
  },
  {
    id: 'p-varsity-01',
    name: 'ARUS Classic Forest Wool Varsity Bomber Jacket Cream Sleeves',
    category: 'jaket',
    categoryLabel: 'Jaket & Hoodie',
    storeId: 'arus-outerwear',
    storeName: 'ARUS Streetwear Co.',
    city: 'Surabaya',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 549000,
    originalPrice: 699000,
    rating: 4.9,
    reviewCount: 178,
    soldCount: 740,
    stock: 18,
    image: 'assets/images/prod-varsity-jacket.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Forest / Cream', hex: '#1E4631' },
      { name: 'Navy / Cream', hex: '#1E293B' }
    ],
    description: 'Jaket varsity bergaya klasik kampus dengan badan wol lembut warna forest green dan lengan faux-leather warna cream. Furing quilted di dalam menjaga kehangatan tanpa gerah.',
    specs: [
      'Body: Premium Melton Wool Blend',
      'Sleeves: Soft-touch Vegan PU Leather',
      'Lining: Diamond Quilted Satin + 1 saku dalam',
      'Kancing: Heavy Snap Button Metal'
    ],
    reviews: [
      { user: 'Dimas K.', rating: 5, date: '6 hari lalu', variant: 'L • Forest / Cream', comment: 'Kualitas jahitan dan bahannya gila sih, kelihatan kayak jaket jutaan. Sangat puas!' }
    ]
  },
  {
    id: 'p-sneaker-02',
    name: 'LANGKAH Hi-Top Vulcanized Canvas Sneakers Vintage Black Cream',
    category: 'sepatu',
    categoryLabel: 'Sepatu',
    storeId: 'langkah-footwear',
    storeName: 'LANGKAH Footwear',
    city: 'Jakarta Selatan',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 319000,
    originalPrice: 399000,
    rating: 4.8,
    reviewCount: 367,
    soldCount: 1920,
    stock: 28,
    image: 'assets/images/prod-sneaker-canvas.jpg',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Vintage Black', hex: '#1C1C1E' },
      { name: 'Natural Cream', hex: '#EAE4D5' }
    ],
    description: 'Sepatu kanvas high-top dengan proses vulkanisasi oven untuk daya tahan maksimal. Foxing karet warna vintage cream memberi tampilan klasik yang mudah dipadukan dengan outfit apa saja.',
    specs: [
      'Upper: Heavy Canvas 12oz',
      'Construction: True Vulcanized Rubber Sole',
      'Foxing: Glossy Off-White Vintage Cream',
      'Insole: Cushion Eva-Foam Empuk'
    ],
    reviews: [
      { user: 'Tio M.', rating: 5, date: '4 hari lalu', variant: '41 • Vintage Black', comment: 'Kanvasnya tebal tapi nggak bikin lecet di pergelangan. Cocok banget buat dipaduin celana cargo!' }
    ]
  },
  {
    id: 'p-cargo-01',
    name: 'ARUS Wide-Leg Parachute Cargo Pants Olive Khaki Adjustable Toggle',
    category: 'celana',
    categoryLabel: 'Celana Cargo',
    storeId: 'arus-outerwear',
    storeName: 'ARUS Streetwear Co.',
    city: 'Surabaya',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 259000,
    originalPrice: 349000,
    rating: 4.9,
    reviewCount: 245,
    soldCount: 1210,
    stock: 34,
    image: 'assets/images/prod-cargo-pants.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive Khaki', hex: '#6F6A52' },
      { name: 'Charcoal Black', hex: '#26272B' }
    ],
    description: 'Celana parachute cargo berpotongan lebar (baggy wide-leg) dengan 6 saku fungsional dan stopper karet di pergelangan kaki agar bisa dipakai model lurus atau jogger.',
    specs: [
      'Material: Crinkle Ripstop Nylon Ringan & Adem',
      'Pinggang: Karet elastis + tali serut internal',
      'Saku: 2 saku samping, 2 cargo flap, 2 saku belakang',
      'Bawah kaki: Adjustable elastic cord toggle'
    ],
    reviews: [
      { user: 'Bima S.', rating: 5, date: '1 minggu lalu', variant: 'L • Olive Khaki', comment: 'Jatuhnya bagus banget! Suka fitur serut di bawahnya jadi bisa diatur pas pakai sneakers.' }
    ]
  },
  {
    id: 'p-backpack-01',
    name: 'SUDUT Daily Cordura 22L Streetwear Backpack Laptop 16" Olive',
    category: 'tas',
    categoryLabel: 'Tas & Bag',
    storeId: 'sudut-gear',
    storeName: 'SUDUT Urban Gear',
    city: 'Yogyakarta',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 349000,
    originalPrice: 449000,
    rating: 4.9,
    reviewCount: 210,
    soldCount: 890,
    stock: 20,
    image: 'assets/images/prod-backpack.jpg',
    sizes: ['All Size (22L)'],
    colors: [
      { name: 'Army Olive', hex: '#555E43' },
      { name: 'Stealth Black', hex: '#1B1C1E' }
    ],
    description: 'Ransel harian minimalis dengan bahan kanvas Cordura anti-gores. Dilengkapi kompartemen laptop berlapis busa tebal hingga 16 inci dan punggung mesh ergonomis.',
    specs: [
      'Material: Cordura 600D Water-Resistant',
      'Laptop Sleeve: Padded muat hingga 16 inci',
      'Kapasitas: 22 Liter (dimensi 45 x 31 x 16 cm)',
      'Saku botol minum kanan-kiri'
    ],
    reviews: [
      { user: 'Salsa P.', rating: 5, date: '3 hari lalu', variant: 'All Size • Army Olive', comment: 'Muat laptop 15.6 inch, charger, jaket, sama tumbler. Talinya empuk nggak bikin bahu pegal.' }
    ]
  },
  {
    id: 'p-tee-02',
    name: 'KOTA STUDIO Heavyweight Essential Boxy Tee 240gsm Broken White',
    category: 'kaos',
    categoryLabel: 'Kaos & Tee',
    storeId: 'kota-studio',
    storeName: 'KOTA STUDIO Official',
    city: 'Bandung',
    official: true,
    freeShipping: false,
    flashSale: false,
    price: 135000,
    originalPrice: 179000,
    rating: 4.8,
    reviewCount: 312,
    soldCount: 2190,
    stock: 75,
    image: 'assets/images/prod-tee-white.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Broken White', hex: '#F3EFE6' },
      { name: 'Sand Beige', hex: '#D6C7B2' }
    ],
    description: 'Kaos boxy warna broken white yang tidak menerawang berkat ketebalan kain 240gsm. Potongan santai dengan grafis geometris minimal yang cocok untuk layering jaket.',
    specs: [
      'Material: 100% Heavy Cotton 240gsm (Tidak Menerawang)',
      'Warna: Natural Broken White / Off-White',
      'Cutting: Boxy Oversized Unisex',
      'Jahitan: Overdeck rapi di bahu dan lengan'
    ],
    reviews: [
      { user: 'Gilang D.', rating: 5, date: '5 hari lalu', variant: 'XL • Broken White', comment: 'Kaos putih yang beneran nggak nerawang! Warnanya broken white cakep banget buat layering.' }
    ]
  },
  {
    id: 'p-coach-01',
    name: 'ARUS Minimalist Water-Repellent Nylon Coach Jacket Matte Black',
    category: 'jaket',
    categoryLabel: 'Jaket & Hoodie',
    storeId: 'arus-outerwear',
    storeName: 'ARUS Streetwear Co.',
    city: 'Surabaya',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 289000,
    originalPrice: 389000,
    rating: 4.8,
    reviewCount: 164,
    soldCount: 930,
    stock: 29,
    image: 'assets/images/prod-coach-jacket.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', hex: '#18181B' },
      { name: 'Dark Forest', hex: '#21382A' }
    ],
    description: 'Coach jacket ringan tahan angin dan gerimis. Desain clean minimalis dengan kancing snap matte, tali serut bawah, dan lapisan katun breathable di bagian dalam.',
    specs: [
      'Outer: Taslan Nylon Matte Water-Repellent',
      'Inner: Soft Cotton Lining Breathable',
      'Fitur: Windproof, saku dalam, drawstring hem',
      'Cocok untuk harian, naik motor, & nongkrong'
    ],
    reviews: [
      { user: 'Reza F.', rating: 5, date: '6 hari lalu', variant: 'L • Matte Black', comment: 'Ringan, anti angin, dan simpel banget desainnya. Dipake naik motor malam aman.' }
    ]
  },
  {
    id: 'p-cap-01',
    name: 'SUDUT Vintage Washed Corduroy 6-Panel Dad Cap Dark Navy',
    category: 'aksesoris',
    categoryLabel: 'Topi & Aksesoris',
    storeId: 'sudut-gear',
    storeName: 'SUDUT Urban Gear',
    city: 'Yogyakarta',
    official: true,
    freeShipping: false,
    flashSale: false,
    price: 109000,
    originalPrice: 149000,
    rating: 4.9,
    reviewCount: 198,
    soldCount: 1340,
    stock: 48,
    image: 'assets/images/prod-cap.jpg',
    sizes: ['All Size (Adjustable)'],
    colors: [
      { name: 'Dark Navy', hex: '#1E2A44' },
      { name: 'Espresso Brown', hex: '#4A362B' }
    ],
    description: 'Topi 6-panel dad cap dari bahan corduroy katun tekstur halus. Pengait belakang besi antikarat mudah disesuaikan dengan lingkar kepala.',
    specs: [
      'Material: 100% Cotton Fine-Wale Corduroy',
      'Visor: Pre-curved klasik',
      'Pengait: Antique Brass Metal Buckle',
      'Lingkar kepala: 54 - 61 cm'
    ],
    reviews: [
      { user: 'Aulia Z.', rating: 5, date: '2 hari lalu', variant: 'All Size • Dark Navy', comment: 'Bentuk topinya pas banget di kepala, nggak terlalu tinggi. Bahan corduroy-nya lembut.' }
    ]
  },
  {
    id: 'p-cap-02',
    name: 'KOTA STUDIO Bundle Hemat: Boxy Tee + Corduroy Cap Street Pack',
    category: 'aksesoris',
    categoryLabel: 'Topi & Aksesoris',
    storeId: 'kota-studio',
    storeName: 'KOTA STUDIO Official',
    city: 'Bandung',
    official: true,
    freeShipping: true,
    flashSale: false,
    price: 199000,
    originalPrice: 319000,
    rating: 4.9,
    reviewCount: 142,
    soldCount: 680,
    stock: 19,
    image: 'assets/images/prod-tee-black.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black + Navy Pack', hex: '#141517' },
      { name: 'White + Navy Pack', hex: '#F3EFE6' }
    ],
    description: 'Paket hemat siap pakai berisi 1 pcs Heavyweight Boxy Tee 240gsm + 1 pcs Vintage Corduroy 6-Panel Cap dalam satu kemasan box eksklusif.',
    specs: [
      'Isi Paket: 1x Boxy Tee 240gsm + 1x Corduroy Cap',
      'Hemat Rp120.000 dibanding beli satuan',
      'Packaging: Hardbox Gift-Ready + Stiker Pack',
      'Garansi tukar ukuran 7 hari'
    ],
    reviews: [
      { user: 'Naufal I.', rating: 5, date: '4 hari lalu', variant: 'L • Black + Navy Pack', comment: 'Worth it parah buat kado atau pakai sendiri. Box-nya juga keren dan aman sampai tujuan.' }
    ]
  }
];

const INITIAL_ORDERS = [
  {
    invoice: 'INV/2026/UP-88412',
    date: '10 Des 2026, 14:22 WIB',
    status: 'Selesai',
    paymentMethod: 'QRIS (Lunas)',
    courier: 'SiCepat REG',
    address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
    items: [
      {
        name: 'KOTA STUDIO Boxy Oversized Graphic Tee 240gsm Jet Black',
        variant: 'L • Jet Black',
        qty: 2,
        price: 119000,
        image: 'assets/images/prod-tee-black.jpg'
      }
    ],
    total: 238000
  }
];

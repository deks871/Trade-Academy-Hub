import type { CurriculumModule } from './curriculumTypes';

export const MODULES_1_TO_2: CurriculumModule[] = [
  {
    id: 'fondasi-bei',
    order: 1,
    title: 'Modul 1: Pondasi Pasar Modal Indonesia',
    subtitle:
      'Memahami arsitektur resmi pasar modal Indonesia, mekanisme lot & fraksi harga, papan pencatatan hingga FCA, serta perhitungan pajak & dividen.',
    badge: 'Modul 01',
    levelTag: 'Pemula',
    lessons: [
      {
        id: 'm1-l1',
        slug: 'cara-kerja-bei-ksei-kpei-ojk',
        number: 1,
        title: 'Cara Kerja Bursa Efek Indonesia (BEI), KSEI, & KPEI (Plus Cek Legalitas OJK)',
        duration: '12 mnt',
        level: 'Pemula',
        summary:
          'Saat membeli saham di aplikasi sekuritas, dana dan kepemilikan efek Anda tidak disimpan di aplikasi tersebut, melainkan dijaga oleh tiga lembaga resmi (SRO) di bawah pengawasan OJK.',
        sections: [
          {
            heading: 'Tiga Pilar Utama (SRO) & Pengawas Pasar Modal',
            paragraphs: [
              'Pasar modal Indonesia beroperasi dengan pemisahan peran yang ketat agar tidak ada satu pihak pun yang bisa menyalahgunakan dana atau saham investor. Seluruh proses perdagangan dan penyimpanan diawasi oleh Otoritas Jasa Keuangan (OJK).',
              'Ketika Anda menekan tombol Buy melalui perusahaan sekuritas (Anggota Bursa), order diteruskan ke mesin perdagangan JATS di BEI, dijamin penyelesaiannya oleh KPEI, dan dicatat atas nama pribadi Anda di KSEI.',
            ],
            bullets: [
              'BEI (Bursa Efek Indonesia): Penyelenggara dan penyedia sistem perdagangan (pasar tempat pembeli dan penjual bertemu).',
              'KPEI (Kliring Penjaminan Efek Indonesia): Lembaga kliring dan penjamin penyelesaian transaksi agar pihak pembeli pasti menerima saham dan penjual pasti menerima dana pada T+2.',
              'KSEI (Kustodian Sentral Efek Indonesia): Penyimpan catatan kepemilikan saham elektronik (SID / Single Investor Identification) serta rekening RDN.',
              'OJK (Otoritas Jasa Keuangan): Regulator yang menerbitkan izin sekuritas, mengawasi emiten, dan menindak praktik ilegal.',
            ],
          },
          {
            heading: 'Cara Mengecek Legalitas Sekuritas & RDN Pribadi',
            paragraphs: [
              'Jangan pernah mentransfer dana investasi ke rekening pribadi admin, grup Telegram, atau perusahaan yang tidak memiliki izin Perantara Pedagang Efek (PPE) dari OJK.',
            ],
            bullets: [
              'Pastikan nama sekuritas terdaftar di daftar resmi Anggota Bursa BEI (idx.co.id) dan berizin OJK (ojk.go.id / kontak 157).',
              'Saat top-up saldo investasi, tujuan transfer wajib berupa Rekening Dana Nasabah (RDN) atas nama Anda sendiri di bank RDN resmi—bukan rekening PT atau individu lain.',
              'Aktifkan akses AKSes KSEI (akses.ksei.co.id) untuk memantau langsung saldo saham dan mutasi RDN Anda di luar aplikasi sekuritas.',
            ],
            callout:
              'Prinsip Emas Keamanan: Jika sekuritas suatu saat tutup atau mengalami gangguan aplikasi, saham Anda tetap aman tercatat atas nomor SID Anda di KSEI.',
          },
        ],
        caseStudy: {
          title: 'Verifikasi Legalitas Sebelum Menyetor Modal Pertama',
          ticker: 'BBCA',
          scenario:
            'Seorang investor pemula di Indonesia pada 2026 ditawari platform "titip kelola saham otomatis" lewat chat dengan janji profit tetap 15% per bulan dan diminta transfer ke rekening PT lokal. Setelah dicek ke situs Anggota Bursa BEI dan Kontak OJK 157, entitas tersebut tidak terdaftar sebagai Perantara Pedagang Efek maupun Manajer Investasi.',
          takeaway:
            'Investasi saham resmi di Indonesia selalu menggunakan RDN atas nama pribadi investor sendiri dan tidak pernah menjanjikan imbal hasil tetap tanpa risiko.',
        },
        beginnerMistakes: [
          'Menyetor dana ke rekening pihak ketiga atau admin grup media sosial yang mengatasnamakan sekuritas resmi.',
          'Mengira aplikasi trading menyimpan saham secara lokal—padahal kepemilikan sah hanya yang tercatat di AKSes KSEI.',
          'Tidak memverifikasi nomor SID dan Sub Rekening Efek setelah akun sekuritas aktif.',
        ],
        widgetType: 'bei-ecosystem',
        widgetTitle: 'Alur Resmi Transaksi Saham BEI → KPEI → KSEI',
        quiz: [
          {
            id: 'q-m1-1-1',
            question:
              'Lembaga mana yang bertugas menyimpan catatan resmi kepemilikan saham elektronik atas nama SID pribadi investor?',
            options: ['BEI', 'KSEI', 'KPEI', 'Bank RDN'],
            correctIndex: 1,
            explanation:
              'KSEI (Kustodian Sentral Efek Indonesia) adalah lembaga penyimpanan dan penyelesaian yang mencatat kepemilikan efek atas nama SID investor.',
          },
          {
            id: 'q-m1-1-2',
            question:
              'Ciri rekening tujuan transfer yang sah saat Anda melakukan deposit modal di sekuritas resmi Indonesia adalah...',
            options: [
              'Rekening PT perusahaan sekuritas',
              'Rekening RDN atas nama Anda sendiri',
              'Rekening virtual grup edukasi',
              'Rekening e-wallet admin',
            ],
            correctIndex: 1,
            explanation:
              'Setiap investor pasar modal wajib memiliki Rekening Dana Nasabah (RDN) terpisah atas nama pribadi di bank administrator RDN.',
          },
          {
            id: 'q-m1-1-3',
            question:
              'Jika sebuah platform menjanjikan profit pasti 10% per bulan dari trading saham tanpa risiko, sikap yang benar adalah...',
            options: [
              'Segera ikut dengan modal kecil',
              'Menghindar dan mengecek legalitasnya di OJK / BEI',
              'Meminjam dana agar profit lebih besar',
              'Menganggapnya sebagai dividen bulanan',
            ],
            correctIndex: 1,
            explanation:
              'Pasar saham tidak pernah menjamin imbal hasil tetap. Platform yang menjanjikan profit pasti umumnya merupakan skema ilegal.',
          },
        ],
        arenaSymbol: 'BBCA',
      },
      {
        id: 'm1-l2',
        slug: 'mekanisme-lot-fraksi-jam-bursa',
        number: 2,
        title: 'Mekanisme Lot, Fraksi Harga BEI (Rp 1–Rp 25), & Jam Perdagangan Bursa',
        duration: '14 mnt',
        level: 'Pemula',
        summary:
          'Di Bursa Efek Indonesia, transaksi saham wajib dilakukan dalam satuan lot (100 lembar), mengikuti kelipatan fraksi harga resmi, dan hanya dieksekusi pada jam bursa aktif.',
        sections: [
          {
            heading: 'Aturan 1 Lot = 100 Lembar Saham',
            paragraphs: [
              'Harga yang tampil di ticker BEI adalah harga per 1 lembar saham. Namun satuan minimum pembelian dan penjualan di Pasar Reguler adalah 1 lot yang setara dengan 100 lembar saham.',
              'Artinya, jika harga BBCA adalah Rp 9.500 per lembar, maka modal minimal untuk membeli 1 lot adalah Rp 9.500 × 100 = Rp 950.000 (belum termasuk fee beli sekuritas).',
            ],
          },
          {
            heading: '5 Kelompok Fraksi Harga Resmi BEI',
            paragraphs: [
              'Anda tidak bisa menawar harga saham sembarangan (misal menawar BBCA di Rp 9.503). BEI menetapkan kelipatan kenaikan/penurunan harga (tick size) berdasarkan kelompok harga saham:',
            ],
            bullets: [
              'Harga < Rp 200 → Fraksi Rp 1 (contoh GOTO: 74, 75, 76)',
              'Harga Rp 200 – < Rp 500 → Fraksi Rp 2 (contoh: 310, 312, 314)',
              'Harga Rp 500 – < Rp 2.000 → Fraksi Rp 5 (contoh: 1.250, 1.255, 1.260)',
              'Harga Rp 2.000 – < Rp 5.000 → Fraksi Rp 10 (contoh TLKM: 2.890, 2.900, 2.910)',
              'Harga ≥ Rp 5.000 → Fraksi Rp 25 (contoh BBCA: 9.450, 9.475, 9.500)',
            ],
          },
          {
            heading: 'Jam Perdagangan Pasar Reguler BEI (WIB)',
            paragraphs: [
              'Perdagangan berlangsung Senin–Jumat (kecuali hari libur bursa). Mengetahui sesi bursa membantu Anda menghindari volatilitas pembukaan yang liar atau salah waktu pasang order.',
            ],
            bullets: [
              'Pra-Pembukaan (Pre-Opening): 08.45 – 08.59 WIB (khusus saham LQ45/tertentu)',
              'Sesi I (Senin–Kamis): 09.00 – 12.00 WIB | (Jumat): 09.00 – 11.30 WIB',
              'Sesi II (Senin–Kamis): 13.30 – 15.49 WIB | (Jumat): 14.00 – 15.49 WIB',
              'Pra-Penutupan (Pre-Closing): 15.50 – 16.00 WIB & Pasca-Penutupan: 16.05 – 16.15 WIB',
            ],
            callout:
              'Pemula sering terkejut melihat lonjakan harga pukul 09.00 atau 15.55 WIB. Gunakan 15 menit pertama setelah market open untuk mengamati arah pasar sebelum terburu-buru eksekusi.',
          },
        ],
        caseStudy: {
          title: 'Menghitung Modal & Kelipatan Harga Saat Entry BBRI vs GOTO',
          ticker: 'BBRI',
          scenario:
            'Saat BBRI berada di harga Rp 4.650 (kelompok Rp 2.000–<5.000), fraksinya adalah Rp 10 per tick, dan biaya 1 lot adalah Rp 465.000. Sebaliknya, pada saham GOTO di harga Rp 74 (< Rp 200), fraksinya Rp 1 dan modal 1 lot hanya Rp 7.400. Perubahan 1 tick pada GOTO (Rp 1 dari Rp 74) sudah setara ~1.35%, jauh lebih besar secara persentase dibanding 1 tick BBRI (Rp 10 dari Rp 4.650 = ~0.21%).',
          takeaway:
            'Saham berharga nominal rendah di bawah Rp 200 memiliki persentase perubahan per 1 tick yang sangat besar; selalu perhitungkan persentase risiko tick sebelum masuk.',
        },
        beginnerMistakes: [
          'Memasukkan harga limit order yang tidak sesuai kelipatan fraksi BEI sehingga order otomatis ditolak sistem.',
          'Mengira modal Rp 10.000 hanya membeli 1 lembar, padahal minimal beli di Pasar Reguler adalah 100 lembar (1 lot).',
          'Menempatkan market order besar saat fase Pre-Closing (15.50–16.00) tanpa memahami mekanisme pembentukan harga penutupan.',
        ],
        widgetType: 'tick-lot-calc',
        widgetTitle: 'Kalkulator Interaktif Lot & Fraksi Harga BEI',
        quiz: [
          {
            id: 'q-m1-2-1',
            question:
              'Jika harga saham TLKM berada di Rp 2.890 per lembar, berapakah modal minimal untuk membeli 2 lot (sebelum fee)?',
            options: ['Rp 5.780', 'Rp 289.000', 'Rp 578.000', 'Rp 2.890.000'],
            correctIndex: 2,
            explanation:
              '2 lot = 200 lembar. Total harga = 200 × Rp 2.890 = Rp 578.000.',
          },
          {
            id: 'q-m1-2-2',
            question:
              'Manakah kelipatan harga (fraksi) yang valid untuk saham yang diperdagangkan di harga Rp 6.200?',
            options: ['Rp 1', 'Rp 5', 'Rp 10', 'Rp 25'],
            correctIndex: 3,
            explanation:
              'Saham dengan harga ≥ Rp 5.000 menggunakan fraksi Rp 25 per tick (contoh: 6.200, 6.225, 6.250).',
          },
          {
            id: 'q-m1-2-3',
            question: 'Jam istirahat Sesi I ke Sesi II pada hari Jumat di BEI berlangsung pada pukul...',
            options: [
              '12.00 – 13.30 WIB',
              '11.30 – 14.00 WIB',
              '11.30 – 13.30 WIB',
              '12.00 – 14.00 WIB',
            ],
            correctIndex: 1,
            explanation:
              'Khusus hari Jumat, Sesi I berakhir pukul 11.30 WIB dan Sesi II dimulai pukul 14.00 WIB untuk memberi jeda salat Jumat.',
          },
        ],
        arenaSymbol: 'BBRI',
      },
      {
        id: 'm1-l3',
        slug: 'papan-pencatatan-bei-dan-fca',
        number: 3,
        title: 'Memahami Papan Pencatatan BEI (Utama, Pengembangan, Akselerasi, & Papan Pemantauan Khusus / FCA)',
        duration: '15 mnt',
        level: 'Pemula',
        summary:
          'Setiap emiten di BEI dikelompokkan ke papan pencatatan berbeda berdasarkan skala, rekam jejak laba, hingga status pemantauan khusus yang menggunakan mekanisme Full Call Auction (FCA).',
        sections: [
          {
            heading: 'Empat Papan Pencatatan di BEI',
            paragraphs: [
              'Sebelum membeli sebuah saham, periksa di papan mana saham tersebut tercatat. Papan pencatatan mencerminkan tingkat kematangan bisnis sekaligus aturan perdagangan yang berlaku pada saham tersebut.',
            ],
            bullets: [
              'Papan Utama (Main Board): Dihuni emiten berkapitalisasi besar dengan rekam jejak operasional dan keuangan yang mapan (misal BBCA, BMRI, TLKM, ASII).',
              'Papan Pengembangan (Development Board): Untuk perusahaan menengah atau perusahaan yang sedang bertumbuh/restrukturisasi yang belum memenuhi syarat penuh Papan Utama.',
              'Papan Akselerasi: Khusus perusahaan skala kecil dan menengah (UMKM/startup bertumbuh) dengan batas auto rejection yang lebih sempit.',
              'Papan Pemantauan Khusus (PPK / FCA): Tempat emiten yang memenuhi kriteria risiko tertentu—misalnya harga rata-rata di bawah Rp 51 dengan likuiditas rendah, ekuitas negatif, opini audit disclaimer, atau suspensi berkepanjangan.',
            ],
          },
          {
            heading: 'Mengenal Mekanisme Full Call Auction (FCA)',
            paragraphs: [
              'Saham di Papan Pemantauan Khusus diperdagangkan menggunakan metode Periodic Call Auction (FCA), bukan continuous auction biasa. Pada sistem FCA, order beli dan jual dikumpulkan selama periode tertentu lalu dipertemukan pada satu harga keseimbangan (IEP - Indicative Equilibrium Price).',
            ],
            bullets: [
              'Harga penawaran bisa menyentuh batas bawah Rp 1 (tidak tertahan di Rp 50 seperti papan reguler).',
              'Investor tidak bisa langsung melihat orderbook bid/offer terbuka penuh secara continuous seperti saham reguler; fokusnya pada IEP dan IEV (Indicative Equilibrium Volume).',
              'Batas kenaikan/penurunan per sesi auction dibatasi ketat (misal ±10% atau Rp 1 untuk harga di bawah Rp 10).',
            ],
            callout:
              'Pemula disarankan fokus berlatih dan berinvestasi pada saham Papan Utama yang likuid dan bebas status Pemantauan Khusus (notasi X).',
          },
        ],
        caseStudy: {
          title: 'Dampak Notasi Khusus & Perpindahan ke Papan FCA',
          ticker: 'ASII',
          scenario:
            'Sebuah emiten lapis ketiga yang sebelumnya ramai ditradingkan di harga Rp 52 mengalami penurunan likuiditas tajam dan masuk ke Papan Pemantauan Khusus (notasi X) dengan sistem Full Call Auction. Trader pemula yang terlanjur beli tanpa mengecek papan pencatatan kaget karena harga bergerak turun menembus Rp 50 menuju belasan rupiah dan sulit menjual di pasar yang sepi peminat.',
          takeaway:
            'Selalu cek status papan pencatatan dan notasi khusus BEI sebelum membeli. Bandingkan stabilitas emiten Papan Utama seperti ASII atau BBCA dengan emiten berstatus Pemantauan Khusus.',
        },
        beginnerMistakes: [
          'Membeli saham hanya karena harganya "murah Rp 50" tanpa sadar saham tersebut berisiko masuk papan FCA hingga Rp 1.',
          'Mengabaikan huruf notasi khusus di belakang kode emiten (seperti X, E, B, L) pada aplikasi sekuritas.',
          'Menempatkan order di saham Papan Akselerasi atau FCA dengan harapan eksekusi instan seperti saham blue chip.',
        ],
        widgetType: 'board-fca',
        widgetTitle: 'Inspector Papan Pencatatan BEI & Aturan FCA',
        quiz: [
          {
            id: 'q-m1-3-1',
            question:
              'Saham-saham blue chip mapan seperti BBCA, BMRI, dan TLKM tercatat di papan mana?',
            options: [
              'Papan Akselerasi',
              'Papan Utama',
              'Papan Pemantauan Khusus',
              'Papan Negosiasi',
            ],
            correctIndex: 1,
            explanation:
              'Papan Utama diperuntukkan bagi emiten besar yang telah memenuhi persyaratan ketat skala aset, profitabilitas, dan tata kelola BEI.',
          },
          {
            id: 'q-m1-3-2',
            question:
              'Apa perbedaan paling penting pada perdagangan saham di Papan Pemantauan Khusus (FCA)?',
            options: [
              'Bebas biaya transaksi sekuritas',
              'Order dikumpulkan dan dipertemukan pada sesi Call Auction berkala menggunakan IEP/IEV, serta harga bisa turun di bawah Rp 50',
              'Diperdagangkan 24 jam termasuk Sabtu-Minggu',
              'Minimal transaksi menjadi 100 lot',
            ],
            correctIndex: 1,
            explanation:
              'Pada mekanisme Full Call Auction (FCA), matching terjadi secara periodik di harga IEP dan batas harga bawahnya dapat menembus Rp 50 hingga Rp 1.',
          },
        ],
        arenaSymbol: 'ASII',
      },
      {
        id: 'm1-l4',
        slug: 'pajak-fee-sekuritas-dan-dividen',
        number: 4,
        title: 'Pajak Transaksi Saham, Fee Beli/Jual Sekuritas, & Mekanisme Dividen',
        duration: '14 mnt',
        level: 'Pemula',
        summary:
          'Setiap transaksi beli dan jual memiliki biaya broker serta pajak PPh final penjualan. Sementara dividen tunai hanya menjadi hak investor yang memegang saham melewati Cum Date.',
        sections: [
          {
            heading: 'Komponen Biaya Transaksi Beli & Jual',
            paragraphs: [
              'Keuntungan bersih trading bukan sekadar selisih harga jual dikurangi harga beli. Sekuritas mengenakan komisi broker ditambah pungutan bursa (levy BEI/KPEI/KSEI + PPN), dan khusus saat JUAL pemerintah memungut PPh Final 0,1% dari nilai bruto penjualan.',
            ],
            bullets: [
              'Rata-rata Fee Beli Sekuritas Ritel: ~0,15% dari total nilai transaksi beli.',
              'Rata-rata Fee Jual Sekuritas Ritel: ~0,25% (sudah termasuk PPh Final 0,1% atas penjualan saham di bursa).',
              'Total biaya pulang-pergi (round-trip): ~0,40%. Jadi harga saham harus naik minimal >0,40% hanya untuk mencapai titik impas (Break-Even Point).',
              'Pajak penjualan bersifat final: tetap dipotong 0,1% dari nilai jual meskipun posisi tersebut sedang rugi.',
            ],
          },
          {
            heading: '4 Tanggal Penting Pembagian Dividen',
            paragraphs: [
              'Investor yang ingin mendapatkan dividen tunai tidak perlu memegang saham selama satu tahun penuh—cukup tercatat sebagai pemegang saham pada tanggal penentuan:',
            ],
            bullets: [
              'Cum Date (Cumulative Date): Hari terakhir membeli saham agar berhak mendapat dividen. Wajib dipegang hingga penutupan bursa hari Cum Date.',
              'Ex Date (Expired Date): Hari bursa pertama setelah Cum Date. Membeli pada Ex Date tidak lagi mendapat hak dividen, dan harga saham umumnya turun sebesar nilai dividen (dividend adjustment).',
              'Recording Date: Tanggal pencatatan daftar pemegang saham resmi di KSEI (T+2 setelah Cum Date).',
              'Payment Date: Tanggal dana dividen ditransfer otomatis ke RDN Anda (dividen di Indonesia dapat bebas pajak jika diinvestasikan kembali sesuai ketentuan pelaporan SPT atau sesuai aturan pajak berlaku).',
            ],
            callout:
              'Waspadai Dividend Trap: Membeli tepat di Cum Date demi mengejar dividen 5% sering berujung rugi jika di hari Ex Date harga saham anjlok 7% karena aksi jual serentak.',
          },
        ],
        caseStudy: {
          title: 'Efek Fee Transaksi pada Scalping vs Swing & Efek Ex-Date',
          ticker: 'BMRI',
          scenario:
            'Seorang trader melakukan 20 kali transaksi keluar-masuk saham dalam seminggu dengan target profit tipis 0,5% per transaksi. Setelah dipotong round-trip fee 0,40%, profit bersihnya nyaris habis dimakan biaya broker dan pajak jual 0,1%. Di sisi lain, saat musim pembagian dividen bank besar seperti BMRI atau BBRI, harga saham sering reli menjelang Cum Date lalu koreksi wajar pada pagi hari Ex Date.',
          takeaway:
            'Perhitungkan round-trip fee (~0,40%) dalam setiap target profit dan pahami mekanisme penurunan harga di Ex Date sebelum berburu dividen.',
        },
        beginnerMistakes: [
          'Mengira profit 0,3% sudah untung bersih—padahal setelah fee beli + jual (~0,40%) saldo justru berkurang.',
          'Membeli saham di hari Ex Date lalu bingung mengapa dividen tidak masuk ke RDN.',
          'Mengabaikan catatan pajak final pada bukti transaksi (trade confirmation) di email harian.',
        ],
        widgetType: 'fee-dividen-calc',
        widgetTitle: 'Simulasi BEP Fee Sekuritas & Timeline Cum/Ex Date',
        quiz: [
          {
            id: 'q-m1-4-1',
            question:
              'Jika fee beli sekuritas 0,15% dan fee jual (termasuk PPh final 0,1%) adalah 0,25%, berapa kenaikan minimal harga saham agar transaksi mencapai Break-Even Point (impas)?',
            options: ['0,10%', '0,25%', 'Sekitar 0,40%', '1,00%'],
            correctIndex: 2,
            explanation:
              'Biaya pulang-pergi sekitar 0,15% + 0,25% = 0,40%, sehingga harga perlu naik sedikit di atas 0,40% untuk menutup biaya transaksi.',
          },
          {
            id: 'q-m1-4-2',
            question:
              'Agar berhak menerima dividen tunai sebuah emiten, kapan batas paling lambat Anda harus membeli dan menahan sahamnya?',
            options: [
              'Hingga penutupan bursa pada Cum Date',
              'Pada pembukaan bursa di hari Ex Date',
              'Sehari sebelum Payment Date',
              'Setelah Recording Date',
            ],
            correctIndex: 0,
            explanation:
              'Investor wajib memegang saham hingga penutupan perdagangan hari Cum Date untuk tercatat sebagai penerima dividen.',
          },
        ],
        arenaSymbol: 'BMRI',
      },
    ],
  },
  {
    id: 'orderbook-candlestick',
    order: 2,
    title: 'Modul 2: Membaca Harga, Orderbook & Candlestick',
    subtitle:
      'Memahami psikologi di balik candlestick, membaca antrean Bid/Offer dan mendeteksi tembok palsu, menentukan Support/Resistance, serta konfirmasi Volume & Moving Average.',
    badge: 'Modul 02',
    levelTag: 'Pemula–Menengah',
    lessons: [
      {
        id: 'm2-l1',
        slug: 'anatomi-candlestick-psikologi-buyer-seller',
        number: 5,
        title: 'Anatomi Candlestick & Psikologi Pertarungan Buyer vs Seller',
        duration: '15 mnt',
        level: 'Pemula–Menengah',
        summary:
          'Daripada menghafal puluhan nama pola Jepang, pahami candlestick sebagai rekaman visual siapa yang menang dan kalah antara pembeli (buyer) dan penjual (seller) dalam satu periode waktu.',
        sections: [
          {
            heading: 'Empat Titik Harga (OHLC) dalam Satu Lilin',
            paragraphs: [
              'Setiap batang candlestick merangkum empat informasi utama dalam satu timeframe (misal 5 menit, 1 jam, atau 1 hari): Open (harga pembukaan), High (harga tertinggi), Low (harga terendah), dan Close (harga penutupan).',
            ],
            bullets: [
              'Candle Hijau (Bullish): Close > Open. Pembeli berhasil mendorong harga tutup lebih tinggi daripada saat dibuka.',
              'Candle Merah (Bearish): Close < Open. Penjual mendominasi dan menekan harga tutup lebih rendah daripada pembukaan.',
              'Body (Badan Lilin): Jarak antara Open dan Close—menunjukkan seberapa kuat keyakinan pemenang sesi tersebut.',
              'Upper & Lower Shadow (Ekor): Jejak harga yang sempat dicapai namun ditolak oleh pihak lawan.',
            ],
          },
          {
            heading: 'Membaca Psikologi Ekor (Rejection) Tanpa Menghafal',
            paragraphs: [
              'Ekor panjang di bagian bawah (seperti Hammer / Pin Bar) berarti penjual sempat menekan harga turun jauh, namun pembeli masuk secara agresif dan menyerap seluruh tekanan jual hingga harga memantul naik mendekati puncak.',
              'Sebaliknya, ekor panjang di bagian atas di area puncak menandakan pembeli gagal mempertahankan kenaikan dan langsung disambut aksi profit-taking besar-besaran oleh penjual.',
            ],
            callout:
              'Satu candlestick tidak pernah berdiri sendiri. Ekor penolakan bawah jauh lebih valid jika muncul tepat di area Support disertai lonjakan volume.',
          },
        ],
        caseStudy: {
          title: 'Membaca Reversal Tanpa Menghafal Rumit pada Saham TLKM',
          ticker: 'TLKM',
          scenario:
            'Setelah turun beberapa hari berturut-turut menuju area psikologis Rp 2.800, TLKM sempat tertekan turun ke Rp 2.750 pada sesi pagi, tetapi pada sore hari ditutup menguat di Rp 2.840 membentuk ekor bawah panjang dan body hijau solid. Ini menandakan penyerapan minat beli besar di bawah Rp 2.800.',
          takeaway:
            'Fokuslah pada lokasi kemunculan candle dan ukuran body vs shadow untuk memahami pergeseran kekuatan buyer dan seller.',
        },
        beginnerMistakes: [
          'Menghafal nama pola candlestick secara kaku lalu langsung beli di tengah tren turun tanpa melihat area Support.',
          'Mengabaikan timeframe: pola pada chart 5 menit jauh lebih lemah dan penuh noise dibanding chart harian (Daily).',
          'Masuk posisi sebelum candle selesai terbentuk (close)—ekor bisa berubah drastis menjelang penutupan sesi.',
        ],
        widgetType: 'candlestick-anatomy',
        widgetTitle: 'Simulator Interaktif Anatomi & Psikologi Candlestick',
        quiz: [
          {
            id: 'q-m2-1-1',
            question:
              'Apa arti psikologis dari candlestick dengan ekor bawah (lower shadow) yang sangat panjang di area Support?',
            options: [
              'Penjual masih menguasai pasar sepenuhnya tanpa perlawanan',
              'Harga sempat ditekan turun, namun pembeli masuk agresif dan mendorong harga kembali naik (rejection)',
              'Tidak ada transaksi sama sekali pada hari itu',
              'Saham pasti langsung mencapai ARA keesokan harinya',
            ],
            correctIndex: 1,
            explanation:
              'Ekor bawah panjang menunjukkan penolakan terhadap harga rendah: penjual mencoba menekan harga turun, tetapi permintaan beli cukup kuat untuk mengangkat harga kembali.',
          },
          {
            id: 'q-m2-1-2',
            question:
              'Kapan sebuah candle harian baru dianggap valid sebagai konfirmasi sinyal?',
            options: [
              'Tepat 5 menit setelah pasar buka',
              'Setelah candle tersebut resmi ditutup (market close)',
              'Saat masih bergerak naik-turun di siang hari',
              'Hanya pada hari Senin pagi',
            ],
            correctIndex: 1,
            explanation:
              'Bentuk akhir body dan shadow baru terkunci setelah periode candle berakhir; masuk terlalu cepat berisiko terkena fake signal.',
          },
        ],
        arenaSymbol: 'TLKM',
      },
      {
        id: 'm2-l2',
        slug: 'membaca-orderbook-bid-offer-fake-wall',
        number: 6,
        title: 'Cara Membaca Orderbook (Bid vs Offer), Antrean Lot, & Mendeteksi Tembok Palsu',
        duration: '16 mnt',
        level: 'Pemula–Menengah',
        summary:
          'Orderbook menunjukkan antrean minat beli (Bid) dan jual (Offer) secara real-time. Namun tidak semua antrean tebal itu asli—bandar sering memasang tembok palsu (spoofing) untuk memancing ritel.',
        sections: [
          {
            heading: 'Anatomi Bid, Offer, Spread, HAKA & HAKI',
            paragraphs: [
              'Kolom Bid di sebelah kiri menampilkan harga dan jumlah lot dari trader yang mengantre ingin membeli lebih murah. Kolom Offer (Ask) di sebelah kanan adalah antrean penjual yang memasang harga jual.',
            ],
            bullets: [
              'Spread: Selisih antara harga Bid tertinggi dan Offer terendah. Saham blue chip likuid biasanya punya spread tipis hanya 1 tick.',
              'HAKA (Hajar Kanan): Membeli langsung di harga Offer terendah agar order langsung tereksekusi instan.',
              'HAKI (Hajar Kiri): Menjual langsung ke harga Bid tertinggi agar barang cepat laku menjadi kas.',
            ],
          },
          {
            heading: 'Ciri Tembok Palsu (Fake Bid / Fake Offer)',
            paragraphs: [
              'Tembok palsu (spoofing) adalah antrean lot raksasa yang dipasang bukan untuk benar-benar dieksekusi, melainkan untuk memanipulasi psikologi trader ritel.',
            ],
            bullets: [
              'Fake Bid (Pancingan Naik): Antrean Bid tebal puluhan ribu lot dipasang tepat 1–2 tick di bawah harga berjalan agar ritel merasa aman dan ikut HAKA Offer—lalu saat tekanan jual muncul, tembok Bid tersebut tiba-tiba ditarik (withdraw) sebelum tersentuh.',
              'Fake Offer (Ganjalan Akumulasi): Tembok Offer tebal dipasang di satu level untuk menakut-nakuti pemegang saham agar menjual murah ke Bid bawah (HAKI), sementara si pemasang tembok diam-diam menampung di bawah.',
              'Cara Deteksi: Amati apakah lot tembok tersebut berkurang karena dimakan transaksi (running trade), atau langsung lenyap mendadak dalam satu detik sebelum harga menyentuhnya.',
            ],
            callout:
              'Jangan pernah mengambil keputusan beli hanya karena melihat "Bid lebih tebal dari Offer". Banyak saham yang rontok justru saat kolom Bid-nya terlihat sangat penuh.',
          },
        ],
        caseStudy: {
          title: 'Perbedaan Likuiditas Orderbook BBCA vs Saham Lapis Tiga',
          ticker: 'BBCA',
          scenario:
            'Pada saham lapis satu seperti BBCA, ketebalan Bid dan Offer tersebar alami ribuan lot di setiap fraksi karena partisipasi ribuan institusi dan ritel. Sebaliknya, pada saham lapis tiga yang sedang digoreng, sering muncul 1 antrean tunggal 100.000 lot di satu level Bid sementara level lain hanya berisi ratusan lot—dan antrean raksasa itu menghilang mendadak saat hampir terisi.',
          takeaway:
            'Selalu cocokkan perubahan antrean di Orderbook dengan Running Trade (transaksi yang benar-benar terjadi), bukan sekadar melihat angka antrean pasif.',
        },
        beginnerMistakes: [
          'Mengira Bid tebal berarti harga pasti naik dan Offer tebal berarti harga pasti turun.',
          'Langsung HAKA dalam jumlah besar pada saham berspread lebar (misal selisih bid-offer 3%–5%) sehingga langsung rugi saat entry.',
          'Tidak memeriksa running trade untuk melihat apakah transaksi benar-benar terjadi secara alami.',
        ],
        widgetType: 'orderbook-fake-wall',
        widgetTitle: 'Simulator Mini Orderbook BEI & Deteksi Fake Wall',
        quiz: [
          {
            id: 'q-m2-2-1',
            question:
              'Apa yang terjadi ketika seorang trader melakukan "HAKA" (Hajar Kanan)?',
            options: [
              'Memasang antrean beli di harga paling bawah',
              'Membeli langsung di harga Offer terendah agar eksekusi terjadi seketika',
              'Menjual saham di harga Bid tertinggi',
              'Membatalkan seluruh antrean order yang tertunda',
            ],
            correctIndex: 1,
            explanation:
              'HAKA berarti mengambil langsung antrean jual di sisi kanan (Offer) sehingga transaksi langsung cocok (match).',
          },
          {
            id: 'q-m2-2-2',
            question:
              'Tanda paling kuat bahwa sebuah antrean Bid raksasa di orderbook kemungkinan adalah Fake Bid adalah...',
            options: [
              'Spread harganya hanya 1 tick',
              'Antrean tersebut tiba-tiba ditarik/hilang sebelum tersentuh transaksi saat harga bergerak turun mendekatinya',
              'Sahamnya termasuk indeks LQ45',
              'Terjadi pada jam makan siang bursa',
            ],
            correctIndex: 1,
            explanation:
              'Pemasang Fake Bid tidak ingin ordernya benar-benar terisi, sehingga mereka melakukan withdraw tepat sebelum harga menyentuh level tersebut.',
          },
        ],
        arenaSymbol: 'GOTO',
      },
      {
        id: 'm2-l3',
        slug: 'support-resistance-dan-trendline',
        number: 7,
        title: 'Support, Resistance, & Trendline: Menentukan Area Beli dan Jual yang Logis',
        duration: '15 mnt',
        level: 'Pemula–Menengah',
        summary:
          'Support dan Resistance bukan garis tipis setepat satu tick, melainkan zona psikologis tempat minat beli dan minat jual historis berulang kali mengubah arah harga.',
        sections: [
          {
            heading: 'Memahami Zona Support, Resistance, dan Role Reversal',
            paragraphs: [
              'Support adalah area lantai di mana penurunan harga cenderung tertahan karena pembeli mulai menilai harga sudah menarik. Resistance adalah area atap di mana kenaikan sering tertahan oleh aksi ambil untung.',
              'Prinsip penting berikutnya adalah Role Reversal (Swap Zone): ketika Resistance kuat berhasil ditembus ke atas dengan valid, area bekas atap tersebut sering berubah fungsi menjadi lantai (Support baru).',
            ],
            bullets: [
              'Validitas Zona: Makin sering sebuah area memantulkan harga pada timeframe harian/mingguan, makin kuat makna psikologisnya.',
              'Gunakan Area, Bukan Angka Tunggal: Misalnya zona Support Rp 4.550–4.620, bukan hanya tepat Rp 4.600.',
              'Trendline Uptrend: Hubungkan minimal dua lembah (Higher Low) yang makin meninggi untuk melihat kemiringan tren naik.',
            ],
          },
          {
            heading: 'Cara Menggunakannya untuk Entry dan Stop Loss',
            paragraphs: [
              'Kesalahan umum pemula adalah membeli saat harga sudah terbang jauh dari Support dan tepat menabrak Resistance. Entry yang sehat dilakukan di dekat area Support atau setelah terjadi konfirmasi Breakout + Retest di atas Resistance.',
            ],
            callout:
              'Letakkan Stop Loss beberapa tick di bawah zona Support (bukan tepat di angka Support) agar posisi Anda tidak mudah tersapu oleh fluktuasi ekor harian.',
          },
        ],
        caseStudy: {
          title: 'Break & Retest pada Saham Perbankan Besar',
          ticker: 'BMRI',
          scenario:
            'BMRI beberapa kali tertahan di area Resistance Rp 5.800 selama sebulan. Ketika akhirnya berhasil menembus dan ditutup di Rp 5.950 dengan volume besar, harga sempat turun kembali menguji Rp 5.800–5.825 (Retest) sebelum melanjutkan reli. Area Rp 5.800 berubah menjadi Support baru.',
          takeaway:
            'Tidak perlu mengejar harga saat sudah melesat tinggi; sabar menunggu pantulan di Support atau fase Retest memberi rasio risiko terhadap imbal hasil yang jauh lebih sehat.',
        },
        beginnerMistakes: [
          'Memaksa menggambar terlalu banyak garis hingga grafik penuh sesak dan membingungkan.',
          'Membeli tepat di bawah tembok Resistance kuat tanpa menunggu konfirmasi breakout.',
          'Mengubah garis Support secara subjektif agar sesuai dengan posisi rugi yang sedang ditahan.',
        ],
        widgetType: 'sr-trendline',
        widgetTitle: 'Visual Interaktif Support, Resistance & Role Reversal',
        quiz: [
          {
            id: 'q-m2-3-1',
            question:
              'Apa yang dimaksud dengan konsep Role Reversal (Support Become Resistance / Resistance Become Support)?',
            options: [
              'Saham otomatis pindah dari Papan Utama ke Akselerasi',
              'Area Resistance yang berhasil ditembus ke atas cenderung berubah menjadi Support baru saat harga retest',
              'Volume transaksi selalu berbalik menjadi nol',
              'Pembeli dan penjual bertukar akun sekuritas',
            ],
            correctIndex: 1,
            explanation:
              'Level psikologis yang ditembus sering diuji ulang dari sisi berlawanan; bekas atap (Resistance) menjadi lantai pijakan (Support).',
          },
          {
            id: 'q-m2-3-2',
            question:
              'Di manakah penempatan Stop Loss yang lebih logis jika Anda membeli di dekat area Support?',
            options: [
              'Di atas harga entry saat ini',
              'Sedikit di bawah zona Support yang valid',
              'Tepat di harga beli agar tidak pernah rugi',
              'Tidak perlu Stop Loss karena pasti memantul',
            ],
            correctIndex: 1,
            explanation:
              'Jika harga menembus bersih ke bawah zona Support, alasan teknikal Anda membeli sudah batal sehingga risiko perlu dibatasi.',
          },
        ],
        arenaSymbol: 'BMRI',
      },
      {
        id: 'm2-l4',
        slug: 'volume-dan-moving-average-ma7-ma20-ma50',
        number: 8,
        title: 'Volume Transaksi & Moving Average (MA7, MA20, MA50) untuk Konfirmasi Tren',
        duration: '15 mnt',
        level: 'Pemula–Menengah',
        summary:
          'Harga menunjukkan ke mana pasar bergerak, sedangkan Volume menunjukkan seberapa serius uang besar mendukung pergerakan tersebut. Moving Average menyaring noise harga agar tren terlihat jelas.',
        sections: [
          {
            heading: 'Fungsi Volume sebagai Detektor Kebohongan Harga',
            paragraphs: [
              'Kenaikan harga yang menembus Resistance tetapi volumenya sepi (di bawah rata-rata 20 hari) rawan menjadi False Breakout atau jebakan beli. Sebaliknya, breakout yang disertai lonjakan volume >1,5x–2x rata-rata menandakan adanya partisipasi institusi atau akumulasi serius.',
            ],
            bullets: [
              'Uptrend Sehat: Harga naik dengan volume membesar, koreksi turun dengan volume mengecil.',
              'Sinyal Peringatan Distribusi: Harga gagal naik lagi di puncak meski volume sangat besar (churning / jualan di atas).',
            ],
          },
          {
            heading: 'Peran Praktis MA7, MA20, dan MA50 di Trading Arena',
            paragraphs: [
              'Simple Moving Average (SMA) menghitung rata-rata harga penutupan sejumlah hari ke belakang. Anda bisa langsung mengaktifkan indikator MA7 dan MA20 di TradingChart aplikasi ini.',
            ],
            bullets: [
              'MA7 (Jangka Pendek): Mengikuti momentum mingguan yang cepat—cocok untuk melihat akselerasi swing jangka pendek.',
              'MA20 (Tren Menengah / Bulanan): Acuan utama swing trader (±1 bulan hari bursa). Selama harga bertahan di atas MA20 yang menanjak, tren menengah masih positif.',
              'MA50 (Tren Utama / Kuartalan): Kompas tren institusional. Saham yang berada di bawah MA50 yang menukik turun sebaiknya dihindari untuk strategi tren naik.',
            ],
            callout:
              'Moving Average bekerja optimal saat pasar sedang trending (naik atau turun jelas). Saat pasar sideways datar, sinyal persilangan MA sering menipu (whipsaw).',
          },
        ],
        caseStudy: {
          title: 'Menggunakan MA7 & MA20 di Trading Arena untuk Saham BBCA',
          ticker: 'BBCA',
          scenario:
            'Saat harga BBCA terkoreksi ringan ke dekat garis MA20 dengan volume harian yang menyusut kecil, lalu muncul candle pantulan hijau menembus kembali ke atas MA7 dengan volume meningkat, skenario tersebut memberi titik masuk swing dengan risiko terukur.',
          takeaway:
            'Kombinasikan arah kemiringan MA20 sebagai filter tren dan konfirmasi lonjakan volume sebelum masuk posisi.',
        },
        beginnerMistakes: [
          'Membeli saham hanya karena MA7 memotong ke atas MA20 (Golden Cross) saat kondisi harga masih sideways sempit.',
          'Mengabaikan volume ketika mengejar saham yang tiba-tiba breakout.',
          'Menambahkan terlalu banyak indikator oscillator hingga melupakan struktur harga dan tren utama.',
        ],
        widgetType: 'ma-volume-sim',
        widgetTitle: 'Simulasi Interaktif Konfirmasi Tren MA7 / MA20 & Volume',
        quiz: [
          {
            id: 'q-m2-4-1',
            question:
              'Kombinasi pergerakan harga dan volume mana yang paling mencerminkan Uptrend sehat?',
            options: [
              'Harga naik dengan volume sepi, harga turun dengan volume meledak',
              'Harga naik disertai peningkatan volume, koreksi turun disertai penyusutan volume',
              'Volume selalu konstan nol setiap hari',
              'Harga turun terus dengan volume membesar',
            ],
            correctIndex: 1,
            explanation:
              'Dalam uptrend sehat, minat beli mendorong volume saat harga naik, sementara saat koreksi hanya sedikit pelaku yang menjual (profit taking wajar).',
          },
          {
            id: 'q-m2-4-2',
            question:
              'Mengapa Moving Average sering menghasilkan sinyal palsu (whipsaw) pada kondisi pasar sideways datar?',
            options: [
              'Karena MA adalah indikator pengikut tren (lagging) yang bergantung pada pergerakan searah',
              'Karena BEI melarang penggunaan MA saat sideways',
              'Karena volume saham menjadi negatif',
              'Karena timeframe Daily tidak memiliki harga penutupan',
            ],
            correctIndex: 0,
            explanation:
              'Saat harga bergerak mendatar dalam rentang sempit, rata-rata harga berpotongan berulang kali tanpa menghasilkan kelanjutan tren.',
          },
        ],
        arenaSymbol: 'BBCA',
      },
    ],
  },
];

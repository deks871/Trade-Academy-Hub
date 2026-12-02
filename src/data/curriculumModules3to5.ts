import type { CurriculumModule } from './curriculumTypes';

export const MODULES_3_TO_5: CurriculumModule[] = [
  {
    id: 'fundamental-praktis',
    order: 3,
    title: 'Modul 3: Fundamental Praktis & Valuasi Emiten',
    subtitle:
      'Menyaring saham sehat dalam 10 menit, membedakan saham murah berkualitas vs value trap, membaca sentimen makro BI-Rate/komoditas, hingga corporate action.',
    badge: 'Modul 03',
    levelTag: 'Menengah',
    lessons: [
      {
        id: 'm3-l1',
        slug: 'membaca-laporan-keuangan-10-menit',
        number: 9,
        title: 'Membaca Laporan Keuangan dalam 10 Menit (Pendapatan, Laba Bersih, Arus Kas, & DER)',
        duration: '16 mnt',
        level: 'Menengah',
        summary:
          'Anda tidak perlu menjadi akuntan untuk menyaring laporan keuangan emiten BEI. Cukup periksa 4 pos utama: pertumbuhan penjualan, kualitas laba bersih, arus kas operasi, dan beban utang (DER).',
        sections: [
          {
            heading: '4 Pos Pemeriksaan Cepat Laporan Keuangan Kuartalan',
            paragraphs: [
              'Laporan keuangan yang terbit setiap kuartal (Q1, Q2, Q3, FY) di keterbukaan informasi BEI dapat diperiksa secara sistematis dalam 10 menit menggunakan perbandingan Year-on-Year (YoY) terhadap periode yang sama tahun lalu.',
            ],
            bullets: [
              'Pendapatan (Revenue): Pastikan penjualan inti tumbuh positif YoY. Perusahaan sehat tidak hanya menaikkan laba dari penjualan aset satu kali.',
              'Laba Bersih (Net Income): Cek apakah margin laba stabil atau justru tergerus oleh beban bunga dan biaya operasional.',
              'Arus Kas Operasi (Operating Cash Flow / CFO): Pos paling jujur. Laba bersih tinggi tetapi CFO negatif terus-menerus menandakan uang masih nyangkut di piutang atau persediaan.',
              'Debt-to-Equity Ratio (DER): Membandingkan total utang terhadap modal sendiri. Untuk sektor non-perbankan, DER < 1,0x tergolong konservatif dan tahan menghadapi era suku bunga tinggi.',
            ],
          },
          {
            heading: 'Catatan Khusus untuk Sektor Perbankan',
            paragraphs: [
              'Bank seperti BBCA, BBRI, dan BMRI secara alami memiliki DER tinggi karena tabungan nasabah dicatat sebagai liabilitas. Untuk bank, indikator kesehatan utamanya adalah NIM (Net Interest Margin), pertumbuhan kredit, CASA (dana murah), dan NPL (kredit bermasalah).',
            ],
            callout:
              'Aturan Praktis: Jangan hanya tergiur laba bersih yang melonjak jika Arus Kas Operasinya negatif—periksa catatan kaki untuk memastikan laba bukan berasal dari keuntungan selisih kurs atau jual aset.',
          },
        ],
        caseStudy: {
          title: 'Memeriksa Kualitas Laba vs Arus Kas pada Emiten Infrastruktur & Konsumer',
          ticker: 'TLKM',
          scenario:
            'Dua emiten sama-sama melaporkan kenaikan laba bersih 15% YoY. Emiten A (seperti profil emiten telekomunikasi besar TLKM) memiliki Arus Kas Operasi yang lebih besar daripada laba bersihnya dan DER terkendali, sedangkan Emiten B memiliki Arus Kas Operasi minus karena piutang proyek menumpuk dan utang jangka pendek terus bertambah.',
          takeaway:
            'Arus Kas Operasi positif dan utang berbunga yang terkendali adalah pembeda utama antara bisnis pencetak uang nyata dan bisnis yang rapuh likuiditasnya.',
        },
        beginnerMistakes: [
          'Membeli saham hanya karena melihat persentase kenaikan laba QoQ musiman tanpa membandingkan YoY.',
          'Menyamakan standar DER sektor manufaktur dengan sektor perbankan.',
          'Mengabaikan Laporan Arus Kas (Cash Flow Statement) saat menganalisis emiten berutang besar.',
        ],
        widgetType: 'financial-report-10m',
        widgetTitle: 'Scanner Laporan Keuangan 10 Menit (4 Pos Utama)',
        quiz: [
          {
            id: 'q-m3-1-1',
            question:
              'Mengapa Arus Kas Operasi (Operating Cash Flow) penting diperiksa bersama Laba Bersih?',
            options: [
              'Karena Arus Kas Operasi menunjukkan uang tunai riil yang masuk dari aktivitas bisnis inti, bukan sekadar laba akuntansi',
              'Karena BEI mewajibkan DER selalu bernilai nol',
              'Karena Laba Bersih selalu lebih kecil dari pajak dividen',
              'Agar bisa menentukan fraksi harga saham',
            ],
            correctIndex: 0,
            explanation:
              'Laba bersih berbasis akrual bisa terlihat tinggi meski kas belum diterima, sedangkan Operating Cash Flow memverifikasi arus kas nyata dari operasi bisnis.',
          },
          {
            id: 'q-m3-1-2',
            question:
              'Mengapa rasio DER pada saham perbankan seperti BBCA atau BBRI tidak bisa dinilai dengan standar perusahaan manufaktur?',
            options: [
              'Karena bank tidak membayar pajak',
              'Karena dana simpanan nasabah (tabungan/deposito) tercatat sebagai liabilitas bank',
              'Karena bank tidak memiliki ekuitas',
              'Karena bank tidak menerbitkan laporan keuangan',
            ],
            correctIndex: 1,
            explanation:
              'Model bisnis bank menghimpun dana pihak ketiga sebagai liabilitas untuk disalurkan menjadi kredit, sehingga struktur DER bank wajar jauh lebih tinggi.',
          },
        ],
        arenaSymbol: 'TLKM',
      },
      {
        id: 'm3-l2',
        slug: 'rasio-valuasi-per-pbv-roe-dividend-yield',
        number: 10,
        title: 'Rasio Valuasi Kunci: PER, PBV, ROE, & Dividend Yield (Vs Value Trap)',
        duration: '16 mnt',
        level: 'Menengah',
        summary:
          'Harga saham murah secara nominal atau PER rendah belum tentu layak dibeli. Pelajari cara menggabungkan valuasi (PER, PBV) dengan profitabilitas (ROE) agar tidak terjebak value trap.',
        sections: [
          {
            heading: 'Empat Rasio Utama & Cara Menggabungkannya',
            paragraphs: [
              'Valuasi bertujuan menilai apakah harga saham saat ini tergolong wajar, terdiskon, atau terlalu mahal dibandingkan kinerja keuangannya.',
            ],
            bullets: [
              'PER (Price-to-Earnings Ratio): Harga saham dibagi laba per saham (EPS). Mengukur berapa tahun modal kembali jika laba tetap (umumnya menarik jika di bawah rata-rata historis 5 tahunnya dan bisnis masih tumbuh).',
              'PBV (Price-to-Book Value): Harga saham dibagi nilai buku ekuitas per saham. Sangat berguna untuk menilai bank dan saham siklikal.',
              'ROE (Return on Equity): Laba bersih dibagi ekuitas (%). Mengukur efisiensi manajemen memutar modal pemegang saham—emiten berkualitas biasanya menjaga ROE konsisten > 12%–15%.',
              'Dividend Yield: Dividen per saham dibagi harga saham saat ini (%). Menarik bila konsisten dan dibayar dari arus kas sehat.',
            ],
          },
          {
            heading: 'Membedakan Saham Murah Berkualitas vs Value Trap',
            paragraphs: [
              'Value Trap adalah saham yang terlihat "sangat murah" (misal PER 3x atau PBV 0,4x), tetapi harganya terus turun selama bertahun-tahun karena bisnis intinya menyusut, kalah bersaing, atau labanya terus menurun.',
            ],
            bullets: [
              'Saham Murah Berkualitas: PER/PBV di bawah rata-rata historis, namun ROE tetap tinggi (>12%), pendapatan bertumbuh, dan utang aman.',
              'Value Trap: PER/PBV rendah karena pasar sudah menghargai prospek yang memburuk—laba terus turun tiap tahun, arus kas seret, atau tata kelola buruk.',
            ],
            callout:
              'Jangan pernah membeli hanya karena "PBV < 1x". Selalu tanyakan: apakah ROE-nya kuat dan apakah pendapatannya masih bertumbuh?',
          },
        ],
        caseStudy: {
          title: 'Perbandingan Valuasi Bank Premium (BBCA) vs Saham Siklikal Murah',
          ticker: 'BBCA',
          scenario:
            'BBCA hampir selalu diperdagangkan di PBV 3x–4x (terlihat lebih mahal dibanding bank kecil ber-PBV 0,6x). Namun BBCA menjaga ROE tinggi (~20%+), CASA terbesar, dan NPL rendah secara konsisten. Sebaliknya, beberapa bank mini ber-PBV 0,5x justru memiliki ROE < 3% sehingga harganya stagnan bertahun-tahun.',
          takeaway:
            'Bandingkan valuasi suatu emiten dengan rata-rata historis dirinya sendiri serta kualitas ROE-nya, bukan sekadar mencari angka PBV atau PER terkecil.',
        },
        beginnerMistakes: [
          'Membeli saham ber-PER 2x tanpa mengecek bahwa laba tinggi tahun lalu berasal dari keuntungan penjualan tanah satu kali.',
          'Menganggap saham berharga Rp 100 pasti lebih murah daripada saham berharga Rp 9.000.',
          'Mengabaikan konsistensi ROE dalam 3–5 tahun terakhir.',
        ],
        widgetType: 'valuation-screener',
        widgetTitle: 'Komparator Interaktif: Saham Berkualitas vs Value Trap',
        quiz: [
          {
            id: 'q-m3-2-1',
            question:
              'Mengapa saham dengan PBV 0,4x dan PER 4x tetap bisa disebut "Value Trap"?',
            options: [
              'Karena fraksi harganya terlalu kecil',
              'Karena valuasi murahnya disebabkan kinerja bisnis & laba yang terus memburuk tanpa katalis pemulihan',
              'Karena saham tersebut membagikan dividen terlalu rutin',
              'Karena ROE perusahaan di atas 25% setiap tahun',
            ],
            correctIndex: 1,
            explanation:
              'Value trap tampak murah di atas kertas, tetapi fundamentalnya terus melemah sehingga pasar tidak bersedia memberi valuasi lebih tinggi.',
          },
          {
            id: 'q-m3-2-2',
            question:
              'Rasio mana yang paling tepat untuk mengukur seberapa efektif manajemen menghasilkan laba dari modal pemegang saham?',
            options: ['PBV', 'ROE', 'Fraksi Harga', 'DER'],
            correctIndex: 1,
            explanation:
              'Return on Equity (ROE) = Laba Bersih / Ekuitas, menunjukkan tingkat efisiensi pengembalian atas modal pemegang saham.',
          },
        ],
        arenaSymbol: 'BBCA',
      },
      {
        id: 'm3-l3',
        slug: 'dampak-suku-bunga-kurs-rupiah-dan-komoditas',
        number: 11,
        title: 'Dampak Suku Bunga BI/The Fed, Nilai Tukar Rupiah, & Harga Komoditas terhadap Sektor Saham Indonesia',
        duration: '15 mnt',
        level: 'Menengah',
        summary:
          'Pergerakan indeks IHSG dan rotasi sektoral di Indonesia sangat dipengaruhi kebijakan suku bunga Bank Indonesia & The Fed, stabilitas kurs USD/IDR, serta siklus harga komoditas global.',
        sections: [
          {
            heading: 'Suku Bunga (BI-Rate & Fed Funds Rate) & Aliran Dana Asing',
            paragraphs: [
              'Investor institusi asing masih memiliki porsi kepemilikan signifikan di saham-saham big caps BEI. Ketika suku bunga global (The Fed) tinggi, dana cenderung mengalir ke aset dolar AS yang aman, menekan IHSG dan kurs Rupiah. Sebaliknya, siklus pemangkasan suku bunga BI dan The Fed menjadi bahan bakar reli pasar saham.',
            ],
            bullets: [
              'Suku Bunga Turun: Positif kuat bagi sektor Properti, Konsumer, Otomotif (ASII), Teknologi (GOTO), dan Perbankan karena bunga KPR/kredit lebih terjangkau.',
              'Suku Bunga Naik/Tinggi: Menekan margin emiten berutang tinggi, namun bank besar dengan dana murah (CASA) kuat relatif lebih defensif.',
            ],
          },
          {
            heading: 'Kurs USD/IDR & Siklus Komoditas (Batu Bara, Nikel, CPO, Emas)',
            paragraphs: [
              'Indonesia merupakan eksportir komoditas utama. Perubahan kurs dan harga komoditas menciptakan pemenang dan pecundang sektoral yang berbeda:',
            ],
            bullets: [
              'Rupiah Melemah (USD Menguat): Emiten eksportir berpendapatan USD (komoditas/emas) mendapat windfall pendapatan dalam Rupiah, sementara emiten pengimpor bahan baku (farmasi, ritel impor, manufaktur komponen) mengalami tekanan biaya.',
              'Harga Emas / Batu Bara / CPO Naik: Mendorong kenaikan laba emiten pertambangan dan perkebunan terkait—namun ingat sifatnya siklikal: saat harga komoditas berbalik turun, sahamnya ikut terkoreksi.',
            ],
            callout:
              'Gunakan panel pembanding Global Benchmarks di halaman Simulasi (IHSG, Emas/GC=F, BTC) untuk mengamati sentimen makro secara langsung.',
          },
        ],
        caseStudy: {
          title: 'Rotasi Sektor Saat Ekspektasi Penurunan Suku Bunga & Pelemahan Dolar',
          ticker: 'ASII',
          scenario:
            'Ketika inflasi melandai dan bank sentral memberi sinyal pemangkasan suku bunga, sektor sensitif bunga seperti perbankan (BBRI, BMRI), otomotif & pembiayaan (ASII), serta teknologi (GOTO) biasanya mengalami aliran masuk dana lebih cepat dibanding sektor defensif murni.',
          takeaway:
            'Menyelaraskan pilihan sektor saham dengan fase siklus suku bunga dan komoditas membuat peluang keberhasilan analisis jauh lebih tinggi.',
        },
        beginnerMistakes: [
          'Membeli saham komoditas siklikal dengan valuasi PER super rendah tepat di puncak siklus harga komoditas sebelum harga komoditas berbalik turun.',
          'Mengabaikan arah USD/IDR dan kebijakan BI-Rate saat memilih saham berutang valas (USD) tinggi.',
        ],
        widgetType: 'macro-sector-matrix',
        widgetTitle: 'Matriks Interaktif Dampak Makro (BI-Rate, USD/IDR, Komoditas)',
        quiz: [
          {
            id: 'q-m3-3-1',
            question:
              'Sektor mana yang paling diuntungkan ketika siklus pemangkasan suku bunga BI-Rate dimulai?',
            options: [
              'Sektor properti, otomotif/pembiayaan, dan teknologi karena biaya pinjaman menurun',
              'Hanya emiten yang tidak punya aktivitas bisnis',
              'Hanya perusahaan dengan beban bunga naik',
              'Tidak berdampak pada sektor mana pun',
            ],
            correctIndex: 0,
            explanation:
              'Penurunan suku bunga menurunkan beban bunga kredit KPR/kendaraan serta biaya pendanaan perusahaan bertumbuh.',
          },
          {
            id: 'q-m3-3-2',
            question:
              'Apa dampak utama penguatan tajam kurs USD terhadap Rupiah (Rupiah melemah) bagi emiten yang mengimpor mayoritas bahan bakunya dalam USD?',
            options: [
              'Biaya produksi naik sehingga berpotensi menekan margin laba',
              'Laba bersih otomatis berlipat ganda',
              'Fraksi harga saham berubah menjadi USD',
              'Utang dalam Rupiah langsung lunas',
            ],
            correctIndex: 0,
            explanation:
              'Importir harus mengeluarkan lebih banyak Rupiah untuk membayar bahan baku dalam USD, sehingga margin keuntungan bisa tertekan.',
          },
        ],
        arenaSymbol: 'ASII',
      },
      {
        id: 'm3-l4',
        slug: 'corporate-action-right-issue-stock-split-buyback-tender-offer',
        number: 12,
        title: 'Corporate Action: Right Issue, Stock Split, Buyback, & Tender Offer',
        duration: '15 mnt',
        level: 'Menengah',
        summary:
          'Aksi korporasi mengubah jumlah saham beredar, struktur modal, atau kepemilikan emiten. Memahami mekanismenya menyelamatkan Anda dari dilusi kepemilikan atau salah tafsir harga teoritis.',
        sections: [
          {
            heading: 'Empat Corporate Action Paling Sering di BEI',
            paragraphs: [
              'Emiten secara berkala melakukan aksi korporasi untuk ekspansi, menjaga likuiditas saham, atau perubahan pengendali. Setiap aksi membawa konsekuensi langsung ke harga dan porsi kepemilikan Anda:',
            ],
            bullets: [
              'Right Issue (HMETD): Penerbitan saham baru dengan hak memesan terlebih dahulu bagi pemegang saham lama. Jika dana dipakai untuk ekspansi produktif/akuisisi sehat, dampaknya positif; jika untuk menambal utang kronis, investor sering terkena dilusi bila tidak menebus haknya.',
              'Stock Split (Pemecahan Nilai Saham): Misal rasio 1:5 membuat harga Rp 10.000 menjadi Rp 2.000 dan jumlah lot Anda menjadi 5x lipat. Total nilai investasi tidak berubah, tetapi saham menjadi lebih terjangkau dan likuid bagi ritel.',
              'Share Buyback: Perusahaan membeli kembali sahamnya di pasar karena manajemen menilai harga saat ini terlalu murah (undervalued). Biasanya menjadi sentimen positif penopang harga.',
              'Tender Offer: Penawaran pembelian saham publik oleh pengendali baru (Mandatory Tender Offer saat akuisisi) atau dalam proses Go Private (Voluntary Tender Offer) pada harga tertentu.',
            ],
          },
          {
            heading: 'Menghitung Harga Teoritis Pasca Right Issue / Stock Split',
            paragraphs: [
              'Jangan panik melihat harga saham tampak "turun 50%" di pagi hari Ex-Date Stock Split 1:2 atau Right Issue harga diskon—itu adalah penyesuaian harga teoritis oleh bursa agar total kapitalisasi tetap seimbang.',
            ],
            callout:
              'Cek selalu prospektus ringkas Right Issue di keterbukaan informasi IDX untuk melihat tujuan penggunaan dana dan siapa pembeli siaga (standby buyer)-nya.',
          },
        ],
        caseStudy: {
          title: 'Dampak Likuiditas Stock Split & Sinyal Kepercayaan dari Buyback',
          ticker: 'BBRI',
          scenario:
            'Saat saham perbankan besar seperti BBCA atau BBRI melakukan stock split di masa lalu, harga nominal per lot turun menjadi jauh lebih terjangkau bagi investor ritel baru sehingga likuiditas harian meningkat. Sementara ketika emiten besar mengumumkan buyback saat IHSG terkoreksi tajam, langkah tersebut memberi pesan kepercayaan manajemen bahwa valuasi pasar sudah di bawah nilai wajarnya.',
          takeaway:
            'Selalu pahami tujuan di balik aksi korporasi—stock split bukan pembagian bonus gratis, dan right issue harus dinilai dari tujuan penggunaan dananya.',
        },
        beginnerMistakes: [
          'Mengira Stock Split membuat kekayaan otomatis berlipat ganda, padahal nilai total aset tetap sama sebelum ada kenaikan pasar.',
          'Membiarkan hak Right Issue (HMETD) hangus begitu saja tanpa ditebus atau dijual di pasar tunai/HMETD pada periode perdagangan hak.',
          'Menganggap semua Right Issue pasti menaikkan harga saham tanpa membaca prospektus penggunaan dana.',
        ],
        widgetType: 'corp-action-sim',
        widgetTitle: 'Simulator Dampak Corporate Action (Stock Split, Right Issue, Buyback)',
        quiz: [
          {
            id: 'q-m3-4-1',
            question:
              'Jika Anda memiliki 10 lot saham berharga Rp 8.000 lalu emiten melakukan Stock Split 1:4, apa yang terjadi pada portofolio Anda tepat saat Ex-Date?',
            options: [
              'Menjadi 40 lot dengan harga teoritis Rp 2.000 (total nilai aset tetap Rp 8.000.000)',
              'Tetap 10 lot dengan harga Rp 2.000 (rugi 75%)',
              'Menjadi 40 lot dengan harga Rp 8.000 (untung 4x lipat otomatis)',
              'Saham otomatis dijual ke RDN',
            ],
            correctIndex: 0,
            explanation:
              'Stock split memecah jumlah lembar dan harga secara proporsional sehingga nilai total awal tetap sama.',
          },
          {
            id: 'q-m3-4-2',
            question:
              'Apa risiko bagi pemegang saham lama jika memilih tidak menebus hak maupun tidak menjual haknya saat perusahaan melakukan Right Issue (HMETD)?',
            options: [
              'Persentase kepemilikan dan nilainya terdilusi oleh penerbitan saham baru',
              'Mendapat dividen dua kali lipat',
              'Bebas pajak penjualan selamanya',
              'Rekening RDN otomatis tertutup',
            ],
            correctIndex: 0,
            explanation:
              'Karena jumlah saham beredar bertambah di harga tebus diskon, pemegang saham yang tidak berpartisipasi mengalami dilusi kepemilikan.',
          },
        ],
        arenaSymbol: 'BBRI',
      },
    ],
  },
  {
    id: 'manajemen-risiko-psikologi',
    order: 4,
    title: 'Modul 4: Manajemen Risiko & Psikologi Trading',
    subtitle:
      'Pondasi ketahanan akun: menghitung lot dari batas risiko 1%–2%, disiplin SL/TP minimal 1:2, mengatasi bias psikologis, serta menyusun Trading Plan & Journal.',
    badge: 'Modul 04',
    levelTag: 'Wajib Dikuasai',
    lessons: [
      {
        id: 'm4-l1',
        slug: 'position-sizing-dan-aturan-risiko-1-2-persen',
        number: 13,
        title: 'Position Sizing & Aturan Risiko Maksimal 1%–2% per Transaksi',
        duration: '15 mnt',
        level: 'Wajib Dikuasai',
        summary:
          'Penyebab utama trader pemula bangkrut bukanlah strategi analisisnya, melainkan masuk terlalu besar (all-in) pada satu saham. Aturan 1%–2% menjaga akun tetap selamat meski mengalami rentetan kerugian.',
        sections: [
          {
            heading: 'Matematika Ketahanan Modal: Mengapa Maksimal 1%–2%',
            paragraphs: [
              'Bayangkan Anda merisikokan 25% modal dalam satu posisi lalu rugi 4 kali beruntun—modal Anda nyaris habis dan butuh kenaikan ratusan persen untuk kembali impas. Sebaliknya, dengan risiko maksimal 1% per transaksi, bahkan jika Anda salah 10 kali berturut-turut, modal Anda masih tersisa ~90% dan mudah dipulihkan.',
            ],
            bullets: [
              'Rumus Risiko Rupiah Maksimal: Modal Total × 1% (atau 2%). Contoh modal Rp 100.000.000 → risiko maksimal Rp 1.000.000 per trade.',
              'Rumus Position Sizing BEI: Jumlah Lot = Risiko Maksimal (Rp) ÷ ((Harga Entry − Harga Stop Loss) × 100).',
              'Artinya, makin jauh jarak Stop Loss Anda, makin sedikit lot yang boleh dibeli—bukan sebaliknya.',
            ],
          },
          {
            heading: 'Contoh Hitungan Cepat dengan Modal Demo Rp 100 Juta',
            paragraphs: [
              'Misal modal Anda Rp 100.000.000 dengan batas risiko 1% = Rp 1.000.000. Anda ingin membeli BBCA di Rp 9.500 dengan rencana Stop Loss di Rp 9.250 (risiko Rp 250/lembar atau Rp 25.000/lot). Maka ukuran posisi maksimal yang aman adalah Rp 1.000.000 ÷ Rp 25.000 = 40 lot.',
            ],
            callout:
              'Risiko 1% bukan berarti Anda hanya boleh belanja senilai 1% dari modal (Rp 1 juta). Anda boleh membeli saham senilai Rp 38 juta (40 lot), selama kerugiannya jika terkena Stop Loss tetap terkunci di Rp 1 juta (1% modal).',
          },
        ],
        caseStudy: {
          title: 'Dampak All-In Tanpa Position Sizing vs Aturan 1% di Pasar Volatil',
          ticker: 'GOTO',
          scenario:
            'Trader A menaruh 100% modalnya di satu saham volatil tanpa Stop Loss lalu saham turun 30%—butuh kenaikan +42,8% hanya untuk balik modal. Trader B membagi risikonya dengan aturan 1,5% per posisi; meski skenario teknikalnya gagal di saham tersebut, total ekuitasnya hanya berkurang 1,5% dan ia tetap punya kas untuk peluang berikutnya.',
          takeaway:
            'Lindungi sisi bawah (downside) lebih dulu sebelum memikirkan potensi profit—itu tugas utama Position Sizing.',
        },
        beginnerMistakes: [
          'Menentukan jumlah lot berdasarkan perasaan ("kayaknya 50 lot pas") tanpa menghitung jarak Stop Loss.',
          'Menggandakan ukuran lot saat sedang rugi untuk cepat balik modal (Martingale)—cara tercepat menghancurkan portofolio.',
          'Menyamakan alokasi uang tunai dengan persentase risiko kerugian.',
        ],
        widgetType: 'position-sizing-sim',
        widgetTitle: 'Kalkulator Interaktif Position Sizing 1%–2% BEI',
        quiz: [
          {
            id: 'q-m4-1-1',
            question:
              'Jika modal total Anda Rp 100.000.000, batas risiko 1% (Rp 1.000.000), harga beli Rp 5.000 dan Stop Loss Rp 4.800 (risiko Rp 200/lembar = Rp 20.000/lot), berapa lot maksimal yang aman dibeli?',
            options: ['5 lot', '20 lot', '50 lot', '200 lot'],
            correctIndex: 2,
            explanation:
              'Lot = Rp 1.000.000 ÷ ((5.000 - 4.800) × 100) = Rp 1.000.000 ÷ Rp 20.000 = 50 lot.',
          },
          {
            id: 'q-m4-1-2',
            question:
              'Jika sebuah akun mengalami kerugian (drawdown) sebesar 50%, berapa persen keuntungan yang dibutuhkan dari sisa modal untuk kembali ke titik awal?',
            options: ['50%', '75%', '100%', '25%'],
            correctIndex: 2,
            explanation:
              'Dari Rp 100 juta turun 50% menjadi Rp 50 juta; untuk kembali ke Rp 100 juta dibutuhkan kenaikan Rp 50 juta (+100% dari Rp 50 juta).',
          },
        ],
        arenaSymbol: 'BBCA',
      },
      {
        id: 'm4-l2',
        slug: 'stop-loss-take-profit-risk-reward-1-2',
        number: 14,
        title: 'Menentukan Stop Loss (SL), Take Profit (TP), & Risk-to-Reward Ratio Minimal 1:2',
        duration: '14 mnt',
        level: 'Wajib Dikuasai',
        summary:
          'Anda tidak perlu menang 80% setiap saat untuk menghasilkan uang di pasar saham. Dengan Risk-to-Reward Ratio minimal 1:2, win rate 40% saja sudah mampu menghasilkan pertumbuhan modal positif.',
        sections: [
          {
            heading: 'Matematika Risk-to-Reward Ratio (R:R)',
            paragraphs: [
              'Risk-to-Reward Ratio membandingkan potensi kerugian hingga Stop Loss (1R) dengan target keuntungan hingga Take Profit.',
            ],
            bullets: [
              'R:R 1:1 → Risiko 5% untuk mengejar profit 5%. Setelah dipotong fee transaksi (~0,40%), butuh win rate > 52% hanya untuk impas.',
              'R:R 1:2 → Risiko 4% untuk mengejar target 8%. Dalam 10 transaksi dengan 4 kali menang (+32%) dan 6 kali kalah (-24%), hasil bersih Anda tetap +8%!',
              'R:R 1:3 → Risiko 3% untuk target 9%. Cukup benar 3 dari 10 kali (+27% vs -21%) sudah membukukan profit.',
            ],
          },
          {
            heading: 'Menentukan Titik SL & TP Berdasarkan Struktur Harga (Bukan Angka Acak)',
            paragraphs: [
              'Jangan memasang SL sekadar "pokoknya -3%" jika level Support sebenarnya berada di -4,5%. Tempatkan SL di titik di mana skenario teknikal Anda terbukti salah (di bawah Support), dan cek apakah jarak menuju Resistance terdekat memberi ruang target minimal 2× jarak SL tersebut. Jika tidak, lewati (skip) saham itu!',
            ],
            callout:
              'Di Trading Arena (/simulasi), Anda dapat langsung mengisi Stop Loss dan Take Profit saat order beli—sistem akan mengeksekusi jual otomatis jika harga menyentuh batas tersebut.',
          },
        ],
        caseStudy: {
          title: 'Simulasi Setup R:R 1:2 pada Saham BBRI',
          ticker: 'BBRI',
          scenario:
            'BBRI berada di dekat Support Rp 4.600 dengan Resistance di Rp 4.920. Jika Anda entry di Rp 4.650, pasang SL di bawah Support pada Rp 4.550 (risiko Rp 100) dan TP di Rp 4.880 sebelum tembok Resistance (target Rp 230), maka Risk-to-Reward Anda adalah 1 : 2,3.',
          takeaway:
            'Kualitas seleksi setup (hanya mengambil peluang dengan R:R ≥ 1:2) jauh lebih menentukan hasil jangka panjang daripada menebak-nebak arah pasar setiap menit.',
        },
        beginnerMistakes: [
          'Menggeser Stop Loss turun makin jauh saat harga mendekati SL ("tunggu sebentar lagi pasti mantul").',
          'Mengambil profit terlalu cepat saat baru naik +1%, tetapi membiarkan posisi rugi membesar hingga -15%.',
          'Masuk posisi ketika harga sudah mendekati Resistance sehingga potensi TP lebih kecil daripada jarak ke SL (R:R buruk).',
        ],
        widgetType: 'rr-ratio-sim',
        widgetTitle: 'Visual Interaktif Expectancy: Risk/Reward 1:2 vs 1:1',
        quiz: [
          {
            id: 'q-m4-2-1',
            question:
              'Dengan Risk-to-Reward Ratio 1:2 (risiko Rp 1 juta, target profit Rp 2 juta), jika dalam 10 transaksi Anda hanya menang 4 kali dan kalah 6 kali, bagaimana hasil akhirnya (sebelum fee)?',
            options: [
              'Rugi Rp 2 juta',
              'Impas Rp 0',
              'Profit +Rp 2 juta',
              'Rugi Rp 6 juta',
            ],
            correctIndex: 2,
            explanation:
              '4 kali menang × Rp 2 juta = +Rp 8 juta; 6 kali kalah × Rp 1 juta = -Rp 6 juta; hasil bersih +Rp 2 juta.',
          },
          {
            id: 'q-m4-2-2',
            question:
              'Apa tindakan yang tepat jika hasil analisis menunjukkan jarak ke Resistance terdekat lebih sempit daripada jarak ke Stop Loss (R:R di bawah 1:1)?',
            options: [
              'Tetap beli dengan lot lebih besar',
              'Menunda / melewati (skip) setup tersebut dan mencari saham lain dengan R:R ≥ 1:2',
              'Menghapus Stop Loss agar R:R terlihat besar',
              'Menggeser target TP jauh menembus Resistance tanpa alasan',
            ],
            correctIndex: 1,
            explanation:
              'Disiplin melewatkan setup dengan R:R buruk menjaga ekspektasi matematis portofolio tetap positif.',
          },
        ],
        arenaSymbol: 'BBRI',
      },
      {
        id: 'm4-l3',
        slug: 'mengendalikan-fomo-revenge-trading-disposition-effect',
        number: 15,
        title: 'Mengendalikan FOMO, Revenge Trading, & Disposition Effect',
        duration: '14 mnt',
        level: 'Wajib Dikuasai',
        summary:
          'Musuh terbesar seorang trader sering kali bukan kondisi pasar, melainkan dorongan emosionalnya sendiri: takut ketinggalan kereta (FOMO), balas dendam setelah rugi, dan enggan memotong kerugian.',
        sections: [
          {
            heading: 'Tiga Jebakan Psikologis Klasik di Pasar Saham',
            paragraphs: [
              'Penelitian perilaku keuangan menunjukkan manusia secara alami bereaksi tidak simetris terhadap rasa sakit kerugian dibanding kesenangan keuntungan:',
            ],
            bullets: [
              'FOMO (Fear of Missing Out): Mengejar saham yang sudah naik +15%–20% dalam sehari karena melihat tangkapan layar cuan orang lain di media sosial—akhirnya membeli tepat di puncak saat pelaku awal mulai jualan.',
              'Revenge Trading: Setelah terkena Stop Loss, emosi memuncak dan langsung membuka posisi baru secara terburu-buru dengan lot lebih besar demi "menutup rugi hari ini juga".',
              'Disposition Effect: Kecenderungan terburu-buru menjual saham pemenang saat baru untung kecil (takut cuannya hilang), namun menahan saham pecundang berbulan-bulan hingga rugi dalam ("belum rugi kalau belum dijual").',
            ],
          },
          {
            heading: 'Protokol Praktis Menjinakkan Emosi',
            paragraphs: [
              'Emosi tidak bisa dihilangkan sepenuhnya, tetapi bisa dibatasi dengan sistem aturan mekanis sebelum jam bursa buka:',
            ],
            bullets: [
              'Aturan Pendinginan (Cooling-Off): Jika rugi 2 kali beruntun dalam satu hari, tutup aplikasi dan berhenti trading hingga keesokan harinya.',
              'Pasang SL/TP di awal transaksi agar eksekusi berjalan otomatis tanpa negosiasi batin saat harga bergerak.',
              'Ingat prinsip peluang: Di BEI ada ratusan emiten; ketinggalan satu saham yang sudah lari bukan kerugian—kehilangan modal karena mengejar pucuk itulah kerugian nyata.',
            ],
            callout:
              'Kalimat berbahaya di bursa: "Belum rugi kalau belum cut loss." Faktanya, ekuitas riil Anda sudah berkurang dan modal Anda terkunci tidak bisa dipakai pada peluang yang lebih baik.',
          },
        ],
        caseStudy: {
          title: 'Mengapa Menahan Posisi Rugi Tanpa Batas Melumpuhkan Portofolio',
          ticker: 'ASII',
          scenario:
            'Seorang pemula membeli dua saham bersamaan: Saham X naik +4% langsung dijual karena takut turun lagi, sedangkan Saham Y turun -5% dibiarkan karena berharap balik modal. Tiga bulan kemudian Saham X terus reli +25% tanpa dirinya, sementara Saham Y merosot -35% dan menyita sebagian besar modalnya.',
          takeaway:
            'Balikkan Disposition Effect: potong kerugian secara disiplin sesuai rencana awal (cut losses short) dan biarkan saham pemenang berkembang mengikuti tren (let winners run).',
        },
        beginnerMistakes: [
          'Membuka aplikasi sekuritas atau grup chat setiap 2 menit saat posisi masih berjalan.',
          'Mengubah strategi di tengah jalan dari "swing trading" menjadi "investor jangka panjang dadakan" hanya karena lupa cut loss.',
          'Trading menggunakan uang kebutuhan hidup mendesak (uang panas) sehingga tekanan emosional berlipat ganda.',
        ],
        widgetType: 'psychology-bias',
        widgetTitle: 'Simulator Skenario Bias Psikologis (FOMO, Revenge, Disposition)',
        quiz: [
          {
            id: 'q-m4-3-1',
            question: 'Apa yang dimaksud dengan Disposition Effect dalam perilaku investor/trader?',
            options: [
              'Kebiasaan membeli saat harga menyentuh Support',
              'Kecenderungan menjual saham untung terlalu cepat namun menahan saham rugi terlalu lama',
              'Membeli saham hanya pada hari Jumat sore',
              'Menghitung Position Sizing 1% setiap order',
            ],
            correctIndex: 1,
            explanation:
              'Disposition Effect membuat portofolio penuh dengan saham merugi yang ditahan sementara saham pemenang dilepas terlalu dini.',
          },
          {
            id: 'q-m4-3-2',
            question:
              'Langkah paling efektif saat Anda baru saja mengalami 2 kali Stop Loss beruntun dan mulai merasa kesal ingin segera membalas pasar adalah...',
            options: [
              'Menaikkan ukuran lot 3x lipat di saham berikutnya',
              'Berhenti sejenak (cooling-off), tutup terminal trading, dan evaluasi setelah pikiran tenang',
              'Mencari saham gorengan yang sedang naik 20%',
              'Menghapus seluruh riwayat transaksi',
            ],
            correctIndex: 1,
            explanation:
              'Jeda cooling-off mencegah Revenge Trading yang hampir selalu memperburuk kerugian akun.',
          },
        ],
        arenaSymbol: 'ASII',
      },
      {
        id: 'm4-l4',
        slug: 'menyusun-trading-plan-dan-trading-journal',
        number: 16,
        title: 'Cara Menyusun Trading Plan & Trading Journal yang Konsisten',
        duration: '14 mnt',
        level: 'Wajib Dikuasai',
        summary:
          'Perbedaan antara berjudi dan berdagang secara profesional terletak pada adanya Trading Plan sebelum masuk pasar dan Trading Journal untuk mengevaluasi hasil secara objektif.',
        sections: [
          {
            heading: 'Isi Wajib Sebuah Trading Plan (Sebelum Klik Buy)',
            paragraphs: [
              'Trading Plan ditulis saat pasar tutup atau ketika pikiran tenang—bukan saat harga sedang berkedip hijau-merah di jam bursa. Setiap rencana cukup menjawab 5 pertanyaan ringkas:',
            ],
            bullets: [
              'Emiten & Alasan Setup: Mengapa memilih saham ini (misal pantulan Support + MA20 menanjak)?',
              'Area Entry Ideal: Di rentang harga berapa Anda bersedia membeli?',
              'Batas Stop Loss (Invalidation): Di harga berapa skenario Anda dinyatakan gagal?',
              'Target Take Profit (R:R ≥ 1:2): Di mana area jual atau trailing stop-nya?',
              'Ukuran Lot (Position Sizing): Berapa lot agar kerugian di SL ≤ 1%–2% modal?',
            ],
          },
          {
            heading: 'Audit Rutin Lewat Trading Journal',
            paragraphs: [
              'Tab Riwayat Transaksi di Trading Arena mencatat setiap harga eksekusi dan Realized P&L Anda. Lakukan review setiap akhir minggu untuk melihat dua hal: kesalahan teknis (salah baca tren) dan pelanggaran disiplin (melanggar SL atau FOMO).',
            ],
            callout:
              'Sering kali 80% kerugian akun berasal dari 20% transaksi impulsif yang tidak ada dalam Trading Plan awal Anda.',
          },
        ],
        caseStudy: {
          title: 'Mengubah Kebiasaan Impulsif Melalui Jurnal 20 Transaksi Pertama',
          ticker: 'BMRI',
          scenario:
            'Seorang trader mencatat 20 transaksi pertamanya di simulator. Dari data jurnal terlihat jelas bahwa transaksi yang mengikuti Trading Plan (entry dekat Support dengan SL ketat) menghasilkan win rate 55% dan profit bersih +6,4%, sementara transaksi impulsif di luar rencana selalu menyumbang kerugian terbesar.',
          takeaway:
            'Jurnal mengubah perasaan subjektif ("kayaknya aku sering sial") menjadi data terukur tentang apa yang harus dihentikan dan apa yang harus diulang.',
        },
        beginnerMistakes: [
          'Masuk posisi dulu baru memikirkan di mana Stop Loss-nya.',
          'Hanya mencatat transaksi yang untung dan enggan mengevaluasi transaksi yang rugi.',
          'Mengganti sistem strategi setiap minggu setelah 2 kali rugi sebelum sempat mengumpulkan minimal 20–30 sampel data.',
        ],
        widgetType: 'trading-plan-template',
        widgetTitle: 'Blueprint Interaktif Trading Plan & Audit Jurnal',
        quiz: [
          {
            id: 'q-m4-4-1',
            question: 'Kapan waktu terbaik untuk menyusun Trading Plan?',
            options: [
              'Setelah harga terlanjur naik 15% di Sesi I',
              'Sebelum memasuki posisi / di luar jam perdagangan saat kondisi pikiran objektif',
              'Setelah posisi rugi -10%',
              'Hanya pada akhir tahun buku',
            ],
            correctIndex: 1,
            explanation:
              'Menyusun rencana di luar tekanan pergerakan harga real-time mencegah keputusan emosional.',
          },
          {
            id: 'q-m4-4-2',
            question:
              'Manfaat utama meninjau Trading Journal setiap akhir pekan adalah...',
            options: [
              'Menemukan pola kesalahan berulang serta memisahkan hasil strategi valid vs transaksi impulsif',
              'Menghapus catatan transaksi yang rugi',
              'Menjamin 100% transaksi minggu depan pasti untung',
              'Menghindari pajak final penjualan saham',
            ],
            correctIndex: 0,
            explanation:
              'Audit jurnal memberi umpan balik berbasis data mengenai efektivitas setup dan tingkat kepatuhan disiplin trader.',
          },
        ],
        arenaSymbol: 'BMRI',
      },
    ],
  },
  {
    id: 'strategi-eksekusi-modern',
    order: 5,
    title: 'Modul 5: Strategi Eksekusi & Anti-Jebakan Pasar Modern',
    subtitle:
      'Memilih gaya trading sesuai jadwal hidup, strategi Buy on Weakness vs Breakout, membongkar modus saham gorengan & pom-pom, serta checklist eksekusi di Trading Arena.',
    badge: 'Modul 05',
    levelTag: 'Lanjutan',
    lessons: [
      {
        id: 'm5-l1',
        slug: 'memilih-gaya-value-investing-swing-trading-atau-scalping',
        number: 17,
        title: 'Memilih Gaya yang Cocok: Value/Dividend Investing, Swing Trading, atau Scalping',
        duration: '14 mnt',
        level: 'Lanjutan',
        summary:
          'Tidak ada satu gaya trading terbaik untuk semua orang. Gaya yang tepat harus selaras dengan ketersediaan waktu memantau layar, profil risiko, dan modal Anda.',
        sections: [
          {
            heading: 'Tiga Gaya Utama di Pasar Saham Indonesia',
            paragraphs: [
              'Memaksakan diri melakukan scalping saat bekerja penuh waktu di kantor adalah resep stres dan kerugian. Kenali perbedaan ketiga pendekatan utama ini:',
            ],
            bullets: [
              'Value & Dividend Investing (Horizon: Tahunan): Fokus pada fundamental kuat, valuasi wajar/terdiskon, dan dividen rutin. Cukup pantau laporan keuangan kuartalan dan DCA berkala—ideal untuk karyawan atau profesional sibuk.',
              'Swing Trading (Horizon: Beberapa hari – beberapa minggu): Mengambil ayunan tren pada grafik Harian (Daily) menggunakan Support/Resistance, MA7/MA20, dan volume. Cukup analisis di malam hari dan pasang order otomatis—paling seimbang untuk pemula aktif.',
              'Scalping / Day Trading (Horizon: Menit – Jam, tutup sebelum sore): Memanfaatkan volatilitas cepat orderbook & running trade. Membutuhkan fokus penuh di jam bursa, eksekusi sepersekian detik, serta disiplin cut loss super ketat—tidak disarankan bagi pemula tanpa jam terbang.',
            ],
          },
          {
            heading: 'Jangan Mencampuradukkan Timeframe Antar Gaya',
            paragraphs: [
              'Kesalahan fatal yang sering terjadi: masuk dengan niat scalping di saham volatil berdasarkan chart 5 menit, lalu saat harga turun malah bertahan dengan dalih "investasi jangka panjang" padahal fundamental perusahaannya rugi.',
            ],
            callout:
              'Aturan Tegas: Jika alasan masuk Anda adalah teknikal jangka pendek, maka alasan keluar Anda juga wajib berdasarkan teknikal jangka pendek.',
          },
        ],
        caseStudy: {
          title: 'Menyesuaikan Gaya dengan Rutinitas Pekerja Kantoran vs Trader Penuh Waktu',
          ticker: 'BBCA',
          scenario:
            'Karyawan penuh waktu yang mencoba scalping di jam 09.15 saat sedang rapat sering terlambat cut loss ketika harga berbalik arah. Setelah beralih ke kombinasi Investing pada blue chip (BBCA/BMRI) dan Swing Trading menggunakan chart Daily di malam hari, tingkat stresnya turun drastis dan konsistensi eksekusi membaik.',
          takeaway:
            'Pilih gaya yang sesuai dengan jam luang dan ketahanan psikologis Anda, bukan gaya yang terlihat paling seru di media sosial.',
        },
        beginnerMistakes: [
          'Mencoba scalping di sela-sela jam kerja atau kuliah tanpa pengawasan layar penuh.',
          'Menggunakan indikator 5 menit untuk menganalisis saham investasi jangka panjang 5 tahun.',
          'Mengubah status posisi scalping yang gagal menjadi "investasi" tanpa memeriksa fundamental emitennya.',
        ],
        widgetType: 'style-matcher',
        widgetTitle: 'Pencocok Gaya Trading & Investasi Sesuai Profil Anda',
        quiz: [
          {
            id: 'q-m5-1-1',
            question:
              'Bagi pekerja penuh waktu yang tidak bisa memantau running trade sepanjang jam bursa tetapi ingin aktif menangkap tren mingguan, gaya mana yang paling cocok?',
            options: [
              'Ultra-fast Scalping 1 menit',
              'Swing Trading berbasis grafik Daily dengan analisis malam hari & SL/TP terencana',
              'Membeli acak saat jam pembukaan 09.00 tanpa analisis',
              'Trading di papan FCA tanpa memantau IEP',
            ],
            correctIndex: 1,
            explanation:
              'Swing Trading berbasis Daily tidak menuntut pemantauan detik demi detik dan dapat direncanakan di luar jam bursa.',
          },
          {
            id: 'q-m5-1-2',
            question:
              'Mengapa dilarang mengubah posisi trading jangka pendek yang sedang rugi menjadi "investasi jangka panjang" secara sepihak?',
            options: [
              'Karena BEI melarang hold lebih dari 3 hari',
              'Karena saham yang dipilih untuk momentum pendek belum tentu memiliki fundamental kuat untuk jangka panjang',
              'Karena dividen menjadi hangus',
              'Karena fee jual menjadi 10%',
            ],
            correctIndex: 1,
            explanation:
              'Alasan entry dan profil risiko trading berbeda jauh dengan investasi fundamental; menahannya justru berisiko memperbesar kerugian.',
          },
        ],
        arenaSymbol: 'BBCA',
      },
      {
        id: 'm5-l2',
        slug: 'strategi-buy-on-weakness-vs-breakout-volume',
        number: 18,
        title: 'Strategi Buy on Weakness (BoW) vs Breakout dengan Konfirmasi Volume',
        duration: '16 mnt',
        level: 'Lanjutan',
        summary:
          'Dalam Swing Trading terdapat dua pendekatan entry utama yang saling melengkapi: membeli saat harga terkoreksi ke Support dalam tren naik (Buy on Weakness) atau membeli saat harga menembus Resistance bervolume tinggi (Breakout).',
        sections: [
          {
            heading: '1. Buy on Weakness (BoW) — Membeli di Pantulan Support',
            paragraphs: [
              'BoW bukan berarti "asal membeli saham yang sedang jatuh bebas" (menangkap pisau jatuh). BoW hanya valid pada saham yang tren utamanya masih Uptrend (misal masih di atas MA20/MA50), lalu terkoreksi sehat dengan volume mengecil menuju area Support atau garis MA.',
            ],
            bullets: [
              'Keunggulan: Harga entry lebih murah dan jarak ke Stop Loss sangat dekat sehingga Risk/Reward sangat besar.',
              'Syarat Konfirmasi: Tunggu muncul candle pantulan hijau / penolakan bawah di area Support (jangan beli saat masih merah tajam tanpa rem).',
            ],
          },
          {
            heading: '2. Breakout Strategy — Mengikuti Ledakan Momentum',
            paragraphs: [
              'Breakout dilakukan ketika harga menembus area Resistance atau pola konsolidasi yang sudah lama menahan kenaikan, disertai lonjakan volume transaksi yang nyata (>1,5x rata-rata volume 20 hari).',
            ],
            bullets: [
              'Keunggulan: Tidak perlu menunggu lama di fase sideways; momentum sering langsung bergerak cepat setelah menembus atap.',
              'Risiko Utama: False Breakout (harga menembus sebentar lalu langsung turun kembali ke bawah Resistance). Solusinya: hindari mengejar jika harga sudah terlalu jauh di atas level breakout, atau tunggu Retest.',
            ],
            callout:
              'Perbedaan kunci: BoW membeli saat koreksi volume sepi di lantai Support; Breakout membeli saat tembus atap Resistance dengan volume meledak.',
          },
        ],
        caseStudy: {
          title: 'Memilih BoW vs Breakout pada Saham TLKM dan BMRI',
          ticker: 'TLKM',
          scenario:
            'Saat saham uptrend terkoreksi tiga hari bervolume tipis tepat ke garis MA20, trader BoW masuk bertahap dengan SL ketat di bawah Support. Sebaliknya, ketika saham berkonsolidasi datar 3 minggu di bawah Rp 5.800 lalu menembus Rp 5.850 dengan volume 2,2x rata-rata harian, trader Breakout masuk mengikuti momentum baru.',
          takeaway:
            'Kuasai keduanya sesuai kondisi grafik: gunakan BoW saat pullback sehat dan gunakan Breakout hanya ketika ada konfirmasi volume kuat.',
        },
        beginnerMistakes: [
          'Menyebut "Buy on Weakness" padahal sebenarnya membeli saham dalam tren turun (downtrend) berat yang terus mencetak titik terendah baru.',
          'Membeli Breakout yang volumenya sepi atau mengejar harga ketika sudah naik terlalu jauh dari titik breakout awal.',
          'Tidak memasang Stop Loss di bawah level breakout jika harga gagal bertahan (false breakout).',
        ],
        widgetType: 'bow-vs-breakout',
        widgetTitle: 'Diagram Interaktif Perbandingan Buy on Weakness vs Breakout',
        quiz: [
          {
            id: 'q-m5-2-1',
            question:
              'Syarat mutlak agar strategi Buy on Weakness (BoW) tidak berubah menjadi "menangkap pisau jatuh" adalah...',
            options: [
              'Saham sudah turun 70% dari puncaknya tanpa ada pantulan',
              'Tren utama saham masih positif/uptrend, koreksi disertai volume mengecil ke Support, dan menunggu tanda pantulan',
              'Membeli tanpa memasang Stop Loss',
              'Volume penurunan harus terus meledak lebih besar setiap hari',
            ],
            correctIndex: 1,
            explanation:
              'BoW yang sehat dilakukan saat pullback sementara di dalam tren naik menuju Support yang terkonfirmasi memantul.',
          },
          {
            id: 'q-m5-2-2',
            question:
              'Indikator utama yang membedakan Breakout valid dengan False Breakout adalah...',
            options: [
              'Lonjakan volume transaksi yang signifikan saat harga menembus Resistance',
              'Harga saham di bawah Rp 100',
              'Tidak adanya transaksi di orderbook',
              'Terjadi hanya di hari libur bursa',
            ],
            correctIndex: 0,
            explanation:
              'Breakout tanpa dukungan volume besar sering kehabisan tenaga dan berbalik turun menembus level breakout lagi.',
          },
        ],
        arenaSymbol: 'TLKM',
      },
      {
        id: 'm5-l3',
        slug: 'modus-saham-gorengan-grup-sinyal-vip-dan-pom-pom',
        number: 19,
        title: 'Membongkar Modus Saham Gorengan, Grup Sinyal VIP Berbayar, & Pom-Pom Influencer',
        duration: '15 mnt',
        level: 'Lanjutan',
        summary:
          'Di era media sosial dan grup pesan instan, ritel pemula sering menjadi "exit liquidity" bagi pihak yang sudah mengakumulasi saham tidak likuid lebih dulu lalu mempromosikannya sebagai "saham pasti ARA".',
        sections: [
          {
            heading: 'Anatomi Siklus Pom-Pom (Pump and Dump)',
            paragraphs: [
              'Pola manipulasi klasik yang terus berulang dengan kemasan baru di media sosial berjalan dalam 4 tahap terstruktur:',
            ],
            bullets: [
              'Tahap 1 — Akumulasi Senyap: Penggoreng atau pemilik grup membeli saham lapis tiga yang sepi pada harga bawah secara diam-diam.',
              'Tahap 2 — Pom-Pom & Narasi Bombastis: Mulai disebar rumor akuisisi, "info orang dalam", target harga fantastis, atau ajakan masuk serentak di grup VIP/live streaming.',
              'Tahap 3 — Distribusi ke Ritel (Exit Liquidity): Saat ribuan ritel FOMO menyerbu antrean Offer (HAKA), penggoreng pelan-pelan menjual seluruh barangnya di harga tinggi kepada para pengikut grup.',
              'Tahap 4 — Rontok / Terkunci ARB: Ketika aliran pembeli baru habis, harga jatuh tajam hingga terkunci ARB atau masuk Papan Pemantauan Khusus (FCA), sementara promotor sudah keluar lebih dulu.',
            ],
          },
          {
            heading: 'Red Flag Grup Sinyal VIP & Ajakan Trading Mencurigakan',
            paragraphs: [
              'Gunakan daftar ciri berikut sebagai alarm bahaya instan:',
            ],
            bullets: [
              'Menampilkan hanya tangkapan layar profit ratusan persen tanpa pernah menunjukkan catatan kerugian maupun portofolio teraudit.',
              'Mengklaim punya "info A1 bandar" atau menjamin saham tertentu pasti ARA besok pagi.',
              'Mengajak membeli saham berfundamental rugi berkepanjangan dengan kapitalisasi kecil dan notasi khusus.',
              'Memungut biaya langganan VIP mahal atau sistem bagi hasil dengan akun non-OJK.',
            ],
            callout:
              'Pertanyaan Kritis Sebelum Ikut Rekomendasi Siapa Pun: "Jika analis/influencer itu meminta ribuan pengikutnya membeli saham yang sama di jam yang sama, siapa yang sebenarnya sedang menjual barang di harga atas?"',
          },
        ],
        caseStudy: {
          title: 'Mengapa Saham Berkapitalisasi Kecil Mudah Dimanipulasi Dibanding Blue Chip',
          ticker: 'GOTO',
          scenario:
            'Sebuah saham berkapitalisasi sangat kecil dengan free float sempit dapat digerakkan +20% hanya dengan dana beberapa miliar rupiah oleh kelompok tertentu, lalu dipromosikan di grup chat sebagai saham "multibagger". Saat ritel beramai-ramai membeli, likuiditas jual dari promotor langsung membanjiri pasar sehingga harga berbalik ARB berhari-hari. Bandingkan dengan saham besar likuid seperti BBCA atau TLKM yang membutuhkan dana triliunan rupiah untuk digerakkan sehingga pergerakannya jauh lebih transparan.',
          takeaway:
            'Kemandirian analisis adalah benteng terbaik Anda. Pelajari cara membaca grafik, fundamental, dan manajemen risiko sendiri—jangan pernah menyerahkan keputusan tombol Buy kepada grup sinyal.',
        },
        beginnerMistakes: [
          'Membayar jutaan rupiah untuk masuk grup sinyal VIP alih-alih membangun pengetahuan dan disiplin sendiri.',
          'Membeli saham hanya karena sedang viral di TikTok/X/Telegram tanpa mengecek laporan keuangan dan papan pencatatannya.',
          'Percaya pada istilah "info orang dalam"—di pasar modal, informasi material wajib diumumkan terbuka ke seluruh publik lewat BEI.',
        ],
        widgetType: 'gorengan-detector',
        widgetTitle: 'Detektor Red-Flag Saham Gorengan & Modus Pom-Pom',
        quiz: [
          {
            id: 'q-m5-3-1',
            question:
              'Dalam skema Pump and Dump ("Pom-Pom"), peran apa yang sebenarnya dimainkan oleh trader FOMO yang ikut membeli setelah promosi viral?',
            options: [
              'Pemegang saham pengendali baru',
              'Exit Liquidity (pihak yang menampung barang jualan pelaku awal di harga atas)',
              'Penjamin emisi efek (Underwriter)',
              'Pengawas OJK',
            ],
            correctIndex: 1,
            explanation:
              'Pelaku awal membutuhkan gelombang pembeli baru agar dapat menjual posisi besar mereka di harga tinggi tanpa membuat harga langsung jatuh sebelum barang habis.',
          },
          {
            id: 'q-m5-3-2',
            question:
              'Manakah ciri paling mencurigakan dari sebuah grup sinyal saham berbayar?',
            options: [
              'Mengajarkan cara menghitung Position Sizing dan Stop Loss sendiri',
              'Menjamin saham pilihan pasti ARA dan hanya memamerkan screenshot profit tanpa transparansi kerugian',
              'Mengingatkan peserta memeriksa keterbukaan informasi IDX',
              'Menyarankan berlatih di akun demo lebih dulu',
            ],
            correctIndex: 1,
            explanation:
              'Tidak ada pihak legal mana pun yang bisa menjamin sebuah saham pasti naik/ARA; pamer profit selektif adalah taktik pemasaran klasik.',
          },
        ],
        arenaSymbol: 'GOTO',
      },
      {
        id: 'm5-l4',
        slug: 'checklist-eksekusi-dan-tantangan-trading-arena',
        number: 20,
        title: 'Checklist Eksekusi Sebelum Klik Buy + Tantangan Praktek di Trading Arena',
        duration: '12 mnt',
        level: 'Lanjutan',
        summary:
          'Seluruh teori di Modul 1–5 kini diringkas menjadi 7 poin checklist pra-order. Uji kemampuan Anda langsung di Trading Arena (/simulasi) menggunakan modal virtual Rp 100.000.000 tanpa risiko uang asli.',
        sections: [
          {
            heading: '7-Point Pre-Buy Execution Checklist',
            paragraphs: [
              'Sebelum menekan tombol BELI di Trading Arena maupun di aplikasi sekuritas nyata kelak, pastikan ketujuh syarat ini tercentang:',
            ],
            bullets: [
              '1. Filter Kualitas & Papan: Emiten berada di Papan Utama/Pengembangan likuid, bebas notasi Pemantauan Khusus (FCA) atau rumor gorengan.',
              '2. Kondisi Pasar (IHSG): Arah IHSG tidak sedang dalam tekanan jual ekstrem yang menyeret seluruh sektor.',
              '3. Struktur Harga & Tren: Harga berada di dekat Support valid, pullback sehat di atas MA20, atau Breakout dengan konfirmasi volume kuat.',
              '4. Batas Invalidasi (Stop Loss): Sudah menentukan harga SL logis di bawah Support (bukan asal tebak).',
              '5. Risk-to-Reward Minimal 1:2: Jarak ke target Take Profit minimal 2× lebih besar dibanding jarak ke Stop Loss.',
              '6. Position Sizing Aman: Jumlah lot dihitung agar risiko kerugian di SL maksimal 1%–2% dari total ekuitas.',
              '7. Kondisi Pikiran Netral: Keputusan dibuat tenang sesuai Trading Plan—bukan karena FOMO atau ingin balas dendam.',
            ],
          },
          {
            heading: 'Tantangan Praktek di Trading Arena (/simulasi)',
            paragraphs: [
              'Setelah menamatkan kurikulum ini, masuklah ke Trading Arena dan jalankan tantangan simulasi berikut dengan modal Rp 100.000.000:',
            ],
            bullets: [
              'Pilih salah satu emiten Blue Chip (`BBCA`, `BBRI`, `BMRI`, `TLKM`, `ASII`, atau `GOTO`) dan aktifkan indikator MA7 & MA20 di chart.',
              'Tentukan titik SL dan TP langsung di Panel Order BEI sebelum menekan tombol BELI.',
              'Lakukan minimal 5 transaksi terencana, catat alasannya, dan evaluasi Realized P&L serta Floating P&L Anda di tab Portofolio & Riwayat.',
            ],
            callout:
              'Selamat! Menyelesaikan seluruh 20 topik ini baru langkah awal—konsistensi di pasar modal dibangun dari disiplin mengeksekusi rencana dan mengevaluasi jurnal transaksi.',
          },
        ],
        caseStudy: {
          title: 'Eksekusi Penuh 1 Siklus Trading Plan di Trading Arena TradeAcademy',
          ticker: 'BBCA',
          scenario:
            'Menggunakan saldo demo Rp 100.000.000 di /simulasi, Anda memeriksa grafik BBCA pada timeframe 1M dan melihat harga memantul dekat MA20. Anda menetapkan risiko maksimal 1% (Rp 1.000.000), menghitung lot yang sesuai, mengisi kolom Stop Loss dan Take Profit di Panel Order, lalu membiarkan mesin Trading Arena memantau posisi Anda secara objektif.',
          takeaway:
            'Latih kebiasaan memasang SL dan TP sejak di akun simulasi agar refleks manajemen risiko tersebut otomatis terbawa saat masuk ke pasar modal sesungguhnya.',
        },
        beginnerMistakes: [
          'Langsung membuka akun uang riil dengan modal besar sebelum teruji disiplin di akun simulasi.',
          'Melewatkan pencatatan Stop Loss saat membuat order dengan alasan "nanti saya pantau manual".',
          'Berhenti belajar setelah sekali mencetak profit besar (overconfidence).',
        ],
        widgetType: 'pre-buy-checklist',
        widgetTitle: 'Checklist Interaktif Pra-Order & Siap Tantangan Simulasi',
        quiz: [
          {
            id: 'q-m5-4-1',
            question:
              'Manakah urutan pengambilan keputusan yang benar sebelum menekan tombol BELI di Trading Arena?',
            options: [
              'Klik beli maksimal kas dulu, baru cari tahu harga Stop Loss-nya nanti',
              'Cek tren & Support/Resistance → Tentukan harga SL & TP (R:R ≥ 1:2) → Hitung Lot dari batas risiko 1%–2% → Eksekusi order',
              'Ikut kode saham yang paling ramai dibahas di grup chat tanpa melihat grafik',
              'Hanya membeli saat jam penutupan 15.59 WIB tanpa melihat volume',
            ],
            correctIndex: 1,
            explanation:
              'Menentukan level risiko (SL), target (TP), dan ukuran lot sebelum eksekusi menjamin setiap posisi punya batas kerugian terukur.',
          },
          {
            id: 'q-m5-4-2',
            question:
              'Apa tujuan utama melakukan latihan minimal 5–20 transaksi di Trading Arena (/simulasi) sebelum memakai dana nyata?',
            options: [
              'Melatih kepatuhan terhadap Trading Plan, kalkulasi lot 100 lembar, serta kebiasaan memasang SL & TP tanpa tekanan kehilangan uang asli',
              'Mengumpulkan poin untuk ditukar hadiah uang tunai',
              'Mengubah modal demo menjadi saldo RDN bank',
              'Menghindari peraturan BEI dan OJK',
            ],
            correctIndex: 0,
            explanation:
              'Simulasi membangun kebiasaan teknis dan disiplin manajemen risiko yang benar sebelum menghadapi risiko finansial sesungguhnya.',
          },
        ],
        arenaSymbol: 'BBCA',
      },
    ],
  },
];

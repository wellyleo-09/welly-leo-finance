/**
 * Welly Leo — Cinema Motion-Explainer Video Engine (Kinetic Animated Text + Synced MP3 Audio)
 * - Audio HANYA berputar saat video diklik Play, dan berhenti otomatis saat Jeda/Selesai.
 * - 3 Topik Utama dengan teks & kartu beranimasi sinematik:
 *    1. Proteksi Kredit Rekening Koran (KRK)
 *    2. Menciptakan Paper Asset
 *    3. Membangun Bisnis Keuangan (Khusus Banker & Top Sales)
 */
(function () {
  const VIDEO_DATA = {
    krk: {
      badge: "VIDEO 01 • PROTEKSI KREDIT REKENING KORAN (KRK)",
      overlayTitle: "Putar Video 01 • Proteksi Kredit Rekening Koran",
      waMessage:
        "Halo Pak Welly, saya baru menonton Video 01 tentang Proteksi Kredit Rekening Koran (KRK) dan ingin berdiskusi untuk fasilitas kredit bisnis saya.",
      ctaText: "Konsultasi Proteksi KRK via WA",
      scenes: [
        {
          duration: 6500,
          caption:
            "Kredit Rekening Koran (KRK) adalah nafas modal kerja perusahaan—namun hampir selalu diikat dengan aset pribadi atau properti utama pemilik bisnis.",
          html: `
            <div class="grid md:grid-cols-12 gap-5 items-center max-w-4xl mx-auto w-full">
              <div class="md:col-span-7 space-y-3">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-gold-500/15 text-gold-300 border border-gold-500/30">FAKTA KREDIT MODAL KERJA</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory leading-tight">Plafon KRK Memutar Bisnis—Tapi <span class="vid-highlight-shimmer">Agunan Anda Jadi Taruhannya.</span></h3>
                <p class="vid-sub text-xs sm:text-sm text-sage">Bunga dihitung harian (basis 360), fasilitas diperpanjang tiap tahun, dan seluruh kewajiban melekat langsung pada kelangsungan pemilik usaha.</p>
              </div>
              <div class="md:col-span-5">
                <div class="vid-card-1 rounded-2xl bg-surface/90 border border-gold-500/25 p-4 space-y-3">
                  <div class="flex justify-between text-xs"><span class="text-sage">Contoh Plafon KRK</span><span class="font-mono-num font-bold text-gold-300">Rp 5.000.000.000</span></div>
                  <div class="w-full h-2.5 rounded-full bg-white/10 overflow-hidden"><div class="vid-bar-fill h-full w-4/5 bg-gradient-to-r from-em-400 to-gold-400 rounded-full"></div></div>
                  <div class="flex justify-between text-[11px] text-sage"><span>Agunan: Ruko / Pabrik / Rumah</span><span class="text-gold-400 font-semibold">125%–150%</span></div>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "Risiko terbesarnya: jika pemilik usaha atau key person mengalami tutup usia atau sakit kritis, bank berhak membekukan fasilitas & menagih pelunasan.",
          html: `
            <div class="max-w-4xl mx-auto w-full space-y-4">
              <div class="text-center">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-red-500/15 text-red-300 border border-red-400/30">TITIK RENTAN PEMILIK BISNIS</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory mt-2">Apa yang Terjadi Jika Risiko Menimpa <span class="text-red-400">Key Person?</span></h3>
              </div>
              <div class="grid sm:grid-cols-3 gap-3">
                <div class="vid-card-1 rounded-xl bg-red-950/35 border border-red-500/25 p-3.5 text-center">
                  <div class="text-red-400 font-bold text-lg font-mono-num">01</div>
                  <div class="text-xs sm:text-sm font-bold text-ivory mt-1">Fasilitas Ditinjau Ulang</div>
                  <p class="text-[11px] text-sage mt-1">Bank meminta pelunasan pokok KRK atau penjamin pengganti yang setara.</p>
                </div>
                <div class="vid-card-2 rounded-xl bg-red-950/35 border border-red-500/25 p-3.5 text-center">
                  <div class="text-red-400 font-bold text-lg font-mono-num">02</div>
                  <div class="text-xs sm:text-sm font-bold text-ivory mt-1">Cashflow Tertekan</div>
                  <p class="text-[11px] text-sage mt-1">Operasional terganggu saat keluarga belum siap mengambil alih bisnis.</p>
                </div>
                <div class="vid-card-3 rounded-xl bg-red-950/35 border border-red-500/25 p-3.5 text-center">
                  <div class="text-red-400 font-bold text-lg font-mono-num">03</div>
                  <div class="text-xs sm:text-sm font-bold text-ivory mt-1">Jual Aset di Bawah Harga</div>
                  <p class="text-[11px] text-sage mt-1">Properti jaminan terpaksa dijual cepat dengan diskon besar demi lunasi bank.</p>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "Solusi Proteksi KRK: sisihkan porsi kecil dari biaya modal kerja untuk menyiapkan dana pelunasan instan setara plafon kredit Anda.",
          html: `
            <div class="grid md:grid-cols-12 gap-5 items-center max-w-4xl mx-auto w-full">
              <div class="md:col-span-6 space-y-2.5">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-em-500/15 text-em-400 border border-em-400/30">SOLUSI STRUKTUR PROTEKSI KRK</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory leading-tight">Perisai Pelunasan Otomatis <span class="vid-highlight-shimmer">Tanpa Jual Agunan.</span></h3>
                <p class="vid-sub text-xs sm:text-sm text-sage">Dengan struktur proteksi yang tepat dari kacamata mantan banker, dana tunai cair seketika untuk menutup saldo KRK.</p>
              </div>
              <div class="md:col-span-6">
                <div class="vid-card-1 rounded-2xl bg-surface/90 border border-em-400/30 p-4 space-y-2.5">
                  <div class="flex items-center justify-between text-xs pb-2 border-b border-white/10">
                    <span class="text-sage">Plafon KRK Dilindungi</span>
                    <span class="font-mono-num font-bold text-ivory">Rp 5.000.000.000</span>
                  </div>
                  <div class="flex items-center justify-between text-xs pb-2 border-b border-white/10">
                    <span class="text-sage">Dana Likuid Pelunasan Instan</span>
                    <span class="font-mono-num font-bold text-em-400">100% Terproteksi</span>
                  </div>
                  <div class="flex items-center justify-between text-xs">
                    <span class="text-sage">Status Properti &amp; Aset Keluarga</span>
                    <span class="px-2 py-0.5 rounded bg-em-500/20 text-em-400 font-semibold">UTUH &amp; BEBAS SITA</span>
                  </div>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 6500,
          caption:
            "Bisnis tetap berjalan, reputasi di hadapan bank terjaga, dan keluarga menerima aset utuh tanpa beban utang. Mari analisa struktur KRK Anda hari ini.",
          html: `
            <div class="text-center max-w-3xl mx-auto space-y-3">
              <div class="vid-kicker w-12 h-12 mx-auto rounded-2xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400 text-xl font-bold anim-shield">&#10003;</div>
              <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory">Lindungi Kredit Anda <span class="vid-highlight-shimmer">Sebelum Risiko Datang.</span></h3>
              <p class="vid-sub text-xs sm:text-sm text-sage">Gunakan <strong class="text-gold-300">Kalkulator 01 (Rekening Koran)</strong> atau jadwalkan review struktur kredit 1-on-1 bersama Welly Leo.</p>
            </div>`,
        },
      ],
    },

    paperAsset: {
      badge: "VIDEO 02 • MENCIPTAKAN PAPER ASSET",
      overlayTitle: "Putar Video 02 • Menciptakan Paper Asset",
      waMessage:
        "Halo Pak Welly, saya tertarik membahas strategi menciptakan Paper Asset & Tax Planning seperti di Video 02.",
      ctaText: "Rancang Paper Asset via WA",
      scenes: [
        {
          duration: 6500,
          caption:
            "Banyak pengusaha kaya di atas kertas melalui properti, pabrik, dan stok barang—tetapi kekurangan dana tunai cepat saat dibutuhkan mendadak.",
          html: `
            <div class="grid md:grid-cols-12 gap-5 items-center max-w-4xl mx-auto w-full">
              <div class="md:col-span-7 space-y-2.5">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-gold-500/15 text-gold-300 border border-gold-500/30">DILEMA ASET FISIK</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory leading-tight">Aset Fisik Besar, Tapi <span class="vid-highlight-shimmer">Susah Cair Saat Genting?</span></h3>
                <p class="vid-sub text-xs sm:text-sm text-sage">Properti butuh waktu lama untuk dijual, nilainya jatuh jika dilepas terburu-buru, dan sering memicu beban biaya balik nama serta sengketa waris.</p>
              </div>
              <div class="md:col-span-5 space-y-2">
                <div class="vid-card-1 rounded-xl bg-surface/90 border border-white/10 p-3 flex justify-between items-center text-xs"><span class="text-sage">Properti / Tanah</span><span class="text-amber-400 font-semibold">Likuiditas Lambat</span></div>
                <div class="vid-card-2 rounded-xl bg-surface/90 border border-white/10 p-3 flex justify-between items-center text-xs"><span class="text-sage">Saham Perusahaan</span><span class="text-amber-400 font-semibold">Butuh Valuasi</span></div>
                <div class="vid-card-3 rounded-xl bg-em-500/15 border border-em-400/35 p-3 flex justify-between items-center text-xs"><span class="text-ivory font-semibold">Paper Asset Terstruktur</span><span class="text-em-400 font-bold">Cair Instan &amp; Pasti</span></div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "Paper Asset memungkinkan Anda menciptakan kekayaan tunai bernilai berkali-kali lipat hanya dengan menyisihkan porsi terukur dari arus kas bisnis.",
          html: `
            <div class="max-w-4xl mx-auto w-full space-y-4 text-center">
              <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-em-500/15 text-em-400 border border-em-400/30">DAYA UNGKIT (LEVERAGE) PAPER ASSET</span>
              <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory">Ubah Cashflow Terukur Menjadi <span class="vid-highlight-shimmer">Aset Tunai Instan</span></h3>
              <div class="grid sm:grid-cols-3 gap-3 pt-1">
                <div class="vid-card-1 rounded-xl bg-surface/90 border border-gold-500/25 p-4">
                  <div class="text-xs text-sage">Alokasi Terencana</div>
                  <div class="text-lg sm:text-xl font-extrabold text-gold-300 font-mono-num mt-1">Porsi Kecil</div>
                  <div class="text-[11px] text-sage mt-1">Tidak mengganggu modal kerja inti perusahaan.</div>
                </div>
                <div class="vid-card-2 rounded-xl bg-gradient-to-br from-em-500/20 to-gold-500/15 border border-em-400/40 p-4">
                  <div class="text-xs text-ivory">Nilai Paper Asset Tercipta</div>
                  <div class="text-lg sm:text-xl font-extrabold text-em-400 font-mono-num mt-1">5x – 10x+</div>
                  <div class="text-[11px] text-ivory/80 mt-1">Terbentuk sejak hari pertama polis/kontrak aktif.</div>
                </div>
                <div class="vid-card-3 rounded-xl bg-surface/90 border border-gold-500/25 p-4">
                  <div class="text-xs text-sage">Tujuan Penggunaan</div>
                  <div class="text-lg sm:text-xl font-extrabold text-gold-300 font-mono-num mt-1">100% Tunai</div>
                  <div class="text-[11px] text-sage mt-1">Siap bayar pajak waris, beli saham partner, atau warisan adil.</div>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "3 keunggulan strategis Paper Asset: penyeimbang warisan antar ahli waris tanpa pecah properti, efisiensi pajak, dan perlindungan dari tuntutan pihak ketiga.",
          html: `
            <div class="max-w-4xl mx-auto w-full grid sm:grid-cols-3 gap-3.5">
              <div class="vid-card-1 rounded-2xl bg-surface/90 border border-gold-500/25 p-4">
                <div class="text-gold-400 font-mono-num font-bold text-xs mb-1.5">MANFAAT 01</div>
                <h4 class="text-sm sm:text-base font-bold text-ivory">Pembagian Waris Adil</h4>
                <p class="text-xs text-sage mt-1.5">Anak penerus bisnis pegang saham perusahaan, anak lainnya menerima nilai setara dalam bentuk tunai.</p>
              </div>
              <div class="vid-card-2 rounded-2xl bg-surface/90 border border-em-400/25 p-4">
                <div class="text-em-400 font-mono-num font-bold text-xs mb-1.5">MANFAAT 02</div>
                <h4 class="text-sm sm:text-base font-bold text-ivory">Efisiensi &amp; Tax Planning</h4>
                <p class="text-xs text-sage mt-1.5">Menyediakan likuiditas untuk biaya balik nama aset &amp; pencadangan kewajiban bisnis secara rapi.</p>
              </div>
              <div class="vid-card-3 rounded-2xl bg-surface/90 border border-gold-500/25 p-4">
                <div class="text-gold-400 font-mono-num font-bold text-xs mb-1.5">MANFAAT 03</div>
                <h4 class="text-sm sm:text-base font-bold text-ivory">Kecepatan Pencairan</h4>
                <p class="text-xs text-sage mt-1.5">Langsung diterima penerima manfaat yang ditunjuk secara legal tanpa proses jual-beli berlarut.</p>
              </div>
            </div>`,
        },
        {
          duration: 6500,
          caption:
            "Pemilik bisnis visioner tidak hanya membangun aset fisik—mereka menguncinya dengan Paper Asset. Diskusikan rancangan terbaik bersama Welly Leo.",
          html: `
            <div class="text-center max-w-3xl mx-auto space-y-3">
              <div class="vid-kicker w-12 h-12 mx-auto rounded-2xl bg-em-500/15 border border-em-400/40 flex items-center justify-center text-em-400 text-xl font-bold anim-shield">&#9733;</div>
              <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory">Kunci Kekayaan Bisnis Anda Menjadi <span class="vid-highlight-shimmer">Legacy Lintas Generasi.</span></h3>
              <p class="vid-sub text-xs sm:text-sm text-sage">Jadwalkan simulasi <strong class="text-gold-300">Paper Asset &amp; Tax Planning</strong> khusus untuk struktur kekayaan Anda.</p>
            </div>`,
        },
      ],
    },

    businessCareer: {
      badge: "VIDEO 03 • MEMBANGUN BISNIS KEUANGAN (BANKER & TOP SALES)",
      overlayTitle: "Putar Video 03 • Membangun Bisnis Keuangan",
      waMessage:
        "Halo Pak Welly, saya baru menonton Video 03 tentang Membangun Bisnis Keuangan dan tertarik berdiskusi sebagai profesional Banker/Sales.",
      ctaText: "Diskusi Kemitraan Partner via WA",
      scenes: [
        {
          duration: 6500,
          caption:
            "Pesan khusus untuk para Banker, Relationship Manager, Branch Manager, dan Top Sales: keahlian Anda bernilai jauh lebih besar dari sekadar target bulanan.",
          html: `
            <div class="grid md:grid-cols-12 gap-5 items-center max-w-4xl mx-auto w-full">
              <div class="md:col-span-7 space-y-2.5">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-em-500/15 text-em-400 border border-em-400/30">UNTUK PROFESIONAL BERPRESTASI</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory leading-tight">Anda Hebat Membangun Portofolio Kantor—<span class="vid-highlight-shimmer">Kapan Membangun Aset Anda Sendiri?</span></h3>
                <p class="vid-sub text-xs sm:text-sm text-sage">Kemampuan membaca laporan keuangan, memahami risiko kredit, dan dipercaya pemilik bisnis adalah fondasi emas bisnis finansial modern.</p>
              </div>
              <div class="md:col-span-5">
                <div class="vid-card-1 rounded-2xl bg-surface/90 border border-em-400/30 p-4 space-y-2">
                  <div class="text-[11px] uppercase tracking-wider text-em-400 font-bold">Profil yang Kami Cari</div>
                  <div class="text-xs text-ivory py-1.5 border-b border-white/10">&bull; Branch Manager / RM / AO Perbankan</div>
                  <div class="text-xs text-ivory py-1.5 border-b border-white/10">&bull; Priority Banking &amp; Wealth Specialist</div>
                  <div class="text-xs text-ivory py-1.5">&bull; Top Sales B2B, Properti &amp; Otomotif</div>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "Di bisnis keuangan bersama saya, Anda tidak diajarkan menjual secara memaksa—melainkan menjadi konsultan strategis bagi pemilik bisnis.",
          html: `
            <div class="max-w-4xl mx-auto w-full space-y-4">
              <div class="text-center">
                <span class="vid-kicker inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-gold-500/15 text-gold-300 border border-gold-500/30">SISTEM ADVISORY BERKELAS</span>
                <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory mt-1.5">3 Pilar Keunggulan Bergabung di Tim <span class="vid-highlight-shimmer">Welly Leo</span></h3>
              </div>
              <div class="grid sm:grid-cols-3 gap-3">
                <div class="vid-card-1 rounded-xl bg-surface/90 border border-gold-500/25 p-3.5">
                  <div class="text-gold-400 font-mono-num font-bold text-xs">01 &bull; MENTORING</div>
                  <div class="text-sm font-bold text-ivory mt-1">Bimbingan Ex-Branch Manager</div>
                  <p class="text-[11px] text-sage mt-1">Belajar langsung cara menangani klien korporat, KRK, dan solusi HNWI.</p>
                </div>
                <div class="vid-card-2 rounded-xl bg-surface/90 border border-em-400/25 p-3.5">
                  <div class="text-em-400 font-mono-num font-bold text-xs">02 &bull; TOOLS</div>
                  <div class="text-sm font-bold text-ivory mt-1">Kalkulator &amp; Framework Siap Pakai</div>
                  <p class="text-[11px] text-sage mt-1">Presentasi profesional berbasis angka nyata yang langsung dihormati pengusaha.</p>
                </div>
                <div class="vid-card-3 rounded-xl bg-surface/90 border border-gold-500/25 p-3.5">
                  <div class="text-gold-400 font-mono-num font-bold text-xs">03 &bull; SCALE</div>
                  <div class="text-sm font-bold text-ivory mt-1">Income &amp; Bisnis Berkelanjutan</div>
                  <p class="text-[11px] text-sage mt-1">Bangun tim, skalakan penghasilan tanpa batas atas, dan miliki kebebasan waktu.</p>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 7000,
          caption:
            "Saya sendiri melewati transisi yang sama—dari Branch Manager perbankan menjadi Senior Financial Consultant. Anda tidak harus berjalan sendirian.",
          html: `
            <div class="vid-card-1 max-w-3xl mx-auto w-full rounded-2xl bg-gradient-to-r from-surface/95 to-card/95 border border-gold-500/30 p-5 sm:p-6">
              <div class="flex flex-col sm:flex-row items-center gap-5">
                <img src="./assets/img/welly-leo.jpg" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='welly-leo.jpg';}" alt="Welly Leo" class="w-20 h-20 rounded-2xl object-cover object-top border-2 border-gold-400/60 shrink-0" />
                <div class="text-center sm:text-left">
                  <p class="vid-title text-xs sm:text-sm italic text-ivory leading-relaxed">
                    &ldquo;Ketika seorang banker atau top sales menggabungkan pemahaman analisa keuangan dengan kendaraan bisnis yang tepat, hasilnya bukan hanya kenaikan penghasilan—tetapi kemerdekaan karier jangka panjang.&rdquo;
                  </p>
                  <div class="vid-sub mt-2 text-xs font-bold text-gold-400">— Welly Leo, Senior Financial Consultant &amp; Ex-Branch Manager</div>
                </div>
              </div>
            </div>`,
        },
        {
          duration: 6500,
          caption:
            "Mari duduk bersama dalam sesi obrolan tertutup 30 menit untuk memetakan potensi bisnis keuangan Anda. Klik tombol WhatsApp untuk menjadwalkan.",
          html: `
            <div class="text-center max-w-3xl mx-auto space-y-3">
              <div class="vid-kicker w-12 h-12 mx-auto rounded-2xl bg-em-500/20 border border-em-400/40 flex items-center justify-center text-em-400 text-xl font-bold anim-shield">&rarr;</div>
              <h3 class="vid-title text-xl sm:text-3xl font-extrabold text-ivory">Saatnya Naik Kelas Menjadi <span class="vid-highlight-shimmer">Pemilik Bisnis Keuangan.</span></h3>
              <p class="vid-sub text-xs sm:text-sm text-sage">Hubungi saya langsung via WhatsApp <strong class="text-gold-300 font-mono-num">0816-602-318</strong> untuk sesi diskusi profesional 1-on-1 (100% rahasia).</p>
            </div>`,
        },
      ],
    },
  };

  // Real MP3 Audio Controller — ONLY plays when a Video is actively playing, with smooth Fade-In & Fade-Out!
  const TARGET_VOLUME = 0.45;
  const FADE_IN_MS = 1400;
  const FADE_OUT_MS = 950;
  const END_FADE_OUT_MS = 1500;

  const videoAudio = new Audio("./assets/audio/bgm.mp3");
  videoAudio.loop = true;
  videoAudio.volume = 0;
  videoAudio.preload = "auto";
  videoAudio.addEventListener("error", () => {
    if (!videoAudio.dataset.fallbackTried) {
      videoAudio.dataset.fallbackTried = "1";
      videoAudio.src = encodeURI("./assets/audio/\u0130brahimDeep-Coincidence_011_128k.mp3");
    }
  });

  let audioMuted = false;
  let audioFadeRaf = null;
  let endFadeTimerId = null;
  let currentVideoId = "krk";
  let currentSceneIdx = 0;
  let isPlaying = false;
  let hasEnded = false;
  let timerId = null;
  let progressInterval = null;
  let sceneStartTime = 0;

  const container = document.getElementById("videoSceneContainer");
  const playOverlay = document.getElementById("videoPlayOverlay");
  const overlayLabel = document.getElementById("videoOverlayLabel");
  const badgeEl = document.getElementById("videoBadgeLabel");
  const counterEl = document.getElementById("videoSceneCounter");
  const captionEl = document.getElementById("videoCaption");
  const progressBar = document.getElementById("videoProgressBar");
  const progressTrack = document.getElementById("videoProgressTrack");
  const playBtn = document.getElementById("videoPlayBtn");
  const playIcon = document.getElementById("videoPlayIcon");
  const playText = document.getElementById("videoPlayText");
  const prevBtn = document.getElementById("videoPrevBtn");
  const nextBtn = document.getElementById("videoNextBtn");
  const voiceBtn = document.getElementById("videoVoiceBtn");
  const voiceIcon = document.getElementById("videoVoiceIcon");
  const voiceText = document.getElementById("videoVoiceText");
  const dotsEl = document.getElementById("videoDots");
  const ctaEl = document.getElementById("videoContextCta");
  const liveDot = document.getElementById("videoLiveDot");

  if (!container) return;

  function syncAudioUI() {
    const active = !audioMuted;
    if (voiceIcon) voiceIcon.innerHTML = active ? "&#128266;" : "&#128263;";
    if (voiceText) voiceText.textContent = active ? "Audio: On" : "Audio: Mute";
  }

  function cancelAudioFade() {
    if (audioFadeRaf) {
      cancelAnimationFrame(audioFadeRaf);
      audioFadeRaf = null;
    }
  }

  function startVideoAudio(durationMs) {
    if (audioMuted) return;
    cancelAudioFade();
    const startVol = videoAudio.paused ? 0 : videoAudio.volume;
    videoAudio.volume = startVol;
    const p = videoAudio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
    const dur = typeof durationMs === "number" ? durationMs : FADE_IN_MS;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / dur);
      // Cubic ease-out for warm, natural fade-in
      const eased = 1 - Math.pow(1 - t, 3);
      videoAudio.volume = Math.min(TARGET_VOLUME, startVol + (TARGET_VOLUME - startVol) * eased);
      if (t < 1 && isPlaying && !audioMuted) {
        audioFadeRaf = requestAnimationFrame(step);
      } else {
        if (isPlaying && !audioMuted) videoAudio.volume = TARGET_VOLUME;
        audioFadeRaf = null;
      }
    }
    audioFadeRaf = requestAnimationFrame(step);
  }

  function stopVideoAudio(durationMs) {
    cancelAudioFade();
    if (videoAudio.paused) {
      videoAudio.volume = 0;
      return;
    }
    const startVol = videoAudio.volume;
    if (startVol <= 0.005) {
      videoAudio.volume = 0;
      videoAudio.pause();
      return;
    }
    const dur = typeof durationMs === "number" ? durationMs : FADE_OUT_MS;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / dur);
      // Smooth quadratic ease-out fade to silence
      const eased = 1 - Math.pow(1 - t, 2);
      videoAudio.volume = Math.max(0, startVol * (1 - eased));
      if (t < 1) {
        audioFadeRaf = requestAnimationFrame(step);
      } else {
        videoAudio.volume = 0;
        videoAudio.pause();
        audioFadeRaf = null;
      }
    }
    audioFadeRaf = requestAnimationFrame(step);
  }

  function clearTimers() {
    if (timerId) clearTimeout(timerId);
    if (endFadeTimerId) clearTimeout(endFadeTimerId);
    if (progressInterval) clearInterval(progressInterval);
    timerId = null;
    endFadeTimerId = null;
    progressInterval = null;
  }

  function renderVideo(videoId) {
    clearTimers();
    stopVideoAudio();
    hasEnded = false;
    currentVideoId = videoId;
    currentSceneIdx = 0;
    const vid = VIDEO_DATA[videoId];

    // Check if user configured a custom MP4 / YouTube URL in config.js
    const customUrl =
      window.WELLY_CONFIG &&
      window.WELLY_CONFIG.customVideoUrls &&
      window.WELLY_CONFIG.customVideoUrls[videoId];

    // Update active tab styling
    document.querySelectorAll("[data-video-id]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-video-id") === videoId);
    });

    if (badgeEl) badgeEl.textContent = vid.badge;
    if (overlayLabel) overlayLabel.textContent = vid.overlayTitle;
    if (ctaEl) {
      ctaEl.href = window.buildWaUrl(vid.waMessage);
      ctaEl.querySelector("span").textContent = vid.ctaText;
    }

    if (customUrl) {
      if (playOverlay) playOverlay.classList.add("is-hidden");
      const isMp4 = customUrl.toLowerCase().endsWith(".mp4");
      container.innerHTML = isMp4
        ? `<video src="${customUrl}" controls class="w-full h-full object-cover"></video>`
        : `<iframe src="${customUrl}" class="w-full h-full" allowfullscreen frameborder="0"></iframe>`;
      return;
    }

    // Build interactive kinetic scenes
    container.innerHTML = vid.scenes
      .map(
        (scene, idx) =>
          `<div class="video-scene ${idx === 0 ? "is-active" : ""}" data-scene-idx="${idx}">${scene.html}</div>`
      )
      .join("");

    // Build scene dots
    dotsEl.innerHTML = vid.scenes
      .map(
        (_, idx) =>
          `<button type="button" data-dot-idx="${idx}" aria-label="Scene ${idx + 1}" class="w-2.5 h-2.5 rounded-full transition ${
            idx === 0 ? "bg-gold-400 w-6" : "bg-white/25 hover:bg-white/45"
          }"></button>`
      )
      .join("");

    dotsEl.querySelectorAll("button").forEach((dot) => {
      dot.addEventListener("click", () => {
        goToScene(Number(dot.getAttribute("data-dot-idx")));
      });
    });

    if (playOverlay) playOverlay.classList.remove("is-hidden");
    showScene(0, false);
  }

  function showScene(idx, retriggerAnim) {
    const vid = VIDEO_DATA[currentVideoId];
    const total = vid.scenes.length;
    currentSceneIdx = (idx + total) % total;

    container.querySelectorAll(".video-scene").forEach((el, i) => {
      if (i === currentSceneIdx) {
        if (retriggerAnim) {
          el.classList.remove("is-active");
          void el.offsetWidth; // Force reflow so kinetic text animation replays smoothly!
        }
        el.classList.add("is-active");
      } else {
        el.classList.remove("is-active");
      }
    });

    dotsEl.querySelectorAll("button").forEach((dot, i) => {
      if (i === currentSceneIdx) {
        dot.className = "h-2.5 w-6 rounded-full bg-gold-400 transition-all";
      } else {
        dot.className = "h-2.5 w-2.5 rounded-full bg-white/25 hover:bg-white/45 transition-all";
      }
    });

    const scene = vid.scenes[currentSceneIdx];
    if (counterEl) counterEl.textContent = `Scene ${currentSceneIdx + 1} / ${total}`;
    if (captionEl) {
      captionEl.classList.remove("vid-caption-animate");
      void captionEl.offsetWidth;
      captionEl.textContent = scene.caption;
      captionEl.classList.add("vid-caption-animate");
    }

    const basePct = (currentSceneIdx / total) * 100;
    if (progressBar) progressBar.style.width = `${basePct}%`;

    if (isPlaying) {
      scheduleNextScene();
    }
  }

  function scheduleNextScene() {
    clearTimers();
    const vid = VIDEO_DATA[currentVideoId];
    const total = vid.scenes.length;
    const duration = vid.scenes[currentSceneIdx].duration;
    sceneStartTime = Date.now();

    progressInterval = setInterval(() => {
      const elapsed = Date.now() - sceneStartTime;
      const frac = Math.min(elapsed / duration, 1);
      const pct = ((currentSceneIdx + frac) / total) * 100;
      if (progressBar) progressBar.style.width = `${pct}%`;
    }, 80);

    // Jika berada di scene terakhir, mulai fade-out musik perlahan sebelum video selesai agar tidak terpotong kaku
    if (currentSceneIdx === total - 1 && duration > END_FADE_OUT_MS + 300) {
      endFadeTimerId = setTimeout(() => {
        if (isPlaying && !audioMuted) {
          stopVideoAudio(END_FADE_OUT_MS);
        }
      }, duration - END_FADE_OUT_MS);
    }

    timerId = setTimeout(() => {
      if (currentSceneIdx < total - 1) {
        showScene(currentSceneIdx + 1, true);
      } else {
        finishVideo();
      }
    }, duration);
  }

  // Video selesai: scene terakhir TETAP tampil jelas (tanpa overlay buram), audio fade-out halus, tombol jadi "Putar Ulang"
  function finishVideo() {
    isPlaying = false;
    hasEnded = true;
    clearTimers();
    stopVideoAudio(700);
    if (playOverlay) playOverlay.classList.add("is-hidden");
    if (progressBar) progressBar.style.width = "100%";
    if (playIcon) playIcon.innerHTML = "&#8635;";
    if (playText) playText.textContent = "Putar Ulang";
    if (liveDot) liveDot.classList.remove("animate-ping");
  }

  function play() {
    if (hasEnded) {
      hasEnded = false;
      currentSceneIdx = 0;
    }
    isPlaying = true;
    if (playOverlay) playOverlay.classList.add("is-hidden");
    if (playIcon) playIcon.innerHTML = "&#10074;&#10074;";
    if (playText) playText.textContent = "Jeda";
    if (liveDot) liveDot.classList.add("animate-ping");
    startVideoAudio();
    showScene(currentSceneIdx, true);
  }

  function pause() {
    isPlaying = false;
    clearTimers();
    stopVideoAudio();
    if (playOverlay) playOverlay.classList.remove("is-hidden");
    if (playIcon) playIcon.innerHTML = "&#9654;";
    if (playText) playText.textContent = "Putar";
    if (liveDot) liveDot.classList.remove("animate-ping");
  }

  function goToScene(idx) {
    clearTimers();
    hasEnded = false;
    if (!isPlaying) {
      if (playIcon) playIcon.innerHTML = "&#9654;";
      if (playText) playText.textContent = "Putar";
    }
    showScene(idx, true);
  }

  // Bind UI controls
  document.querySelectorAll("[data-video-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-video-id");
      pause();
      renderVideo(id);
      play();
    });
  });

  if (playOverlay) {
    playOverlay.addEventListener("click", () => play());
    playOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        play();
      }
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (isPlaying) pause();
      else play();
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goToScene(currentSceneIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToScene(currentSceneIdx + 1));

  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      audioMuted = !audioMuted;
      syncAudioUI();
      if (audioMuted) {
        stopVideoAudio(550);
      } else if (isPlaying) {
        startVideoAudio(900);
      }
    });
  }

  if (progressTrack) {
    progressTrack.addEventListener("click", (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const total = VIDEO_DATA[currentVideoId].scenes.length;
      const targetIdx = Math.min(total - 1, Math.floor(ratio * total));
      goToScene(targetIdx);
    });
  }

  // Public helper for external buttons (e.g., Banker section CTA)
  window.WellyVideoPlayer = {
    selectAndPlay(videoId) {
      pause();
      renderVideo(videoId);
      play();
    },
  };

  // Initialize Video 01 cleanly on load (Audio OFF until user clicks Play!)
  syncAudioUI();
  renderVideo("krk");
})();

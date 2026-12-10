/**
 * Welly Leo — 6 Kalkulator Perencanaan Finansial Profesional (Suite Lengkap + Tabel Proyeksi)
 * 1. Kalkulator Rekening Koran (KRK) + Tabel Akrual Bunga Harian
 * 2. Kalkulator Cicilan & Analisis DBR + Tabel Jadwal Angsuran Lengkap (Anuitas / Flat)
 * 3. Kalkulator Deposito Compounding (IDR / USD) + Tabel Proyeksi Tahunan + PPh 20%
 * 4. Kalkulator Perencanaan Dana Pensiun + Tabel Akumulasi Tahunan
 * 5. Kalkulator Dana Pendidikan Anak + Rumus & Tips + Tabel Akumulasi
 * 6. Kalkulator Pesangon PHK (UU No. 27/2026 — 9 Alasan) + Tabel Lapisan PPh 21 Final
 * - Semua kalkulator dimulai dari 0 dengan pemisah ribuan otomatis (.) & Terbilang
 * - Terhubung langsung ke Konsultasi Klien + Export PDF & Excel Profesional
 */
(function () {
  const yearEl = document.getElementById("calcYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const headerWaBtn = document.getElementById("headerWaBtn");
  if (headerWaBtn && window.buildWaUrl) {
    headerWaBtn.href = window.buildWaUrl(window.WELLY_CONFIG.messages.clientConsultation);
  }

  const BULAN_NAMES = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  const BULAN_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  // Formatters
  function fmtNumberId(num) {
    const clean = Math.max(0, Math.round(Number(num) || 0));
    return clean.toLocaleString("id-ID");
  }

  function parseFormattedInt(str) {
    const digits = String(str || "").replace(/\D/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function fmtCur(num, currency = "IDR") {
    const clean = Math.round(Number(num) || 0);
    if (currency === "USD") {
      return "US$ " + clean.toLocaleString("en-US");
    }
    return "Rp " + clean.toLocaleString("id-ID");
  }

  function fmtRp(num) {
    return fmtCur(num, "IDR");
  }

  function fmtPct(num, digits = 1) {
    return (Number(num) || 0).toFixed(digits).replace(".", ",") + "%";
  }

  function fmtTerbilangRingkas(num, currency = "IDR") {
    const n = Math.max(0, Math.round(Number(num) || 0));
    if (n === 0) return "";
    if (currency === "USD") {
      if (n >= 1e9) return `Terbilang: US$ ${(n / 1e9).toFixed(2).replace(/\.00$/, "")} Miliar`;
      if (n >= 1e6) return `Terbilang: US$ ${(n / 1e6).toFixed(2).replace(/\.00$/, "")} Juta`;
      if (n >= 1e3) return `Terbilang: US$ ${(n / 1e3).toFixed(1).replace(/\.0$/, "")} Ribu`;
      return `Terbilang: US$ ${n.toLocaleString("en-US")}`;
    }
    if (n >= 1e12) return `Terbilang: ${(n / 1e12).toFixed(2).replace(/\.00$/, "").replace(".", ",")} Triliun`;
    if (n >= 1e9) return `Terbilang: ${(n / 1e9).toFixed(2).replace(/\.00$/, "").replace(".", ",")} Miliar`;
    if (n >= 1e6) return `Terbilang: ${(n / 1e6).toFixed(2).replace(/\.00$/, "").replace(".", ",")} Juta`;
    if (n >= 1e3) return `Terbilang: ${(n / 1e3).toFixed(1).replace(/\.0$/, "").replace(".", ",")} Ribu`;
    return `Terbilang: Rp ${n.toLocaleString("id-ID")}`;
  }

  // Animated Primary Value Counter
  let animFrameId = null;
  let lastPrimaryVal = 0;
  function animatePrimary(targetVal, currency, suffixText) {
    const el = document.getElementById("primaryMetricValue");
    if (!el) return;
    if (animFrameId) cancelAnimationFrame(animFrameId);

    const startVal = lastPrimaryVal;
    const diff = targetVal - startVal;
    const duration = 300;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + diff * eased;
      el.textContent = fmtCur(current, currency) + (suffixText || "");
      if (t < 1) {
        animFrameId = requestAnimationFrame(step);
      } else {
        lastPrimaryVal = targetVal;
      }
    }
    animFrameId = requestAnimationFrame(step);
  }

  // Financial Math Helpers
  function calcLoanPmt(principal, annualRatePct, years) {
    if (principal <= 0 || years <= 0) return 0;
    const n = Math.max(1, Math.round(years * 12));
    const r = (annualRatePct / 100) / 12;
    if (r === 0) return principal / n;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  function calcMaxLoanFromPmt(maxPmt, annualRatePct, years) {
    if (maxPmt <= 0 || years <= 0) return 0;
    const n = Math.max(1, Math.round(years * 12));
    const r = (annualRatePct / 100) / 12;
    if (r === 0) return maxPmt * n;
    return maxPmt * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)));
  }

  function calcMonthlySavings(targetGap, annualReturnPct, years) {
    if (targetGap <= 0 || years <= 0) return 0;
    const n = Math.max(1, Math.round(years * 12));
    const r = (annualReturnPct / 100) / 12;
    if (r === 0) return targetGap / n;
    return (targetGap * r) / (Math.pow(1 + r, n) - 1);
  }

  // UU 27/2026 UP & UPMK Brackets
  function getUpMonths(years) {
    if (years <= 0) return 0;
    if (years < 1) return 1;
    if (years < 2) return 2;
    if (years < 3) return 3;
    if (years < 4) return 4;
    if (years < 5) return 5;
    if (years < 6) return 6;
    if (years < 7) return 7;
    if (years < 8) return 8;
    return 9;
  }

  function getUpmkMonths(years) {
    if (years < 3) return 0;
    if (years < 6) return 2;
    if (years < 9) return 3;
    if (years < 12) return 4;
    if (years < 15) return 5;
    if (years < 18) return 6;
    if (years < 21) return 7;
    if (years < 24) return 8;
    return 10;
  }

  function calcPph21Layers(bruto) {
    const layers = [
      { label: "Lapisan 1: s.d. Rp 50.000.000", rate: 0, cap: 50000000, prev: 0 },
      { label: "Lapisan 2: > Rp 50 jt s.d. Rp 100 jt", rate: 0.05, cap: 100000000, prev: 50000000 },
      { label: "Lapisan 3: > Rp 100 jt s.d. Rp 500 jt", rate: 0.15, cap: 500000000, prev: 100000000 },
      { label: "Lapisan 4: > Rp 500.000.000", rate: 0.25, cap: Infinity, prev: 500000000 },
    ];
    let totalTax = 0;
    const rows = layers.map((l) => {
      const taxable = bruto > l.prev ? Math.min(bruto, l.cap) - l.prev : 0;
      const tax = taxable * l.rate;
      totalTax += tax;
      return {
        label: l.label,
        rateStr: `${Math.round(l.rate * 100)}%`,
        taxable,
        tax,
      };
    });
    return { totalTax, rows };
  }

  // 9 Alasan PHK UU No. 27 Tahun 2026 (Pasal 233–249)
  const PHK_REASONS_UU27 = {
    pensiun: {
      label: "1. Memasuki Usia Pensiun (2x UP + 1x UPMK) — Pasal 247",
      shortLabel: "Memasuki Usia Pensiun (Pasal 247)",
      upMult: 2.0,
      upmkMult: 1.0,
      oldRule: "1,75x UP + 1x UPMK",
      newRule: "2x UP + 1x UPMK",
      isResign: false,
    },
    rugi_pailit: {
      label: "2. Tutup karena Rugi / Pailit / Force Majeure (1x UP + 1x UPMK) — Pasal 237–240",
      shortLabel: "Tutup karena Rugi / Pailit / Force Majeure (Pasal 237–240)",
      upMult: 1.0,
      upmkMult: 1.0,
      oldRule: "0,5x UP + 1x UPMK",
      newRule: "1x UP + 1x UPMK",
      isResign: false,
    },
    sp123: {
      label: "3. Pelanggaran Setelah SP 1, 2, dan 3 (1x UP + 1x UPMK) — Pasal 244",
      shortLabel: "Pelanggaran Setelah SP 1, 2, dan 3 (Pasal 244)",
      upMult: 1.0,
      upmkMult: 1.0,
      oldRule: "0,5x UP + 1x UPMK",
      newRule: "1x UP + 1x UPMK",
      isResign: false,
    },
    merger_tolak: {
      label: "4. Merger / Akuisisi: Pengusaha Menolak (2x UP + 1x UPMK) — Pasal 236",
      shortLabel: "Merger/Akuisisi: Pengusaha Menolak (Pasal 236)",
      upMult: 2.0,
      upmkMult: 1.0,
      oldRule: "1x UP + 1x UPMK",
      newRule: "2x UP + 1x UPMK",
      isResign: false,
    },
    tutup_bukan_rugi: {
      label: "5. Perusahaan Tutup Permanen Bukan Rugi (1x UP + 1,5x UPMK)",
      shortLabel: "Perusahaan Tutup Permanen (Bukan Rugi)",
      upMult: 1.0,
      upmkMult: 1.5,
      oldRule: "1x UP + 1x UPMK",
      newRule: "1x UP + 1,5x UPMK",
      isResign: false,
    },
    sakit_12: {
      label: "6. Sakit Berkepanjangan >12 Bulan (2x UP + 2x UPMK)",
      shortLabel: "Sakit Berkepanjangan (>12 Bulan)",
      upMult: 2.0,
      upmkMult: 2.0,
      oldRule: "2x UP + 1x UPMK",
      newRule: "2x UP + 2x UPMK",
      isResign: false,
    },
    meninggal: {
      label: "7. Pekerja Meninggal Dunia (2x UP + 1x UPMK) — Pasal 249",
      shortLabel: "Pekerja Meninggal Dunia (Pasal 249)",
      upMult: 2.0,
      upmkMult: 1.0,
      oldRule: "2x UP + 1x UPMK",
      newRule: "2x UP + 1x UPMK",
      isResign: false,
    },
    resign_mangkir: {
      label: "8. Resign / Mangkir 5 Hari Berturut-turut (UPH + Uang Pisah min. 1 bln) — Pasal 233",
      shortLabel: "Resign / Mangkir 5 Hari Berturut-turut (Pasal 233)",
      upMult: 0,
      upmkMult: 0,
      oldRule: "UPH + Uang Pisah",
      newRule: "UPH + Uang Pisah (min. 1 bln)",
      isResign: true,
    },
    efisiensi: {
      label: "9. Efisiensi Perusahaan / Restrukturisasi (1x UP + 1x UPMK)",
      shortLabel: "Efisiensi Perusahaan / Restrukturisasi",
      upMult: 1.0,
      upmkMult: 1.0,
      oldRule: "0,5x–1x UP + 1x UPMK",
      newRule: "1x UP + 1x UPMK",
      isResign: false,
    },
  };

  // Render helper for scrollable financial schedule table
  function renderTableHtml(tableObj) {
    if (!tableObj || !tableObj.headers) return "";
    if (!tableObj.rows || tableObj.rows.length === 0) {
      return `
        <div class="pb-card rounded-3xl p-6 text-center text-xs sm:text-sm text-sage border-white/[0.06]">
          <div class="font-bold text-ivory mb-1">${tableObj.title}</div>
          Masukkan angka simulasi di atas untuk menampilkan rincian tabel lengkap.
        </div>`;
    }
    const ths = tableObj.headers
      .map((h, i) => `<th class="${i === 0 ? "text-left" : "text-right"}">${h}</th>`)
      .join("");
    const trs = tableObj.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, i) => `<td class="${i === 0 ? "text-left font-semibold text-ivory" : "text-right font-mono-num"}">${cell}</td>`)
            .join("")}</tr>`
      )
      .join("");

    return `
      <div class="pb-card rounded-3xl p-5 sm:p-7 border-gold-500/20">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-[10px] font-mono-num font-bold uppercase tracking-[0.16em] text-gold-400">RINCIAN TABEL</span>
            <h3 class="text-base sm:text-lg font-extrabold text-ivory mt-0.5">${tableObj.title}</h3>
          </div>
          ${tableObj.badge ? `<span class="px-3 py-1 rounded-full text-[11px] font-mono-num font-semibold bg-gold-500/12 border border-gold-500/30 text-gold-300">${tableObj.badge}</span>` : ""}
        </div>
        <p class="sm:hidden text-[11px] text-sage mb-2">Geser tabel ke samping &rarr; untuk melihat semua kolom.</p>
        <div class="fin-table-wrap">
          <table class="fin-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      </div>`;
  }

  // ==================== 6 CALCULATOR DEFINITIONS ====================
  const CALCULATORS = {
    krk: {
      badge: "KALKULATOR 01",
      title: "Kalkulator Rekening Koran (KRK)",
      subtitle: "Simulasi Bunga Harian & Akrual Bulan Berjalan — Standar Perbankan 360 Hari.",
      formulaNote: "Standar Perbankan 360 Hari",
      defaults: {
        plafon: 0,
        outstanding: 0,
        bunga: 0,
        bulan: 11, // Desember
        tahun: 2026,
      },
      fields: [
        { key: "plafon", label: "Plafon Kredit / Limit KRK (Rp)", type: "currency", showTerbilang: true },
        { key: "outstanding", label: "Baki Debet / Outstanding O/S (Rp)", type: "currency", showTerbilang: true },
        { key: "bunga", label: "Suku Bunga (% p.a.)", type: "decimal", placeholder: "0" },
        {
          key: "bulan",
          label: "Bulan Akrual",
          type: "select",
          half: true,
          options: BULAN_NAMES.map((name, i) => ({ value: String(i), label: name })),
        },
        { key: "tahun", label: "Tahun", type: "integer", half: true, noSeparator: true, maxLength: 4, placeholder: "2026" },
      ],
      compute(v) {
        const plafon = Math.max(0, Number(v.plafon) || 0);
        const os = Math.max(0, Number(v.outstanding) || 0);
        const rate = Math.max(0, Number(v.bunga) || 0);
        const monthIdx = Math.min(11, Math.max(0, parseInt(v.bulan, 10) || 0));
        const year = Math.max(2000, parseInt(v.tahun, 10) || 2026);

        const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
        const bungaHarian = (os * (rate / 100)) / 360;
        const totalBungaBulan = bungaHarian * daysInMonth;
        const sisaLimit = Math.max(0, plafon - os);
        const utilPct = plafon > 0 ? Math.min(100, (os / plafon) * 100) : 0;
        const osPlusBunga = os + totalBungaBulan;

        const rows = [];
        if (os > 0 && rate > 0) {
          for (let d = 1; d <= daysInMonth; d++) {
            rows.push([
              `Tgl ${d} ${BULAN_SHORT[monthIdx]}`,
              fmtRp(os),
              `+ ${fmtRp(bungaHarian)}`,
              fmtRp(bungaHarian * d),
            ]);
          }
        }

        const utilStatus = utilPct >= 85 ? "tinggi — pertimbangkan monitoring ketat arus kas" : "terkendali";

        return {
          currency: "IDR",
          primaryLabel: `Total Bunga Bulan Berjalan (${BULAN_NAMES[monthIdx]} ${year})`,
          primaryValue: totalBungaBulan,
          primaryFormatted: fmtRp(totalBungaBulan),
          primarySub:
            os > 0
              ? `Akumulasi Bunga (${daysInMonth} Hari) • Bunga Harian: ${fmtRp(bungaHarian)} / hari`
              : "Masukkan Plafon, Baki Debet (O/S), dan Suku Bunga (% p.a.) untuk menghitung.",
          secondary: [
            { label: "Bunga Harian (O/S × Bunga / 360)", value: `${fmtRp(bungaHarian)} / hari`, accent: "text-gold-300" },
            { label: "Penggunaan Plafon", value: fmtPct(utilPct, 1), accent: utilPct >= 85 ? "text-red-400" : "text-em-400" },
            { label: "Sisa Limit Tersedia", value: fmtRp(sisaLimit), accent: "text-ivory" },
            { label: "O/S + Akrual Bunga", value: fmtRp(osPlusBunga), accent: "text-gold-300" },
          ],
          chartHtml: `
            <div class="flex justify-between text-xs mb-2">
              <span class="text-sage">Utilisasi Plafon KRK (Pembagi Baku: 360 Hari/Tahun)</span>
              <span class="font-mono-num font-bold ${utilPct >= 85 ? "text-red-400" : "text-em-400"}">${fmtPct(utilPct, 1)}</span>
            </div>
            <div class="w-full h-3 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500 ${utilPct >= 85 ? "bg-gradient-to-r from-amber-400 to-red-400" : "bg-gradient-to-r from-em-400 to-gold-400"}" style="width:${utilPct}%"></div>
            </div>`,
          advice:
            os > 0
              ? `<strong>Catatan Profesional Welly Leo:</strong> Dengan outstanding <strong>${fmtRp(os)}</strong> dan bunga <strong>${fmtPct(rate, 2)} p.a.</strong>, beban bunga harian Anda sebesar <strong>${fmtRp(bungaHarian)}</strong>. Total akrual bulan ${BULAN_NAMES[monthIdx]} ${year} (${daysInMonth} hari) = <strong>${fmtRp(totalBungaBulan)}</strong>. Penggunaan plafon <strong>${fmtPct(utilPct, 1)} (${utilStatus})</strong>.<br/><br/><strong>Rekomendasi:</strong> Pastikan ada proteksi Asuransi Jiwa / Credit Protection atas fasilitas KRK agar kewajiban pokok tidak membebani keluarga atau kelangsungan usaha jika terjadi risiko tak terduga pada debitur utama.`
              : `<strong>Info Standar Bank:</strong> Pembagi hari baku KRK perbankan adalah <strong>360 hari/tahun</strong>. Masukkan nominal di kiri untuk melihat tabel akrual bunga harian lengkap.`,
          table: {
            title: "Rincian Akrual Bunga Harian",
            badge: `${BULAN_NAMES[monthIdx]} ${year} (${daysInMonth} Hari)`,
            headers: ["Tanggal", "Baki Debet", "Bunga Harian", "Akumulasi"],
            rows,
          },
          summaryLines: [
            `• Plafon KRK: ${fmtRp(plafon)} | Baki Debet (O/S): ${fmtRp(os)} (${fmtPct(utilPct, 1)})`,
            `• Suku Bunga: ${fmtPct(rate, 2)} p.a. | Periode: ${BULAN_NAMES[monthIdx]} ${year} (${daysInMonth} hari)`,
            `• Bunga Harian (Basis 360): ${fmtRp(bungaHarian)} / hari`,
            `• Total Bunga Bulan Berjalan: ${fmtRp(totalBungaBulan)}`,
            `• Total O/S + Bunga: ${fmtRp(osPlusBunga)}`,
          ],
        };
      },
    },

    dbr: {
      badge: "KALKULATOR 02",
      title: "Kalkulator Cicilan & Analisis DBR",
      subtitle: "Hitung angsuran bulanan, total bunga, Debt Burden Ratio (DBR), dan jadwal angsuran lengkap.",
      formulaNote: "Anuitas Efektif / Flat + Jadwal Angsuran",
      defaults: {
        pinjaman: 0,
        bunga: 0,
        tenor: 0,
        skema: "anuitas",
        pendapatan: 0,
        cicilanLain: 0,
      },
      fields: [
        { key: "pinjaman", label: "Jumlah Pinjaman / Plafond (Rp)", type: "currency", showTerbilang: true },
        { key: "bunga", label: "Suku Bunga (% p.a.)", type: "decimal", half: true, placeholder: "0" },
        { key: "tenor", label: "Tenor (Tahun, maks 30)", type: "integer", half: true, max: 30, placeholder: "0" },
        {
          key: "skema",
          label: "Skema Bunga",
          type: "select",
          options: [
            { value: "anuitas", label: "Anuitas (Efektif — Standar Bank)" },
            { value: "flat", label: "Flat (Bunga Tetap)" },
          ],
        },
        { key: "pendapatan", label: "Pendapatan Bulanan (Rp) — wajib untuk DBR", type: "currency", showTerbilang: true },
        { key: "cicilanLain", label: "Angsuran Lain per Bulan (Rp) — opsional", type: "currency" },
      ],
      compute(v) {
        const loan = Math.max(0, Number(v.pinjaman) || 0);
        const rate = Math.max(0, Number(v.bunga) || 0);
        const tenor = Math.min(30, Math.max(0, parseInt(v.tenor, 10) || 0));
        const skema = v.skema === "flat" ? "flat" : "anuitas";
        const income = Math.max(0, Number(v.pendapatan) || 0);
        const other = Math.max(0, Number(v.cicilanLain) || 0);

        const n = tenor * 12;
        let angsuran = 0;
        let totalBunga = 0;
        let totalBayar = 0;
        const rows = [];

        if (loan > 0 && n > 0) {
          if (skema === "flat") {
            const pokokBln = loan / n;
            const bungaBln = (loan * (rate / 100)) / 12;
            angsuran = pokokBln + bungaBln;
            totalBunga = bungaBln * n;
            totalBayar = loan + totalBunga;
            let sisa = loan;
            for (let m = 1; m <= n; m++) {
              sisa = Math.max(0, sisa - pokokBln);
              rows.push([`Bulan ${m}`, fmtRp(angsuran), fmtRp(pokokBln), fmtRp(bungaBln), fmtRp(sisa)]);
            }
          } else {
            angsuran = calcLoanPmt(loan, rate, tenor);
            const r = rate / 100 / 12;
            let sisa = loan;
            for (let m = 1; m <= n; m++) {
              const bungaBln = sisa * r;
              const pokokBln = Math.min(sisa, angsuran - bungaBln);
              sisa = Math.max(0, sisa - pokokBln);
              totalBunga += bungaBln;
              rows.push([`Bulan ${m}`, fmtRp(angsuran), fmtRp(pokokBln), fmtRp(bungaBln), fmtRp(sisa)]);
            }
            totalBayar = loan + totalBunga;
          }
        }

        const totalCicilan = angsuran + other;
        const dbr = income > 0 ? (totalCicilan / income) * 100 : 0;
        const batasAngsuranBaru30 = Math.max(0, income * 0.3 - other);
        const plafonAman30 =
          skema === "flat" && n > 0
            ? batasAngsuranBaru30 / (1 / n + rate / 100 / 12)
            : calcMaxLoanFromPmt(batasAngsuranBaru30, rate, tenor);

        let dbrClass = "text-sage";
        let dbrZone = "Menunggu Input";
        let barColor = "from-em-500 to-em-400";
        if (income > 0 && totalCicilan > 0) {
          if (dbr > 40) {
            dbrClass = "text-red-400";
            dbrZone = `Berisiko tinggi (DBR ${fmtPct(dbr, 1)})`;
            barColor = "from-amber-500 to-red-500";
          } else if (dbr > 30) {
            dbrClass = "text-amber-400";
            dbrZone = `Waspada / Batas Atas (DBR ${fmtPct(dbr, 1)})`;
            barColor = "from-gold-500 to-amber-400";
          } else {
            dbrClass = "text-em-400";
            dbrZone = `Sehat & Bankable (DBR ${fmtPct(dbr, 1)})`;
          }
        }

        const adviceHtml =
          loan > 0 && income > 0
            ? dbr > 40
              ? `<strong>Rekomendasi Profesional Welly Leo:</strong> <span class="text-red-400 font-semibold">${dbrZone}</span>. Angsuran melebihi 40% pendapatan dan berpotensi membebani arus kas bulanan.<br/><br/><strong>Rekomendasi:</strong> Turunkan plafon ke sekitar <strong>${fmtRp(plafonAman30)}</strong> (agar sesuai batas ideal DBR 30%) atau sesuaikan tenor. Lindungi pinjaman dengan asuransi jiwa / credit protection agar kewajiban tidak membebani keluarga.`
              : `<strong>Rekomendasi Profesional Welly Leo:</strong> <span class="text-em-400 font-semibold">${dbrZone}</span>. Struktur cicilan Anda berada dalam batas sehat perbankan. Pastikan kewajiban pinjaman sebesar <strong>${fmtRp(loan)}</strong> dilengkapi proteksi jiwa/kredit agar aset tetap aman.`
            : `<strong>Analisa DBR Perbankan:</strong> Masukkan Plafond, Bunga, Tenor, dan Pendapatan Bulanan untuk melihat jadwal angsuran lengkap serta batas aman DBR 30%.`;

        return {
          currency: "IDR",
          primaryLabel: "Angsuran Bulanan",
          primaryValue: angsuran,
          primaryFormatted: fmtRp(angsuran),
          primarySub:
            n > 0
              ? `Skema ${skema === "flat" ? "Flat" : "Anuitas Efektif"} • ${n} bulan (${tenor} tahun)`
              : "Isi jumlah pinjaman, bunga, dan tenor untuk melihat angsuran & tabel jadwal.",
          secondary: [
            { label: "Total Bunga", value: fmtRp(totalBunga), accent: "text-gold-300" },
            { label: "Total Pokok + Bunga", value: fmtRp(totalBayar), accent: "text-ivory" },
            { label: "DBR (Debt Burden Ratio)", value: fmtPct(dbr, 1), accent: dbrClass },
            { label: "Batas Angsuran Baru (DBR 30%)", value: fmtRp(batasAngsuranBaru30), accent: "text-em-400" },
          ],
          chartHtml: `
            <div class="flex justify-between text-xs mb-2">
              <span class="text-sage">Zona DBR (Ideal &le; 30% | Waspada 31%–40% | Merah &gt; 40%)</span>
              <span class="font-mono-num font-bold ${dbrClass}">${fmtPct(dbr, 1)}</span>
            </div>
            <div class="w-full h-3 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500" style="width:${Math.min(100, dbr)}%"></div>
            </div>`,
          advice: adviceHtml,
          table: {
            title: "Jadwal Angsuran Lengkap",
            badge: n > 0 ? `${n} Bulan (${skema === "flat" ? "Flat" : "Anuitas"})` : "0 Bulan",
            headers: ["Bulan", "Angsuran", "Pokok", "Bunga", "Sisa Pokok"],
            rows,
          },
          summaryLines: [
            `• Plafond Pinjaman: ${fmtRp(loan)} (${fmtPct(rate, 2)} p.a., ${tenor} thn, ${skema === "flat" ? "Flat" : "Anuitas"})`,
            `• Angsuran Bulanan: ${fmtRp(angsuran)}`,
            `• Total Bunga: ${fmtRp(totalBunga)} | Total Bayar: ${fmtRp(totalBayar)}`,
            `• Pendapatan: ${fmtRp(income)} | Cicilan Lain: ${fmtRp(other)}`,
            `• Rasio DBR: ${fmtPct(dbr, 1)} (Batas Angsuran DBR 30%: ${fmtRp(batasAngsuranBaru30)})`,
          ],
        };
      },
    },

    deposito: {
      badge: "KALKULATOR 03",
      title: "Kalkulator Deposito Compounding (IDR / USD)",
      subtitle: "Penempatan pokok berkala dalam IDR atau USD, bunga berbunga, PPh final 20%, dan tabel proyeksi lengkap.",
      formulaNote: "Compounding IDR/USD + PPh Final 20%",
      defaults: {
        mataUang: "IDR",
        penempatan: 0,
        frekuensi: "tahunan",
        lamaSetoran: 0,
        totalTenor: 0,
        bunga: 0,
        usiaAwal: 0,
        inflasi: 0,
      },
      fields: [
        {
          key: "mataUang",
          label: "Mata Uang",
          type: "select",
          options: [
            { value: "IDR", label: "IDR (Rupiah)" },
            { value: "USD", label: "USD (Dolar AS)" },
          ],
        },
        { key: "penempatan", label: "Penempatan Pokok per Periode", type: "currency", dynamicCurrency: true, showTerbilang: true },
        {
          key: "frekuensi",
          label: "Frekuensi Setoran",
          type: "select",
          half: true,
          options: [
            { value: "tahunan", label: "Tahunan" },
            { value: "bulanan", label: "Bulanan" },
          ],
        },
        { key: "lamaSetoran", label: "Lama Setoran (Thn / Bln)", type: "integer", half: true, max: 240, placeholder: "0" },
        { key: "totalTenor", label: "Total Tenor Compounding (Tahun)", type: "integer", half: true, max: 40, placeholder: "0" },
        { key: "bunga", label: "Suku Bunga p.a. (%)", type: "decimal", half: true, placeholder: "0" },
        { key: "usiaAwal", label: "Usia Awal (opsional)", type: "integer", half: true, max: 90, placeholder: "0" },
        { key: "inflasi", label: "Asumsi Inflasi p.a. (%)", type: "decimal", half: true, placeholder: "0" },
      ],
      compute(v) {
        const cur = v.mataUang === "USD" ? "USD" : "IDR";
        const deposit = Math.max(0, Number(v.penempatan) || 0);
        const freq = v.frekuensi === "bulanan" ? "bulanan" : "tahunan";
        const lamaSetor = Math.max(0, parseInt(v.lamaSetoran, 10) || 0);
        const totalTenor = Math.min(40, Math.max(0, parseInt(v.totalTenor, 10) || 0));
        const rate = Math.max(0, Number(v.bunga) || 0);
        const startAge = Math.max(0, parseInt(v.usiaAwal, 10) || 0);
        const inflasi = Math.max(0, Number(v.inflasi) || 0);

        const netRate = rate * 0.8; // PPh final 20%
        const realRate = netRate - inflasi;

        let saldo = 0;
        let totalModal = 0;
        let totalBungaKotor = 0;
        let totalPajak = 0;
        let totalBungaBersih = 0;
        const rows = [];

        if (deposit > 0 && totalTenor > 0) {
          for (let y = 1; y <= totalTenor; y++) {
            let setoranTahunIni = 0;
            let bungaKotorTahunIni = 0;
            let pajakTahunIni = 0;
            let bungaBersihTahunIni = 0;

            if (freq === "tahunan") {
              if (y <= lamaSetor) {
                setoranTahunIni = deposit;
                saldo += deposit;
                totalModal += deposit;
              }
              bungaKotorTahunIni = saldo * (rate / 100);
              pajakTahunIni = bungaKotorTahunIni * 0.2;
              bungaBersihTahunIni = bungaKotorTahunIni - pajakTahunIni;
              saldo += bungaBersihTahunIni;
            } else {
              // Bulanan: lamaSetor dalam bulan (mis. 12, 24, 60)
              for (let m = 1; m <= 12; m++) {
                const absMonth = (y - 1) * 12 + m;
                if (absMonth <= lamaSetor) {
                  setoranTahunIni += deposit;
                  saldo += deposit;
                  totalModal += deposit;
                }
                const bk = saldo * (rate / 100 / 12);
                const pj = bk * 0.2;
                const bb = bk - pj;
                bungaKotorTahunIni += bk;
                pajakTahunIni += pj;
                bungaBersihTahunIni += bb;
                saldo += bb;
              }
            }

            totalBungaKotor += bungaKotorTahunIni;
            totalPajak += pajakTahunIni;
            totalBungaBersih += bungaBersihTahunIni;

            rows.push([
              `Thn ${y}`,
              startAge > 0 ? `${startAge + y} thn` : "-",
              fmtCur(setoranTahunIni, cur),
              fmtCur(bungaKotorTahunIni, cur),
              fmtCur(pajakTahunIni, cur),
              fmtCur(bungaBersihTahunIni, cur),
              fmtCur(saldo, cur),
            ]);
          }
        }

        const multiple = totalModal > 0 ? saldo / totalModal : 0;
        const lpsWarning =
          cur === "IDR" && saldo > 2000000000
            ? `<br/><br/><span class="text-gold-300 font-semibold">Perhatian penjaminan LPS:</span> nilai akhir melampaui <strong>Rp 2 miliar</strong>. Sesuai ketentuan LPS (batas per nasabah per bank), pertimbangkan penyebaran ke beberapa bank atau diversifikasi ke instrumen Paper Asset.`
            : "";
        const ageNote =
          startAge > 0 && totalTenor > 0
            ? `<br/>Dana mencapai usia sekitar <strong>${startAge + totalTenor} tahun</strong>. Pastikan porsi likuid sudah cukup untuk kebutuhan masa pensiun.`
            : "";

        return {
          currency: cur,
          primaryLabel: `Nilai Akhir — Pokok + Bunga Bersih (${cur})`,
          primaryValue: saldo,
          primaryFormatted: fmtCur(saldo, cur),
          primarySub:
            totalModal > 0
              ? `Setara ${multiple.toFixed(2).replace(".", ",")}× dari total modal disetor (${fmtCur(totalModal, cur)})`
              : "Pilih mata uang IDR/USD, masukkan penempatan pokok, lama setoran, tenor, dan suku bunga.",
          secondary: [
            { label: "Total Modal Disetor", value: fmtCur(totalModal, cur), accent: "text-ivory" },
            { label: "Total Bunga Kotor", value: fmtCur(totalBungaKotor, cur), accent: "text-gold-300" },
            { label: "PPh Final 20%", value: fmtCur(totalPajak, cur), accent: "text-red-400" },
            { label: "Total Bunga Bersih", value: fmtCur(totalBungaBersih, cur), accent: "text-em-400" },
            { label: "Imbal Hasil Bersih Efektif p.a.", value: fmtPct(netRate, 2), accent: "text-ivory" },
            { label: "Imbal Hasil Riil p.a.", value: fmtPct(realRate, 2), accent: realRate < 0 ? "text-red-400" : "text-em-400" },
          ],
          chartHtml: `
            <div class="flex justify-between text-xs mb-2">
              <span class="text-sage">Komposisi Nilai Akhir: Modal Disetor vs Bunga Bersih</span>
              <span class="font-mono-num text-gold-300">${multiple > 0 ? multiple.toFixed(2) + "x" : "0x"}</span>
            </div>
            <div class="w-full h-3 rounded-full bg-white/10 overflow-hidden flex">
              <div class="h-full bg-gold-400 transition-all duration-500" style="width:${saldo > 0 ? (totalModal / saldo) * 100 : 0}%"></div>
              <div class="h-full bg-em-400 transition-all duration-500" style="width:${saldo > 0 ? (totalBungaBersih / saldo) * 100 : 0}%"></div>
            </div>
            <div class="flex justify-between text-[11px] text-sage mt-2">
              <span>Modal: ${fmtCur(totalModal, cur)}</span>
              <span>Bunga Bersih: ${fmtCur(totalBungaBersih, cur)}</span>
            </div>`,
          advice:
            saldo > 0
              ? `<strong>Rekomendasi Profesional Welly Leo:</strong> Imbal hasil bersih efektif <strong>${fmtPct(netRate, 2)} p.a.</strong> setelah PPh 20%. Setelah asumsi inflasi ${fmtPct(inflasi, 1)}, imbal hasil riil sekitar <strong>${fmtPct(realRate, 2)} p.a.</strong>${lpsWarning}${ageNote}`
              : `<strong>Info Deposito IDR / USD:</strong> Bunga dikapitalisasi tiap periode dengan potongan PPh final 20%. Masukkan data di sebelah kiri untuk melihat tabel proyeksi lengkap.`,
          table: {
            title: `Tabel Proyeksi Deposito Compounding (${cur})`,
            badge: totalTenor > 0 ? `${totalTenor} Tahun • ${freq === "tahunan" ? "Setoran Tahunan" : "Setoran Bulanan"}` : "0 Tahun",
            headers: ["Tahun", "Usia", "Setoran", "Bunga Kotor", "PPh 20%", "Bunga Bersih", "Saldo Akhir"],
            rows,
          },
          summaryLines: [
            `• Mata Uang: ${cur} | Penempatan: ${fmtCur(deposit, cur)} (${freq}, lama setoran: ${lamaSetor})`,
            `• Tenor Compounding: ${totalTenor} thn | Bunga Gross: ${fmtPct(rate, 2)} p.a. (Net: ${fmtPct(netRate, 2)} p.a.)`,
            `• Total Modal Disetor: ${fmtCur(totalModal, cur)}`,
            `• Total Bunga Bersih: ${fmtCur(totalBungaBersih, cur)} (PPh 20%: ${fmtCur(totalPajak, cur)})`,
            `• Nilai Akhir (Pokok + Bunga Bersih): ${fmtCur(saldo, cur)} (${multiple.toFixed(2)}×)`,
          ],
        };
      },
    },

    pensiun: {
      badge: "KALKULATOR 04",
      title: "Kalkulator Perencanaan Dana Pensiun",
      subtitle: "Proyeksi pengeluaran saat pensiun akibat inflasi, target total modal, dan investasi bulanan ideal.",
      formulaNote: "Proyeksi Inflasi & Akumulasi Pensiun",
      defaults: {
        biayaBulanan: 0,
        usiaSekarang: 0,
        usiaPensiun: 0,
        lamaPensiun: 0,
        inflasi: 0,
        returnInv: 0,
      },
      fields: [
        { key: "biayaBulanan", label: "Pengeluaran Bulanan Saat Ini (Rp)", type: "currency", showTerbilang: true },
        { key: "usiaSekarang", label: "Usia Saat Ini", type: "integer", half: true, max: 80, placeholder: "0" },
        { key: "usiaPensiun", label: "Usia Pensiun Target", type: "integer", half: true, max: 85, placeholder: "0" },
        { key: "lamaPensiun", label: "Lama Pensiun (Tahun)", type: "integer", half: true, max: 40, placeholder: "0" },
        { key: "inflasi", label: "Asumsi Inflasi (% / thn)", type: "decimal", half: true, placeholder: "0" },
        { key: "returnInv", label: "Asumsi Return Investasi (% / thn)", type: "decimal", placeholder: "0" },
      ],
      compute(v) {
        const biayaNow = Math.max(0, Number(v.biayaBulanan) || 0);
        const ageNow = Math.max(0, parseInt(v.usiaSekarang, 10) || 0);
        const ageRet = Math.max(0, parseInt(v.usiaPensiun, 10) || 0);
        const lamaPensiun = Math.max(0, parseInt(v.lamaPensiun, 10) || 0);
        const inf = Math.max(0, Number(v.inflasi) || 0);
        const ret = Math.max(0, Number(v.returnInv) || 0);

        const yrs = Math.max(0, ageRet - ageNow);
        const biayaPensiunBln = biayaNow * Math.pow(1 + inf / 100, yrs);
        const totalModal = biayaPensiunBln * 12 * lamaPensiun;
        const investBulanan = calcMonthlySavings(totalModal, ret, yrs);

        const rows = [];
        if (investBulanan > 0 && yrs > 0) {
          let acc = 0;
          const rm = ret / 100 / 12;
          for (let y = 1; y <= yrs; y++) {
            const startBal = acc;
            let setoranThn = 0;
            for (let m = 1; m <= 12; m++) {
              acc = acc * (1 + rm) + investBulanan;
              setoranThn += investBulanan;
            }
            const retThn = Math.max(0, acc - startBal - setoranThn);
            rows.push([
              `Tahun ${y}`,
              `${ageNow + y} thn`,
              fmtRp(setoranThn),
              fmtRp(retThn),
              fmtRp(acc),
            ]);
          }
        }

        return {
          currency: "IDR",
          primaryLabel: "Investasi Bulanan s.d Usia Pensiun",
          primaryValue: investBulanan,
          primarySuffix: " / bulan",
          primaryFormatted: `${fmtRp(investBulanan)} / bulan`,
          primarySub:
            yrs > 0 && totalModal > 0
              ? `Horizon ${yrs} tahun menuju usia ${ageRet} tahun dengan estimasi return ${fmtPct(ret, 1)}/thn`
              : "Isi pengeluaran bulanan, usia sekarang, usia pensiun, lama pensiun, inflasi, dan return.",
          secondary: [
            { label: "Pengeluaran Bulanan Saat Pensiun", value: fmtRp(biayaPensiunBln), accent: "text-gold-300" },
            { label: "Target Total Modal Pensiun", value: fmtRp(totalModal), accent: "text-em-400" },
            { label: "Sisa Waktu Persiapan", value: `${yrs} Tahun`, accent: "text-ivory" },
            { label: "Durasi Masa Pensiun", value: `${lamaPensiun} Tahun`, accent: "text-ivory" },
          ],
          chartHtml: `
            <div class="flex justify-between text-xs mb-2">
              <span class="text-sage">Lonjakan Biaya Hidup Bulanan Akibat Inflasi (${fmtPct(inf, 1)}/thn)</span>
              <span class="font-mono-num text-gold-300">${biayaNow > 0 ? (biayaPensiunBln / biayaNow).toFixed(2) + "x" : "0x"}</span>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs">
              <div class="rounded-xl bg-surface/80 p-3 border border-white/10">
                <div class="text-sage">Hari Ini (Usia ${ageNow})</div>
                <div class="font-mono-num font-bold text-ivory mt-1">${fmtRp(biayaNow)}/bln</div>
              </div>
              <div class="rounded-xl bg-surface/80 p-3 border border-gold-500/30">
                <div class="text-gold-300">Saat Pensiun (Usia ${ageRet})</div>
                <div class="font-mono-num font-bold text-gold-300 mt-1">${fmtRp(biayaPensiunBln)}/bln</div>
              </div>
            </div>`,
          advice:
            totalModal > 0
              ? `<strong>Analisis &amp; Rekomendasi Profesional Welly Leo:</strong> Anda memiliki waktu <strong>${yrs} tahun</strong> untuk mengumpulkan target dana pensiun sebesar <strong>${fmtRp(totalModal)}</strong>.<br/><br/>&bull; <strong>Gaya Hidup:</strong> Pengeluaran bulanan Anda saat pensiun diperkirakan melonjak menjadi <strong>${fmtRp(biayaPensiunBln)}</strong> akibat inflasi kumulatif (${fmtPct(inf, 1)}/thn).<br/>&bull; <strong>Strategi Alokasi:</strong> Fokus alokasi pada instrumen pertumbuhan tinggi di masa awal, lalu lakukan <em>derisking</em> bertahap ke instrumen berpenghasilan tetap &amp; proteksi kesehatan menjelang pensiun.`
              : `<strong>Perencanaan Pensiun:</strong> Masukkan data pengeluaran dan target usia pensiun untuk melihat proyeksi kebutuhan modal dan tabel akumulasi tahunan.`,
          table: {
            title: "Tabel Proyeksi Akumulasi Dana Pensiun",
            badge: yrs > 0 ? `${yrs} Tahun Persiapan` : "0 Tahun",
            headers: ["Tahun Ke", "Usia", "Setoran / Thn", "Estimasi Return", "Akumulasi Dana"],
            rows,
          },
          summaryLines: [
            `• Usia: ${ageNow} thn → Target Pensiun: ${ageRet} thn (Horizon ${yrs} thn, Durasi Pensiun ${lamaPensiun} thn)`,
            `• Pengeluaran Sekarang: ${fmtRp(biayaNow)}/bln → Saat Pensiun: ${fmtRp(biayaPensiunBln)}/bln`,
            `• Target Total Modal Pensiun: ${fmtRp(totalModal)}`,
            `• Investasi Bulanan Required: ${fmtRp(investBulanan)} / bulan (return ${fmtPct(ret, 1)}/thn)`,
          ],
        };
      },
    },

    pendidikan: {
      badge: "KALKULATOR 05",
      title: "Kalkulator Dana Pendidikan Anak",
      subtitle: "Hitung proyeksi biaya sekolah/kuliah masa depan akibat inflasi pendidikan dan alokasi tabungan bulanan.",
      formulaNote: "Inflasi Pendidikan Majemuk",
      defaults: {
        biayaSekarang: 0,
        usiaAnak: 0,
        usiaTarget: 0,
        inflasiPend: 0,
        returnInv: 0,
      },
      fields: [
        { key: "biayaSekarang", label: "Biaya Masuk / Sekolah Hari Ini (Rp)", type: "currency", showTerbilang: true },
        { key: "usiaAnak", label: "Usia Anak Sekarang", type: "integer", half: true, max: 20, placeholder: "0" },
        { key: "usiaTarget", label: "Usia Target Jenjang", type: "integer", half: true, max: 25, placeholder: "0" },
        { key: "inflasiPend", label: "Inflasi Pendidikan (%/thn)", type: "decimal", half: true, placeholder: "0" },
        { key: "returnInv", label: "Return Investasi (%/thn)", type: "decimal", half: true, placeholder: "0" },
      ],
      compute(v) {
        const costNow = Math.max(0, Number(v.biayaSekarang) || 0);
        const age = Math.max(0, parseInt(v.usiaAnak, 10) || 0);
        const targetAge = Math.max(0, parseInt(v.usiaTarget, 10) || 0);
        const inf = Math.max(0, Number(v.inflasiPend) || 0);
        const ret = Math.max(0, Number(v.returnInv) || 0);

        const yrs = Math.max(0, targetAge - age);
        const futureCost = costNow * Math.pow(1 + inf / 100, yrs);
        const monthlySave = calcMonthlySavings(futureCost, ret, yrs);

        const rows = [];
        if (monthlySave > 0 && yrs > 0) {
          let acc = 0;
          const rm = ret / 100 / 12;
          for (let y = 1; y <= yrs; y++) {
            const startBal = acc;
            let setoranThn = 0;
            for (let m = 1; m <= 12; m++) {
              acc = acc * (1 + rm) + monthlySave;
              setoranThn += monthlySave;
            }
            const retThn = Math.max(0, acc - startBal - setoranThn);
            rows.push([
              `Tahun ${y}`,
              `Usia ${age + y} thn`,
              fmtRp(setoranThn),
              fmtRp(retThn),
              fmtRp(acc),
            ]);
          }
        }

        return {
          currency: "IDR",
          primaryLabel: "Alokasi Menabung / Investasi Bulanan Required",
          primaryValue: monthlySave,
          primarySuffix: " / bulan",
          primaryFormatted: `${fmtRp(monthlySave)} / bulan`,
          primarySub:
            yrs > 0 && futureCost > 0
              ? `Estimasi biaya masa depan: ${fmtRp(futureCost)} (${yrs} tahun lagi)`
              : "Isi biaya sekolah hari ini, usia anak, usia target, inflasi pendidikan, dan return investasi.",
          secondary: [
            { label: "Sisa Horizon Waktu", value: `${yrs} Tahun`, accent: "text-ivory" },
            { label: "Estimasi Biaya Masa Depan", value: fmtRp(futureCost), accent: "text-gold-300" },
            { label: "Biaya Hari Ini", value: fmtRp(costNow), accent: "text-sage" },
            { label: "Kenaikan Inflasi Total", value: costNow > 0 ? `${(futureCost / costNow).toFixed(2)}×` : "0×", accent: "text-em-400" },
          ],
          chartHtml: `
            <div class="grid sm:grid-cols-2 gap-3 text-xs">
              <div class="rounded-xl bg-surface/85 p-3.5 border border-white/10 space-y-1.5">
                <div class="font-bold text-ivory">Cara Menghitung Dana Pendidikan</div>
                <div class="font-mono-num text-[11px] text-gold-300 bg-obsidian/80 p-2 rounded-lg border border-gold-500/20">
                  Biaya Nanti = Biaya Hari Ini × (1 + Inflasi) ^ Tahun
                </div>
                <p class="text-[11px] text-sage">Inflasi pendidikan umumnya 10%–15%/thn, lebih tinggi dari inflasi umum.</p>
              </div>
              <div class="rounded-xl bg-surface/85 p-3.5 border border-em-400/20 space-y-1.5">
                <div class="font-bold text-em-400">3 Tips Menyiapkan Dana Pendidikan</div>
                <p class="text-[11px] text-sage">1. Pisahkan target tiap jenjang (SD/SMP/SMA/Kuliah).<br/>2. Pilih instrumen sesuai horizon (&lt;3 thn stabil, &gt;5 thn pertumbuhan).<br/>3. Derisking 1–2 tahun sebelum dipakai + lengkapi <em>Payor Protection</em>.</p>
              </div>
            </div>`,
          advice:
            futureCost > 0
              ? `<strong>Kesimpulan Perencanaan Dana Pendidikan:</strong> Anak Anda saat ini berusia <strong>${age} tahun</strong> dan memiliki waktu <strong>${yrs} tahun</strong> sebelum memasuki jenjang target pada usia <strong>${targetAge} tahun</strong>. Akibat asumsi inflasi pendidikan <strong>${fmtPct(inf, 1)}/tahun</strong>, perkiraan biaya naik dari <strong>${fmtRp(costNow)}</strong> menjadi <strong>${fmtRp(futureCost)}</strong>. Disarankan menyisihkan <strong>${fmtRp(monthlySave)}/bulan</strong> pada instrumen berimbal hasil rata-rata <strong>${fmtPct(ret, 1)}/tahun</strong>.`
              : `<strong>Catatan Orang Tua:</strong> Masukkan perkiraan biaya masuk saat ini dan usia anak untuk menghitung kebutuhan dana pendidikan masa depan.`,
          table: {
            title: "Tabel Akumulasi Dana Pendidikan Tahunan",
            badge: yrs > 0 ? `Horizon ${yrs} Tahun` : "0 Tahun",
            headers: ["Tahun Ke", "Usia Anak", "Setoran / Thn", "Estimasi Return", "Akumulasi Dana"],
            rows,
          },
          summaryLines: [
            `• Usia Anak: ${age} thn → Target Jenjang: ${targetAge} thn (Horizon ${yrs} thn)`,
            `• Biaya Saat Ini: ${fmtRp(costNow)} | Inflasi Pendidikan: ${fmtPct(inf, 1)}/thn`,
            `• Estimasi Biaya Masa Depan: ${fmtRp(futureCost)}`,
            `• Alokasi Investasi Bulanan: ${fmtRp(monthlySave)} / bulan (return ${fmtPct(ret, 1)}/thn)`,
          ],
        };
      },
    },

    pesangon: {
      badge: "KALKULATOR 06 • REGULASI TERBARU",
      title: "Kalkulator Pesangon PHK (UU No. 27/2026 & PPh 21)",
      subtitle: "Acuan UU No. 27 Tahun 2026 (menggantikan PP 35/2021) — 9 Alasan PHK, PPh 21 Final, & Dana Cadangan Pasal 253.",
      formulaNote: "UU No. 27 Tahun 2026 (Berlaku 28 Okt 2026)",
      defaults: {
        gaji: 0,
        masaKerja: 0,
        alasanPhk: "pensiun",
        uphTambahan: 0,
        jumlahKaryawan: 0,
      },
      fields: [
        { key: "gaji", label: "Gaji Pokok + Tunjangan Tetap (Rp)", type: "currency", showTerbilang: true },
        { key: "masaKerja", label: "Masa Kerja (Tahun)", type: "integer", half: true, max: 45, placeholder: "0" },
        { key: "jumlahKaryawan", label: "Jumlah Karyawan (0 = 1 org)", type: "integer", half: true, max: 10000, placeholder: "0" },
        {
          key: "alasanPhk",
          label: "Alasan PHK (9 Kategori — UU No. 27/2026)",
          type: "select",
          options: Object.keys(PHK_REASONS_UU27).map((k) => ({
            value: k,
            label: PHK_REASONS_UU27[k].label,
          })),
        },
        { key: "uphTambahan", label: "Uang Penggantian Hak (UPH) & Uang Pisah (Rp) — opsional", type: "currency" },
      ],
      compute(v) {
        const gaji = Math.max(0, Number(v.gaji) || 0);
        const years = Math.max(0, parseInt(v.masaKerja, 10) || 0);
        const qtyRaw = Math.max(0, parseInt(v.jumlahKaryawan, 10) || 0);
        const qty = qtyRaw > 0 ? qtyRaw : 1;
        const uphInput = Math.max(0, Number(v.uphTambahan) || 0);
        const reason = PHK_REASONS_UU27[v.alasanPhk] || PHK_REASONS_UU27.pensiun;

        const upMonths = getUpMonths(years);
        const upmkMonths = getUpmkMonths(years);

        let upVal = 0;
        let upmkVal = 0;
        let uphFinal = uphInput;

        if (reason.isResign) {
          // Min. 1 bulan upah jika UPH/Uang Pisah belum diisi
          if (uphFinal === 0 && gaji > 0) uphFinal = gaji;
        } else {
          upVal = upMonths * reason.upMult * gaji;
          upmkVal = upmkMonths * reason.upmkMult * gaji;
        }

        const brutoPerEmp = upVal + upmkVal + uphFinal;
        const { totalTax: pphPerEmp, rows: taxLayers } = calcPph21Layers(brutoPerEmp);
        const netPerEmp = Math.max(0, brutoPerEmp - pphPerEmp);
        const totalCorpBruto = brutoPerEmp * qty;

        const tableRows =
          brutoPerEmp > 0
            ? taxLayers.map((l) => [l.label, l.rateStr, fmtRp(l.taxable), fmtRp(l.tax)])
            : [];

        return {
          currency: "IDR",
          primaryLabel: qtyRaw > 1 ? `Total Pesangon Bersih / Org (Kewajiban ${qty} Org: ${fmtRp(totalCorpBruto)})` : "Total Pesangon Bersih (Netto)",
          primaryValue: netPerEmp,
          primaryFormatted: fmtRp(netPerEmp),
          primarySub:
            brutoPerEmp > 0
              ? `Bruto: ${fmtRp(brutoPerEmp)} − PPh 21 Final: ${fmtRp(pphPerEmp)}`
              : "Masukkan Gaji Pokok + Tunjangan Tetap, Masa Kerja, dan pilih Alasan PHK UU 27/2026.",
          secondary: [
            { label: "Uang Pesangon (UP)", value: fmtRp(upVal), accent: "text-ivory" },
            { label: "Uang Penghargaan (UPMK)", value: fmtRp(upmkVal), accent: "text-ivory" },
            { label: "Total Kompensasi Bruto", value: fmtRp(brutoPerEmp), accent: "text-gold-300" },
            { label: "Potongan Pajak PPh 21 Final", value: pphPerEmp > 0 ? `- ${fmtRp(pphPerEmp)}` : "Rp 0 (Bebas)", accent: "text-red-400" },
          ],
          chartHtml: `
            <div class="rounded-xl bg-gold-500/10 border border-gold-500/30 p-3 text-xs text-ivory/90 mb-3">
              <strong class="text-gold-300">Pembaruan Regulasi (UU No. 27/2026):</strong> ${reason.shortLabel} &rarr; <span class="text-em-400 font-bold">${reason.newRule}</span> <span class="text-sage">(aturan lama PP 35/2021: ${reason.oldRule})</span>.
            </div>
            <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
              <div class="rounded-lg bg-surface/80 p-2.5 border border-gold-500/20">
                <div class="font-bold text-gold-300">Dana Cadangan (Pasal 253)</div>
                <div class="text-sage mt-0.5">Perusahaan non-UMK wajib sediakan Dana Cadangan Pesangon.</div>
              </div>
              <div class="rounded-lg bg-surface/80 p-2.5 border border-em-400/20">
                <div class="font-bold text-em-400">Program Pensiun (Pasal 248)</div>
                <div class="text-sage mt-0.5">Iuran pensiun pemberi kerja diperhitungkan sebagai bagian pesangon.</div>
              </div>
              <div class="rounded-lg bg-surface/80 p-2.5 border border-red-400/20">
                <div class="font-bold text-red-300">Jaminan &amp; Sanksi (Ps. 295/299)</div>
                <div class="text-sage mt-0.5">Pesangon dijamin aset perusahaan; sanksi pidana s.d. 4 tahun.</div>
              </div>
            </div>`,
          advice:
            brutoPerEmp > 0
              ? `<strong>Analisis Regulasi &amp; Rekomendasi Welly Leo:</strong> Berdasarkan masa kerja <strong>${years} tahun</strong> dengan acuan <strong>UU No. 27 Tahun 2026 (${reason.newRule})</strong>, total kompensasi bruto adalah <strong>${fmtRp(brutoPerEmp)}</strong> dan hak bersih (<em>netto</em>) setelah PPh 21 Final sebesar <strong>${fmtRp(netPerEmp)}</strong>${qtyRaw > 1 ? ` (Total kewajiban bruto untuk <strong>${qty} karyawan = ${fmtRp(totalCorpBruto)}</strong>)` : ""}.<br/><br/><strong>Catatan Korporat:</strong> Kenaikan pengali di UU 27/2026 meningkatkan liabilitas pesangon secara signifikan, dan Pasal 253 mewajibkan penyediaan <strong>Dana Cadangan Pesangon</strong>. Konsultasikan struktur pencadangan &amp; integrasi program pensiun perusahaan Anda bersama Welly Leo.`
              : `<strong>Regulasi UU No. 27 Tahun 2026:</strong> Faktor pengali 0,5x dan 0,75x dihapus, pengali usia pensiun naik menjadi 2x UP. Masukkan data gaji &amp; masa kerja untuk menghitung.`,
          table: {
            title: "Rincian Tarif Pajak PPh 21 Final Pesangon (PP 68/2009)",
            badge: brutoPerEmp > 0 ? `Total Pajak: ${fmtRp(pphPerEmp)}` : "0% – 25% Progresif",
            headers: ["Lapisan Penghasilan Bruto", "Tarif", "Dasar Kena Pajak", "Pajak PPh 21"],
            rows: tableRows,
          },
          summaryLines: [
            `• Upah/Bln: ${fmtRp(gaji)} | Masa Kerja: ${years} thn | Karyawan: ${qty} org`,
            `• Alasan PHK (UU 27/2026): ${reason.shortLabel} (${reason.newRule})`,
            `• UP: ${fmtRp(upVal)} | UPMK: ${fmtRp(upmkVal)} | UPH/Uang Pisah: ${fmtRp(uphFinal)}`,
            `• Total Bruto / Org: ${fmtRp(brutoPerEmp)} | PPh 21 Final: ${fmtRp(pphPerEmp)} | Netto: ${fmtRp(netPerEmp)}`,
            ...(qtyRaw > 1 ? [`• Total Kewajiban Bruto (${qty} Karyawan): ${fmtRp(totalCorpBruto)}`] : []),
          ],
        };
      },
    },
  };

  const CALC_BUTTON_LABELS = {
    krk: "HITUNG BUNGA KRK",
    dbr: "HITUNG ANGSURAN & DBR",
    deposito: "HITUNG PROYEKSI DEPOSITO",
    pensiun: "HITUNG MODAL PENSIUN",
    pendidikan: "HITUNG DANA PENDIDIKAN",
    pesangon: "HITUNG HAK PESANGON (UU 27/2026)",
  };

  let activeId = "krk";
  const stateMap = {};
  const hasCalculated = {};
  Object.keys(CALCULATORS).forEach((k) => {
    stateMap[k] = Object.assign({}, CALCULATORS[k].defaults);
    hasCalculated[k] = false;
  });

  let lastComputed = null;

  // DOM References
  const tabsEl = document.getElementById("calcTabs");
  const inputsEl = document.getElementById("calcInputs");
  const badgeEl = document.getElementById("calcBadge");
  const titleEl = document.getElementById("calcTitle");
  const subtitleEl = document.getElementById("calcSubtitle");
  const formulaNoteEl = document.getElementById("calcFormulaNote");
  const primaryLabelEl = document.getElementById("primaryMetricLabel");
  const primaryValEl = document.getElementById("primaryMetricValue");
  const primarySubEl = document.getElementById("primaryMetricSub");
  const secondaryEl = document.getElementById("secondaryMetrics");
  const chartBoxEl = document.getElementById("visualChartBox");
  const adviceEl = document.getElementById("advisoryNote");
  const tableContainerEl = document.getElementById("calcTableContainer");
  const resetBtn = document.getElementById("resetCalcBtn");
  const resetBtnBottom = document.getElementById("resetCalcBtnBottom");
  const runCalcBtn = document.getElementById("runCalcBtn");
  const runCalcBtnLabel = document.getElementById("runCalcBtnLabel");
  const dirtyNoticeEl = document.getElementById("calcDirtyNotice");

  function showStandbyState() {
    const cfg = CALCULATORS[activeId];
    const cur = activeId === "deposito" && stateMap[activeId].mataUang === "USD" ? "USD" : "IDR";
    const btnText = CALC_BUTTON_LABELS[activeId] || "HITUNG";
    lastComputed = null;
    lastPrimaryVal = 0;

    if (dirtyNoticeEl) dirtyNoticeEl.classList.add("hidden");
    primaryLabelEl.textContent = cfg.title;
    if (primaryValEl) primaryValEl.textContent = fmtCur(0, cur);
    primarySubEl.textContent = `Lengkapi data di sebelah kiri, lalu klik tombol "${btnText}" untuk melihat hasil & tabel lengkap.`;

    secondaryEl.innerHTML = [
      { label: "Status Simulasi", value: "Menunggu Klik Hitung", accent: "text-gold-300" },
      { label: "Acuan Rumus", value: cfg.formulaNote, accent: "text-ivory" },
    ]
      .map(
        (m) => `
        <div class="rounded-xl bg-obsidian/70 border border-white/[0.06] p-3.5">
          <div class="text-[11px] text-sage">${m.label}</div>
          <div class="text-sm font-bold font-mono-num mt-1 ${m.accent}">${m.value}</div>
        </div>`
      )
      .join("");

    chartBoxEl.innerHTML = `
      <div class="text-center py-4 text-xs text-sage">
        Isi angka simulasi Anda terlebih dahulu (separator ribuan berjalan otomatis), lalu tekan <strong class="text-gold-300">${btnText}</strong>.
      </div>`;

    adviceEl.innerHTML = `<strong>Siap Dihitung:</strong> Hasil analisa profesional Welly Leo beserta tabel proyeksi lengkap akan tampil secara otomatis setelah Anda mengklik tombol <strong>${btnText}</strong>.`;

    if (tableContainerEl) {
      tableContainerEl.innerHTML = `
        <div class="pb-card rounded-3xl p-6 text-center text-xs sm:text-sm text-sage border-white/[0.06]">
          <div class="font-bold text-ivory mb-1">Tabel Rincian Proyeksi</div>
          Klik tombol <strong class="text-gold-300">${btnText}</strong> setelah selesai mengisi data untuk menampilkan tabel lengkap.
        </div>`;
    }
  }

  function renderCalculator(id) {
    if (!CALCULATORS[id]) id = "krk";
    activeId = id;
    try {
      history.replaceState(null, "", `#${id}`);
    } catch (e) {}

    const cfg = CALCULATORS[id];
    const values = stateMap[id];

    // Style Animated Calculator Cards
    tabsEl.querySelectorAll("[data-calc-tab]").forEach((btn) => {
      const isAct = btn.getAttribute("data-calc-tab") === id;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
      const statusEl = btn.querySelector(".calc-card-status");
      if (statusEl) {
        statusEl.innerHTML = isAct
          ? '<span class="text-em-400">Sedang Dibuka &#10003;</span>'
          : 'Buka kalkulator <span class="calc-cta-arrow">&rarr;</span>';
      }
    });

    badgeEl.textContent = cfg.badge;
    titleEl.textContent = cfg.title;
    subtitleEl.textContent = cfg.subtitle;
    formulaNoteEl.textContent = cfg.formulaNote;
    if (runCalcBtnLabel) runCalcBtnLabel.textContent = CALC_BUTTON_LABELS[id] || "HITUNG";

    const askActiveNameEl = document.getElementById("askActiveCalcName");
    if (askActiveNameEl) askActiveNameEl.textContent = cfg.title;

    // Auto-select relevant topic in Konsultasi Langsung Klien
    const topicSelect = document.getElementById("askTopic");
    if (topicSelect) {
      const topicMap = {
        krk: "Proteksi Rekening Koran dan Kredit Investasi",
        dbr: "Proteksi Rekening Koran dan Kredit Investasi",
        deposito: "Investasi",
        pensiun: "Perencanaan Dana Pensiun / Retirement Plan",
        pendidikan: "Perencanaan Dana Pendidikan / Educational Plan",
        pesangon: "Tax Planning / Perencanaan Dana Pesangon PHK Perusahaan",
      };
      if (topicMap[id]) topicSelect.value = topicMap[id];
    }

    const activeCurrency = id === "deposito" && values.mataUang === "USD" ? "USD" : "IDR";

    // Build responsive 2-column grid for half fields
    inputsEl.innerHTML = `<div class="grid sm:grid-cols-2 gap-4">${cfg.fields
      .map((f) => {
        const val = values[f.key];
        const spanClass = f.half ? "" : "sm:col-span-2";
        const curSymbol = f.dynamicCurrency ? (activeCurrency === "USD" ? "US$" : "Rp") : "Rp";
        const curCode = f.dynamicCurrency ? activeCurrency : "IDR";

        if (f.type === "select") {
          const opts = f.options
            .map((o) => `<option value="${o.value}" ${String(val) === String(o.value) ? "selected" : ""}>${o.label}</option>`)
            .join("");
          return `
            <div class="${spanClass}">
              <label for="inp_${f.key}" class="block text-xs sm:text-sm font-semibold text-ivory/90 mb-1.5">${f.label}</label>
              <select id="inp_${f.key}" data-key="${f.key}" class="pb-input text-xs sm:text-sm">${opts}</select>
            </div>`;
        }
        if (f.type === "currency") {
          const terb = f.showTerbilang ? fmtTerbilangRingkas(val, curCode) : "";
          return `
            <div class="${spanClass}">
              <label for="inp_${f.key}" class="block text-xs sm:text-sm font-semibold text-ivory/90 mb-1.5">${f.label}</label>
              <div class="rp-input-wrap">
                <span class="rp-prefix">${curSymbol}</span>
                <input id="inp_${f.key}" data-key="${f.key}" type="text" inputmode="numeric" autocomplete="off" placeholder="0" value="${fmtNumberId(val)}" class="pb-input has-rp font-mono-num" />
              </div>
              ${f.showTerbilang ? `<div id="terb_${f.key}" class="text-[11px] text-em-400 mt-1 min-h-[1rem] font-medium">${terb}</div>` : ""}
            </div>`;
        }
        if (f.type === "decimal") {
          return `
            <div class="${spanClass}">
              <label for="inp_${f.key}" class="block text-xs sm:text-sm font-semibold text-ivory/90 mb-1.5">${f.label}</label>
              <input id="inp_${f.key}" data-key="${f.key}" type="number" step="0.1" min="0" placeholder="${f.placeholder || "0"}" value="${val}" class="pb-input font-mono-num" />
            </div>`;
        }
        // integer (with thousand separator unless noSeparator is true, e.g. Tahun)
        const displayInt = f.noSeparator ? String(val || "") : fmtNumberId(val);
        return `
          <div class="${spanClass}">
            <label for="inp_${f.key}" class="block text-xs sm:text-sm font-semibold text-ivory/90 mb-1.5">${f.label}</label>
            <input id="inp_${f.key}" data-key="${f.key}" type="text" inputmode="numeric" autocomplete="off" ${f.maxLength ? `maxlength="${f.maxLength}"` : ""} placeholder="${f.placeholder || "0"}" value="${displayInt}" class="pb-input font-mono-num" />
          </div>`;
      })
      .join("")}</div>`;

    // Bind Input Events
    inputsEl.querySelectorAll("[data-key]").forEach((inp) => {
      const key = inp.getAttribute("data-key");
      const fieldDef = cfg.fields.find((x) => x.key === key);
      const evtName = fieldDef.type === "select" ? "change" : "input";

      if (fieldDef.type === "currency" || fieldDef.type === "integer" || fieldDef.type === "decimal") {
        inp.addEventListener("focus", () => {
          if (inp.value === "0") inp.select();
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            triggerCalculate();
          }
        });
      }

      inp.addEventListener(evtName, () => {
        if (fieldDef.type === "select") {
          stateMap[activeId][key] = inp.value;
          // If currency changed in deposito, re-render inputs so Rp <-> US$ prefix updates immediately!
          if (activeId === "deposito" && key === "mataUang") {
            hasCalculated[activeId] = false;
            renderCalculator("deposito");
            return;
          }
        } else if (fieldDef.type === "currency" || fieldDef.type === "integer") {
          if (fieldDef.noSeparator) {
            const digitsOnly = String(inp.value || "").replace(/\D/g, "").slice(0, fieldDef.maxLength || 4);
            inp.value = digitsOnly;
            stateMap[activeId][key] = digitsOnly ? parseInt(digitsOnly, 10) : 0;
          } else {
            let num = parseFormattedInt(inp.value);
            if (fieldDef.max && num > fieldDef.max) num = fieldDef.max;
            stateMap[activeId][key] = num;
            inp.value = fmtNumberId(num);
            if (fieldDef.showTerbilang) {
              const terbEl = document.getElementById(`terb_${key}`);
              const curCode = fieldDef.dynamicCurrency && stateMap[activeId].mataUang === "USD" ? "USD" : "IDR";
              if (terbEl) terbEl.textContent = fmtTerbilangRingkas(num, curCode);
            }
          }
        } else {
          stateMap[activeId][key] = Math.max(0, parseFloat(inp.value) || 0);
        }
        // Jangan hitung otomatis! Tampilkan pengingat jika sebelumnya sudah pernah dihitung.
        if (hasCalculated[activeId] && dirtyNoticeEl) {
          dirtyNoticeEl.classList.remove("hidden");
        }
      });
    });

    if (hasCalculated[activeId]) {
      recompute();
    } else {
      showStandbyState();
    }
  }

  function triggerCalculate() {
    hasCalculated[activeId] = true;
    if (dirtyNoticeEl) dirtyNoticeEl.classList.add("hidden");
    recompute();
  }

  function resetActiveCalculator() {
    stateMap[activeId] = Object.assign({}, CALCULATORS[activeId].defaults);
    hasCalculated[activeId] = false;
    renderCalculator(activeId);
  }

  function recompute() {
    const cfg = CALCULATORS[activeId];
    const res = cfg.compute(stateMap[activeId]);
    lastComputed = res;

    primaryLabelEl.textContent = res.primaryLabel;
    animatePrimary(res.primaryValue, res.currency || "IDR", res.primarySuffix || "");
    primarySubEl.textContent = res.primarySub;

    secondaryEl.innerHTML = res.secondary
      .map(
        (m) => `
        <div class="rounded-xl bg-obsidian/70 border border-white/[0.06] p-3.5">
          <div class="text-[11px] text-sage">${m.label}</div>
          <div class="text-sm sm:text-base font-bold font-mono-num mt-1 ${m.accent || "text-ivory"}">${m.value}</div>
        </div>`
      )
      .join("");

    chartBoxEl.innerHTML = res.chartHtml;
    adviceEl.innerHTML = res.advice;

    if (tableContainerEl) {
      tableContainerEl.innerHTML = renderTableHtml(res.table);
    }
  }

  // Bind 6 Animated Card Clicks
  const workspaceEl = document.getElementById("calculatorWorkspace");
  tabsEl.querySelectorAll("[data-calc-tab]").forEach((btn, idx) => {
    btn.classList.add("calc-card-enter");
    btn.style.animationDelay = `${idx * 75}ms`;
    btn.addEventListener("click", () => {
      renderCalculator(btn.getAttribute("data-calc-tab"));
      if (workspaceEl) workspaceEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (runCalcBtn) runCalcBtn.addEventListener("click", triggerCalculate);
  if (resetBtn) resetBtn.addEventListener("click", resetActiveCalculator);
  if (resetBtnBottom) resetBtnBottom.addEventListener("click", resetActiveCalculator);

  // Export buttons on calculator panel -> scroll smoothly to Konsultasi Langsung Klien (#tanyaWelly)
  const tanyaSec = document.getElementById("tanyaWelly");
  const askNameEl = document.getElementById("askName");
  const askFormatNote = document.getElementById("askRequestedFormatBadge");

  document.querySelectorAll(".scroll-to-consult-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fmt = btn.getAttribute("data-export-format") || "PDF / Excel";
      if (askFormatNote) {
        askFormatNote.textContent = `Permintaan Laporan: ${fmt} — Lengkapi biodata di bawah untuk mengunduh & kirim ke WA Welly Leo`;
        askFormatNote.classList.remove("hidden");
      }
      if (tanyaSec) {
        tanyaSec.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          if (askNameEl) askNameEl.focus();
        }, 450);
      }
    });
  });

  // Validate & Build Client Consultation Payload + WhatsApp + PDF / Excel Export
  function readClientForm() {
    const name = (document.getElementById("askName").value || "").trim();
    const age = (document.getElementById("askAge").value || "").trim();
    const business = (document.getElementById("askCompany").value || "").trim();
    const topic = document.getElementById("askTopic").value;
    const question = (document.getElementById("askQuestion").value || "").trim();
    const includeCalc = document.getElementById("askIncludeCalc").checked;
    const errEl = document.getElementById("askFormError");

    if (!name || !age || !business) {
      if (errEl) {
        errEl.textContent = "Mohon lengkapi Nama Lengkap, Usia, dan Bidang Usaha Anda terlebih dahulu.";
        errEl.classList.remove("hidden");
      }
      return null;
    }
    if (errEl) errEl.classList.add("hidden");

    return { name, age, business, topic, question, includeCalc };
  }

  function buildReportPayload(client) {
    // Pastikan hasil sudah dihitung sebelum membuat file PDF / Excel
    if (!lastComputed) {
      triggerCalculate();
    }
    const cfg = CALCULATORS[activeId];
    return {
      client,
      calcTitle: cfg.title,
      formulaNote: cfg.formulaNote,
      primaryLabel: lastComputed ? lastComputed.primaryLabel : "",
      primaryFormatted: lastComputed ? lastComputed.primaryFormatted : "Rp 0",
      primarySub: lastComputed ? lastComputed.primarySub : "",
      metrics: lastComputed ? lastComputed.secondary : [],
      table: lastComputed ? lastComputed.table : null,
      adviceHtml: lastComputed ? lastComputed.advice : "",
    };
  }

  function openClientWhatsApp(client, formatLabel) {
    const cfg = CALCULATORS[activeId];
    const lines = [
      `Halo Pak Welly, saya *${client.name}* (Usia ${client.age} tahun).`,
      `• Bidang Usaha / Profesi: ${client.business}`,
      `• Topik Konsultasi: *${client.topic}*`,
    ];
    if (formatLabel) {
      lines.push(`• Permintaan Laporan: *${formatLabel} (${cfg.title})*`);
    }
    if (client.question) {
      lines.push("", "*Pertanyaan / Catatan Saya:*", client.question);
    }
    if (client.includeCalc && lastComputed && lastComputed.summaryLines) {
      lines.push("", `*Ringkasan Simulasi — ${cfg.title}:*`, ...lastComputed.summaryLines);
    }
    lines.push("", "Mohon bantuannya untuk analisa lanjutan ya Pak. Terima kasih!");
    window.open(window.buildWaUrl(lines.join("\n")), "_blank", "noopener");
  }

  const btnPdfExport = document.getElementById("submitConsultPdf");
  const btnExcelExport = document.getElementById("submitConsultExcel");
  const askForm = document.getElementById("clientAskForm");

  if (btnPdfExport) {
    btnPdfExport.addEventListener("click", () => {
      const client = readClientForm();
      if (!client) return;
      if (window.WellyExporter) {
        window.WellyExporter.exportPdf(buildReportPayload(client));
      }
      openClientWhatsApp(client, "Laporan PDF Profesional");
    });
  }

  if (btnExcelExport) {
    btnExcelExport.addEventListener("click", () => {
      const client = readClientForm();
      if (!client) return;
      if (window.WellyExporter) {
        window.WellyExporter.exportExcel(buildReportPayload(client));
      }
      openClientWhatsApp(client, "Laporan Excel (.xls)");
    });
  }

  if (askForm) {
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const client = readClientForm();
      if (!client) return;
      openClientWhatsApp(client, "Konsultasi Langsung");
    });
  }

  // Initialize from URL hash
  const initialHash = (window.location.hash || "#krk").replace("#", "");
  renderCalculator(CALCULATORS[initialHash] ? initialHash : "krk");
})();

/**
 * Welly Leo — Executive PDF & Excel Report Exporter
 * - Excel (.xls): Native Microsoft Excel SpreadsheetML XML dengan lebar kolom presisi,
 *   tinggi baris lega, text-wrap rapi, dan palet warna Private Banking (Dark Emerald & Gold).
 * - PDF: Laporan A4 Print-Ready Eksekutif berkop resmi Welly Leo.
 * 100% client-side tanpa library eksternal (aman dibuka lokal di Opera / file://).
 */
(function () {
  function escXml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cleanAdviceText(html) {
    let text = String(html || "")
      .replace(/<\/p>\s*<p[^>]*>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/&#10003;|&#9888;|&#x2713;|&#x26A0;|✓|✔|⚠/gi, "")
      .replace(/&mdash;/gi, "—")
      .replace(/&ndash;/gi, "–")
      .replace(/&minus;/gi, "-")
      .replace(/&amp;/gi, "&")
      .replace(/&nbsp;/gi, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s+/g, "\n")
      .trim();
    // Hapus prefix duplikat jika sudah ada di awal teks
    text = text.replace(
      /^(Catatan Profesional Welly Leo|Rekomendasi Profesional Welly Leo|Analisis\s*&\s*Rekomendasi Profesional Welly Leo|Kesimpulan Perencanaan Dana Pendidikan|Analisis Regulasi\s*&\s*Rekomendasi Welly Leo)\s*:\s*/i,
      ""
    );
    return text;
  }

  function getDateStamp() {
    const now = new Date();
    return now.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function safeFilename(prefix) {
    const clean = String(prefix || "Laporan")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    return `WellyLeo_${clean}_${ymd}`;
  }

  /**
   * 1. Executive A4 Print-Ready PDF Report
   */
  function exportPdfReport(payload) {
    const { client, calcTitle, formulaNote, primaryLabel, primaryFormatted, primarySub, metrics, table, adviceHtml } = payload;
    const dateStr = getDateStamp();
    const adviceClean = cleanAdviceText(adviceHtml).replace(/\n/g, "<br/>");

    const metricsHtml = (metrics || [])
      .map(
        (m) => `
        <div class="kpi-box">
          <div class="kpi-label">${escHtml(m.label)}</div>
          <div class="kpi-val">${escHtml(m.value)}</div>
        </div>`
      )
      .join("");

    let tableHtml = "";
    if (table && table.headers && table.rows && table.rows.length > 0) {
      const ths = table.headers.map((h, i) => `<th class="${i === 0 ? "c-left" : "c-right"}">${escHtml(h)}</th>`).join("");
      const trs = table.rows
        .map((row, ri) => {
          const st = table.rowStatuses && table.rowStatuses[ri];
          const rowClass =
            st === "over" ? ' class="row-over"' :
            st === "safe" ? ' class="row-safe"' :
            st === "premi" ? ' class="row-premi"' :
            st === "cost" ? ' class="row-cost"' :
            st === "net" ? ' class="row-net"' : "";
          return `<tr${rowClass}>${row.map((cell, ci) => `<td class="${ci === 0 ? "c-left c-bold" : "c-right c-num"}">${escHtml(cell)}</td>`).join("")}</tr>`;
        })
        .join("");
      tableHtml = `
        <div class="${payload.tableOnNewPage ? "table-section-break" : "table-section-wrap"}">
          <div class="section-title">${escHtml(table.title || "Rincian Tabel Proyeksi")}</div>
          <table>
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>`;
    }

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Laporan ${escHtml(calcTitle)} — Welly Leo</title>
  <style>
    @page { size: A4; margin: 0; }
    .table-section-break { page-break-before: always; break-before: page; padding-top: 4px; }
    tr.row-premi td { background: #fef08a !important; color: #713f12 !important; font-weight: 700 !important; }
    tr.row-cost td { color: #b91c1c !important; }
    tr.row-net td { background: #d1fae5 !important; color: #065f46 !important; font-weight: 700 !important; }
    @media print {
      body { padding: 8mm 11mm !important; font-size: 11px !important; line-height: 1.35 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .sheet { box-shadow: none !important; border-radius: 0 !important; }
      .header { padding: 14px 20px !important; }
      .content { padding: 14px 20px 14px !important; }
      .client-box, .hero-box, .advice-box { padding: 10px 14px !important; margin-bottom: 10px !important; }
      .metrics-grid { gap: 8px !important; margin-bottom: 10px !important; }
      .metric-card { padding: 8px 12px !important; }
      .section-title { margin: 10px 0 6px !important; }
      table th, table td { padding: 5px 8px !important; font-size: 10.5px !important; }
      .footer { padding: 8px 20px !important; font-size: 10px !important; }
      .table-section-break { page-break-before: always; break-before: page; padding-top: 10mm !important; }
    }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, Helvetica, sans-serif;
      color: #16221d;
      background: #f4f6f5;
      margin: 0;
      padding: 20px;
      line-height: 1.5;
    }
    .toolbar {
      max-width: 820px;
      margin: 0 auto 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      background: #0b1612;
      color: #f5f2eb;
      padding: 12px 18px;
      border-radius: 12px;
      border: 1px solid #d4af6a;
    }
    .toolbar button {
      background: linear-gradient(135deg, #e5c884, #c9a156);
      color: #060d0b;
      border: none;
      padding: 9px 18px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 12px 35px rgba(0,0,0,0.12);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #07120e 0%, #10261e 100%);
      color: #f5f2eb;
      padding: 24px 28px;
      border-bottom: 4px solid #d4af6a;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }
    .brand { display: flex; align-items: center; gap: 14px; }
    .wl-badge {
      width: 48px; height: 48px; border-radius: 10px;
      border: 2px solid #d4af6a; background: rgba(212,175,106,0.12);
      display: flex; align-items: center; justify-content: center;
      font-family: Georgia, serif; font-size: 20px; font-weight: 700; color: #e5c884;
    }
    .brand h1 { margin: 0; font-size: 18px; letter-spacing: 0.06em; }
    .brand p { margin: 3px 0 0; font-size: 11px; color: #e5c884; letter-spacing: 0.08em; text-transform: uppercase; }
    .meta { text-align: right; font-size: 11px; color: #c7d5ce; }
    .meta strong { color: #f5f2eb; display: block; font-size: 12px; }
    .body { padding: 24px 28px 28px; }
    .doc-title { font-size: 20px; font-weight: 800; color: #0a1914; margin: 0 0 4px; }
    .doc-sub { font-size: 12px; color: #546960; margin: 0 0 18px; }
    .client-box {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px 20px;
      background: #f6f9f7;
      border: 1px solid #d9e5df;
      border-left: 4px solid #1b8c5c;
      border-radius: 8px;
      padding: 14px 16px;
      margin-bottom: 18px;
      font-size: 12px;
    }
    .client-box span { color: #5a6f66; display: block; font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; }
    .client-box strong { color: #0b1612; font-size: 13px; }
    .hero-kpi {
      background: linear-gradient(135deg, #0b1e17, #143227);
      color: #f5f2eb;
      border-radius: 10px;
      padding: 16px 20px;
      margin-bottom: 14px;
      border: 1px solid #c9a156;
    }
    .hero-kpi .lbl { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #d4af6a; }
    .hero-kpi .val { font-size: 26px; font-weight: 800; margin: 4px 0; color: #ffffff; }
    .hero-kpi .sub { font-size: 12px; color: #cce0d7; }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }
    .kpi-box {
      border: 1px solid #dce5e0;
      border-radius: 8px;
      padding: 10px 14px;
      background: #fafcfb;
    }
    .kpi-label { font-size: 10.5px; color: #5d7068; text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-val { font-size: 14px; font-weight: 700; color: #0c1a15; margin-top: 3px; }
    .advice-box {
      background: #fdf9ef;
      border: 1px solid #e7d19b;
      border-left: 4px solid #c9a156;
      border-radius: 8px;
      padding: 13px 16px;
      font-size: 12px;
      color: #2f2a1e;
      margin-bottom: 18px;
    }
    .section-title {
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #0e241c;
      margin: 18px 0 8px;
      padding-bottom: 5px;
      border-bottom: 2px solid #d4af6a;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      margin-bottom: 16px;
    }
    thead th {
      background: #0d221a;
      color: #f0daa2;
      padding: 8px 10px;
      font-weight: 700;
      border: 1px solid #1e3b30;
    }
    tbody td {
      padding: 6px 10px;
      border: 1px solid #e2e9e5;
      color: #1c2b24;
    }
    tbody tr:nth-child(even) { background: #f6f9f7; }
    tbody tr.row-over td { background: #fdecec !important; color: #b91c1c !important; font-weight: 700; }
    tbody tr.row-safe td { background: #e6f7ef !important; color: #0f764a !important; font-weight: 700; }
    .c-left { text-align: left; }
    .c-right { text-align: right; }
    .c-bold { font-weight: 600; }
    .c-num { font-variant-numeric: tabular-nums; }
    .footer {
      margin-top: 22px;
      padding-top: 12px;
      border-top: 1px solid #dce5e0;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #5b6e66;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .toolbar { display: none !important; }
      .sheet { box-shadow: none; border-radius: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div style="font-size:12px;">Laporan Eksekutif Siap Cetak — Pilih <strong>Save as PDF</strong> pada dialog Print.</div>
    <button onclick="window.print()">Simpan sebagai PDF / Cetak</button>
  </div>

  <div class="sheet">
    <div class="header">
      <div class="brand">
        <div class="wl-badge">WL</div>
        <div>
          <h1>WELLY LEO</h1>
          <p>Senior Financial Consultant &bull; Ex-Branch Manager &bull; Risk Specialist</p>
        </div>
      </div>
      <div class="meta">
        <strong>Executive Financial Report</strong>
        <div>Tanggal: ${escHtml(dateStr)}</div>
        <div>WA Bisnis: 0816-602-318</div>
      </div>
    </div>

    <div class="body">
      <h2 class="doc-title">${escHtml(calcTitle)}</h2>
      <p class="doc-sub">Acuan Perhitungan: ${escHtml(formulaNote || "Standar Perencanaan Finansial")}</p>

      <div class="client-box">
        <div><span>Nama Nasabah</span><strong>${escHtml(client.name || "-")}</strong></div>
        <div><span>Usia</span><strong>${escHtml(client.age ? client.age + " Tahun" : "-")}</strong></div>
        <div><span>Bidang Usaha / Profesi</span><strong>${escHtml(client.business || "-")}</strong></div>
        <div><span>Topik Konsultasi</span><strong>${escHtml(client.topic || "-")}</strong></div>
        ${payload.pengajuanPlafon ? `<div style="grid-column: 1 / -1;"><span>Pengajuan Plafond</span><strong>${escHtml(payload.pengajuanPlafon)}</strong></div>` : ""}
      </div>

      <div class="hero-kpi">
        <div class="lbl">${escHtml(primaryLabel)}</div>
        <div class="val">${escHtml(primaryFormatted)}</div>
        <div class="sub">${escHtml(primarySub)}</div>
      </div>

      <div class="kpi-grid">${metricsHtml}</div>

      <div class="advice-box">
        <strong>Catatan &amp; Rekomendasi Profesional Welly Leo:</strong><br/>
        ${adviceClean}
      </div>

      ${tableHtml}

      <div class="footer">
        <div>Disusun khusus untuk ${escHtml(client.name || "Klien")} &bull; Kerahasiaan data 100% terjaga.</div>
        <div><strong>Welly Leo Advisory</strong> &bull; WA 0816-602-318</div>
      </div>
    </div>
  </div>
  <script>
    setTimeout(function() { try { window.print(); } catch(e) {} }, 350);
  </script>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = safeFilename(calcTitle) + "_PDF_Print.html";
      a.click();
    }
  }

  /**
   * 2. Executive Native Excel SpreadsheetML XML (.xls)
   * Presisi lebar kolom, tinggi baris, warna elegan Private Banking (Dark Emerald + Champagne Gold + Soft Cream).
   */
  function buildSpreadsheetXml(payload) {
    const { client, calcTitle, formulaNote, primaryLabel, primaryFormatted, primarySub, metrics, table, adviceHtml } = payload;
    const dateStr = getDateStamp();
    const adviceClean = cleanAdviceText(adviceHtml);

    const headers = (table && table.headers && table.headers.length) ? table.headers : ["Periode", "Keterangan", "Nilai", "Total"];
    const totalCols = Math.max(5, headers.length);
    const mergeAll = totalCols - 1;

    // Auto-fit column widths (in points) based on actual header & cell text length so nothing is truncated!
    const colWidths = [];
    for (let i = 0; i < totalCols; i++) {
      let maxLen = String(headers[i] || "").length;
      if (table && table.rows) {
        table.rows.forEach((r) => {
          const len = String(r[i] != null ? r[i] : "").length;
          if (len > maxLen) maxLen = len;
        });
      }
      const minW = i === 0 ? 155 : 115;
      colWidths.push(Math.max(minW, Math.min(250, Math.round(maxLen * 7.4 + 26))));
    }

    const colDefs = colWidths.map((w) => `   <Column ss:AutoFitWidth="0" ss:Width="${w}"/>`).join("\n");

    const rowsXml = [];
    const addBlankRow = (h = 10) => rowsXml.push(`   <Row ss:Height="${h}"/>`);

    // 1. Luxury Top Banner (Dark Obsidian Emerald + Champagne Gold)
    rowsXml.push(`   <Row ss:Height="36">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="BannerTitle"><Data ss:Type="String">WELLY LEO  |  EXECUTIVE FINANCIAL ADVISORY REPORT</Data></Cell>
   </Row>`);
    rowsXml.push(`   <Row ss:Height="22">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="BannerSub"><Data ss:Type="String">${escXml(calcTitle)}  •  ${escXml(formulaNote || "Standar Perbankan")}  •  ${escXml(dateStr)}  •  WA: 0816-602-318</Data></Cell>
   </Row>`);
    addBlankRow(10);

    // 2. Section: Biodata Klien (2 clean balanced blocks)
    const leftValSpan = Math.max(1, Math.floor(totalCols / 2) - 1);
    const rightLabelIdx = leftValSpan + 2; // 1-based Excel index
    const rightValSpan = Math.max(0, totalCols - rightLabelIdx - 1);

    rowsXml.push(`   <Row ss:Height="24">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="SecEmerald"><Data ss:Type="String">  BIODATA &amp; PROFIL KLIEN</Data></Cell>
   </Row>`);

    rowsXml.push(`   <Row ss:Height="23">
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Nama Nasabah</Data></Cell>
    <Cell ${leftValSpan > 1 ? `ss:MergeAcross="${leftValSpan - 1}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.name || "-")}</Data></Cell>
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Usia</Data></Cell>
    <Cell ${rightValSpan > 0 ? `ss:MergeAcross="${rightValSpan}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.age ? client.age + " Tahun" : "-")}</Data></Cell>
   </Row>`);

    rowsXml.push(`   <Row ss:Height="24">
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Bidang Usaha</Data></Cell>
    <Cell ${leftValSpan > 1 ? `ss:MergeAcross="${leftValSpan - 1}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.business || "-")}</Data></Cell>
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Topik Konsultasi</Data></Cell>
    <Cell ${rightValSpan > 0 ? `ss:MergeAcross="${rightValSpan}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.topic || "-")}</Data></Cell>
   </Row>`);
    if (payload.pengajuanPlafon) {
      rowsXml.push(`   <Row ss:Height="24">
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Pengajuan Plafond</Data></Cell>
    <Cell ss:MergeAcross="${mergeAll - 1}" ss:StyleID="BioVal"><Data ss:Type="String">${escXml(payload.pengajuanPlafon)}</Data></Cell>
   </Row>`);
    }
    addBlankRow(10);

    // 3. Section: Ringkasan Hasil Simulasi
    const kpiLabelSpan = 1; // 2 columns merged (0..1)
    const kpiValSpan = Math.max(0, totalCols - 3); // remaining columns merged

    rowsXml.push(`   <Row ss:Height="24">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="SecDark"><Data ss:Type="String">  RINGKASAN HASIL SIMULASI</Data></Cell>
   </Row>`);

    rowsXml.push(`   <Row ss:Height="30">
    <Cell ss:MergeAcross="${kpiLabelSpan}" ss:StyleID="HeroLabel"><Data ss:Type="String">${escXml(primaryLabel)}</Data></Cell>
    <Cell ${kpiValSpan > 0 ? `ss:MergeAcross="${kpiValSpan}" ` : ""}ss:StyleID="HeroVal"><Data ss:Type="String">${escXml(primaryFormatted)}</Data></Cell>
   </Row>`);

    if (primarySub) {
      rowsXml.push(`   <Row ss:Height="21">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="HeroSub"><Data ss:Type="String">${escXml(primarySub)}</Data></Cell>
   </Row>`);
    }

    (metrics || []).forEach((m, i) => {
      const valStyle = i % 2 === 0 ? "KpiValA" : "KpiValB";
      const lblStyle = i % 2 === 0 ? "KpiLblA" : "KpiLblB";
      rowsXml.push(`   <Row ss:Height="22">
    <Cell ss:MergeAcross="${kpiLabelSpan}" ss:StyleID="${lblStyle}"><Data ss:Type="String">${escXml(m.label)}</Data></Cell>
    <Cell ${kpiValSpan > 0 ? `ss:MergeAcross="${kpiValSpan}" ` : ""}ss:StyleID="${valStyle}"><Data ss:Type="String">${escXml(m.value)}</Data></Cell>
   </Row>`);
    });
    addBlankRow(10);

    // 4. Section: Catatan & Rekomendasi Profesional Welly Leo (wrapped cleanly with generous height!)
    const estimatedLines = Math.max(3, Math.ceil(adviceClean.length / 82) + (adviceClean.match(/\n/g) || []).length + 1);
    const adviceHeight = Math.max(64, estimatedLines * 19 + 20);

    rowsXml.push(`   <Row ss:Height="23">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="SecGold"><Data ss:Type="String">  CATATAN &amp; REKOMENDASI PROFESIONAL WELLY LEO</Data></Cell>
   </Row>`);
    rowsXml.push(`   <Row ss:Height="${adviceHeight}">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="AdviceBox"><Data ss:Type="String">${escXml(adviceClean)}</Data></Cell>
   </Row>`);

    // 5. Section: Full Schedule Table
    if (table && table.headers && table.rows && table.rows.length > 0) {
      addBlankRow(12);
      rowsXml.push(`   <Row ss:Height="25">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="SecDark"><Data ss:Type="String">  ${escXml((table.title || "TABEL RINCIAN PROYEKSI").toUpperCase())}${table.badge ? "  (" + escXml(table.badge) + ")" : ""}</Data></Cell>
   </Row>`);

      // Header row
      const thCells = [];
      for (let c = 0; c < totalCols; c++) {
        const hText = table.headers[c] || "";
        const style = c === 0 ? "TblHeadLeft" : "TblHeadRight";
        thCells.push(`    <Cell ss:StyleID="${style}"><Data ss:Type="String">${escXml(hText)}</Data></Cell>`);
      }
      rowsXml.push(`   <Row ss:Height="25">\n${thCells.join("\n")}\n   </Row>`);

      // Data rows with alternating luxury zebra shading + Red/Green status highlight
      table.rows.forEach((r, rIdx) => {
        const isEven = rIdx % 2 === 1;
        const rowStatus = table.rowStatuses && table.rowStatuses[rIdx];
        const cells = [];
        for (let c = 0; c < totalCols; c++) {
          const val = r[c] != null ? r[c] : "";
          let style;
          if (rowStatus === "over") {
            style = c === 0 ? "TblOverLeft" : "TblOverNum";
          } else if (rowStatus === "safe") {
            style = c === 0 ? "TblSafeLeft" : "TblSafeNum";
          } else {
            style =
              c === 0
                ? isEven ? "TblLeftB" : "TblLeftA"
                : c === table.headers.length - 1
                ? isEven ? "TblAccentB" : "TblAccentA"
                : isEven ? "TblNumB" : "TblNumA";
          }
          cells.push(`    <Cell ss:StyleID="${style}"><Data ss:Type="String">${escXml(val)}</Data></Cell>`);
        }
        rowsXml.push(`   <Row ss:Height="24">\n${cells.join("\n")}\n   </Row>`);
      });
    }

    // 6. Footer Signature Strip
    addBlankRow(10);
    rowsXml.push(`   <Row ss:Height="22">
    <Cell ss:MergeAcross="${mergeAll}" ss:StyleID="FooterNote"><Data ss:Type="String">Dokumen ini disusun oleh Welly Leo — Senior Financial Consultant &amp; Ex-Branch Manager  •  WA Bisnis: 0816-602-318  •  Kerahasiaan Data Terjaga 100%</Data></Cell>
   </Row>`);

    return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Author>Welly Leo — Senior Financial Consultant</Author>
  <Created>${new Date().toISOString()}</Created>
 </DocumentProperties>
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Color="#1A2621"/>
  </Style>
  <Style ss:ID="BannerTitle">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D4AF6A"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#F0DAA2"/>
   <Interior ss:Color="#071510" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="BannerSub">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Font ss:FontName="Calibri" ss:Size="9.5" ss:Color="#CFE0D8"/>
   <Interior ss:Color="#10271E" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="SecEmerald">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#176947" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="SecDark">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#D4AF6A"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#F0DAA2"/>
   <Interior ss:Color="#0C2019" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="SecGold">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#08120E"/>
   <Interior ss:Color="#DFBE76" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="BioLabel">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#3C5449"/>
   <Interior ss:Color="#F3F7F5" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="BioVal">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#0A1914"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="HeroLabel">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1B8C5C"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#1B8C5C"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1B8C5C"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#0B3D27"/>
   <Interior ss:Color="#E6F6EE" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="HeroVal">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1B8C5C"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#1B8C5C"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1B8C5C"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="14" ss:Bold="1" ss:Color="#0A5434"/>
   <Interior ss:Color="#E6F6EE" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="HeroSub">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5E0DA"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="9.5" ss:Italic="1" ss:Color="#4B6359"/>
   <Interior ss:Color="#F7FBF9" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="KpiLblA">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#3B4F46"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="KpiValA">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#0D1F18"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="KpiLblB">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#3B4F46"/>
   <Interior ss:Color="#F6FAF8" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="KpiValB">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E0E8E4"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#0D1F18"/>
   <Interior ss:Color="#F6FAF8" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="AdviceBox">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:WrapText="1" ss:Indent="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#DFBE76"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#C9A156"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#DFBE76"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#DFBE76"/>
   </Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#2B2415"/>
   <Interior ss:Color="#FBF6E9" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblHeadLeft">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#D4AF6A"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#F0DAA2"/>
   <Interior ss:Color="#10271E" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblHeadRight">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#D4AF6A"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#F0DAA2"/>
   <Interior ss:Color="#10271E" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblLeftA">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#152920"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblLeftB">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#152920"/>
   <Interior ss:Color="#F3F8F5" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblNumA">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#1D2E27"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblNumB">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#1D2E27"/>
   <Interior ss:Color="#F3F8F5" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblAccentA">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0D5737"/>
   <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblAccentB">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2EAE6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0D5737"/>
   <Interior ss:Color="#F3F8F5" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblOverLeft">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:WrapText="1" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#F5C2C7"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#F5C2C7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#F5C2C7"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#B91C1C"/>
   <Interior ss:Color="#FDECEC" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblOverNum">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#F5C2C7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#F5C2C7"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#B91C1C"/>
   <Interior ss:Color="#FDECEC" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblSafeLeft">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:WrapText="1" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7E3C6"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7E3C6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7E3C6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F764A"/>
   <Interior ss:Color="#E6F7EF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TblSafeNum">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:Indent="1"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7E3C6"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7E3C6"/></Borders>
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F764A"/>
   <Interior ss:Color="#E6F7EF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="FooterNote">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="9" ss:Italic="1" ss:Color="#5A6E65"/>
   <Interior ss:Color="#F4F6F5" ss:Pattern="Solid"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="Laporan Finansial">
  <Table ss:ExpandedColumnCount="${totalCols}" ss:DefaultColumnWidth="120" ss:DefaultRowHeight="20">
${colDefs}
${rowsXml.join("\n")}
  </Table>
  <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
   <PageSetup>
    <Layout x:Orientation="Portrait"/>
    <PageMargins x:Bottom="0.4" x:Left="0.35" x:Right="0.35" x:Top="0.4"/>
   </PageSetup>
   <FitToPage/>
   <Print>
    <FitWidth>1</FitWidth>
    <FitHeight>1</FitHeight>
   </Print>
   <DoNotDisplayGridlines/>
  </WorksheetOptions>
 </Worksheet>
</Workbook>`;
  }

  // ==================== NATIVE .XLSX (OOXML ZIP) ENGINE — 0 WARNINGS IN EXCEL ====================
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function makeZipBlob(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const dataBytes = enc.encode(f.content);
      const crc = crc32(dataBytes);
      const len = dataBytes.length;

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, len, true);
      lv.setUint32(22, len, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, len, true);
      cv.setUint32(24, len, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      centralParts.push(ch);
      offset += lh.length + dataBytes.length;
    });

    const centralSize = centralParts.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  }

  function colLetter(idx) {
    let s = "";
    let n = idx + 1;
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildXlsxBlob(payload) {
    const { client, calcTitle, formulaNote, primaryLabel, primaryFormatted, primarySub, metrics, table, adviceHtml } = payload;
    const dateStr = getDateStamp();
    const adviceClean = cleanAdviceText(adviceHtml);

    const headers = (table && table.headers && table.headers.length) ? table.headers : ["Periode", "Keterangan", "Nilai", "Total"];
    const totalCols = Math.max(5, headers.length);
    const lastCol = totalCols - 1;

    // Auto-fit column widths (in Excel char units)
    const colWidths = [];
    for (let i = 0; i < totalCols; i++) {
      let maxLen = String(headers[i] || "").length;
      if (table && table.rows) {
        table.rows.forEach((r) => {
          const len = String(r[i] != null ? r[i] : "").length;
          if (len > maxLen) maxLen = len;
        });
      }
      const minW = i === 0 ? 28 : 19;
      colWidths.push(Math.max(minW, Math.min(44, maxLen + 5)));
    }

    // Style index map (matches xl/styles.xml cellXfs below)
    const ST = {
      DEFAULT: 0,
      BANNER_TITLE: 1,
      BANNER_SUB: 2,
      SEC_EMERALD: 3,
      SEC_DARK: 4,
      SEC_GOLD: 5,
      BIO_LABEL: 6,
      BIO_VAL: 7,
      HERO_LABEL: 8,
      HERO_VAL: 9,
      HERO_SUB: 10,
      KPI_LBL_A: 11,
      KPI_VAL_A: 12,
      KPI_LBL_B: 13,
      KPI_VAL_B: 14,
      ADVICE: 15,
      TH_LEFT: 16,
      TH_RIGHT: 17,
      TD_LEFT_A: 18,
      TD_LEFT_B: 19,
      TD_NUM_A: 20,
      TD_NUM_B: 21,
      TD_ACC_A: 22,
      TD_ACC_B: 23,
      TD_OVER_LEFT: 24,
      TD_OVER_NUM: 25,
      TD_SAFE_LEFT: 26,
      TD_SAFE_NUM: 27,
      FOOTER: 28,
    };

    const sheetRows = [];
    const merges = [];
    let rowNum = 0;

    function addRow(height, cellsSpec) {
      rowNum += 1;
      const cellXml = cellsSpec
        .map((c) => {
          const ref = `${colLetter(c.col)}${rowNum}`;
          if (c.mergeTo != null && c.mergeTo > c.col) {
            merges.push(`${ref}:${colLetter(c.mergeTo)}${rowNum}`);
          }
          const txt = escXml(c.val == null ? "" : c.val);
          return `<c r="${ref}" t="inlineStr" s="${c.s || 0}"><is><t xml:space="preserve">${txt}</t></is></c>`;
        })
        .join("");
      sheetRows.push(`<row r="${rowNum}" ht="${height}" customHeight="1">${cellXml}</row>`);
    }

    function addBlank(h = 10) {
      rowNum += 1;
      sheetRows.push(`<row r="${rowNum}" ht="${h}" customHeight="1"/>`);
    }

    // 1. Banner
    addRow(34, [{ col: 0, mergeTo: lastCol, s: ST.BANNER_TITLE, val: "WELLY LEO  |  EXECUTIVE FINANCIAL ADVISORY REPORT" }]);
    addRow(22, [{ col: 0, mergeTo: lastCol, s: ST.BANNER_SUB, val: `${calcTitle}  •  ${formulaNote || "Standar Perbankan"}  •  ${dateStr}  •  WA: 0816-602-318` }]);
    addBlank(10);

    // 2. Biodata Klien
    const leftValEnd = Math.max(1, Math.floor(totalCols / 2) - 1);
    const rightLblCol = leftValEnd + 1;
    const rightValCol = rightLblCol + 1;

    addRow(24, [{ col: 0, mergeTo: lastCol, s: ST.SEC_EMERALD, val: "  BIODATA & PROFIL KLIEN" }]);
    addRow(24, [
      { col: 0, s: ST.BIO_LABEL, val: "Nama Nasabah" },
      { col: 1, mergeTo: leftValEnd, s: ST.BIO_VAL, val: client.name || "-" },
      { col: rightLblCol, s: ST.BIO_LABEL, val: "Usia" },
      { col: rightValCol, mergeTo: lastCol, s: ST.BIO_VAL, val: client.age ? `${client.age} Tahun` : "-" },
    ]);
    addRow(24, [
      { col: 0, s: ST.BIO_LABEL, val: "Bidang Usaha" },
      { col: 1, mergeTo: leftValEnd, s: ST.BIO_VAL, val: client.business || "-" },
      { col: rightLblCol, s: ST.BIO_LABEL, val: "Topik Konsultasi" },
      { col: rightValCol, mergeTo: lastCol, s: ST.BIO_VAL, val: client.topic || "-" },
    ]);
    if (payload.pengajuanPlafon) {
      addRow(24, [
        { col: 0, s: ST.BIO_LABEL, val: "Pengajuan Plafond" },
        { col: 1, mergeTo: lastCol, s: ST.BIO_VAL, val: payload.pengajuanPlafon },
      ]);
    }
    addBlank(10);

    // 3. Ringkasan Hasil Simulasi
    addRow(24, [{ col: 0, mergeTo: lastCol, s: ST.SEC_DARK, val: "  RINGKASAN HASIL SIMULASI" }]);
    addRow(30, [
      { col: 0, mergeTo: 1, s: ST.HERO_LABEL, val: primaryLabel },
      { col: 2, mergeTo: lastCol, s: ST.HERO_VAL, val: primaryFormatted },
    ]);
    if (primarySub) {
      addRow(22, [{ col: 0, mergeTo: lastCol, s: ST.HERO_SUB, val: primarySub }]);
    }
    (metrics || []).forEach((m, i) => {
      addRow(23, [
        { col: 0, mergeTo: 1, s: i % 2 === 0 ? ST.KPI_LBL_A : ST.KPI_LBL_B, val: m.label },
        { col: 2, mergeTo: lastCol, s: i % 2 === 0 ? ST.KPI_VAL_A : ST.KPI_VAL_B, val: m.value },
      ]);
    });
    addBlank(10);

    // 4. Catatan & Rekomendasi
    const estLines = Math.max(3, Math.ceil(adviceClean.length / 82) + (adviceClean.match(/\n/g) || []).length + 1);
    const advH = Math.max(64, estLines * 19 + 20);
    addRow(23, [{ col: 0, mergeTo: lastCol, s: ST.SEC_GOLD, val: "  CATATAN & REKOMENDASI PROFESIONAL WELLY LEO" }]);
    addRow(advH, [{ col: 0, mergeTo: lastCol, s: ST.ADVICE, val: adviceClean }]);

    // 5. Full Schedule Table
    if (table && table.headers && table.rows && table.rows.length > 0) {
      addBlank(12);
      addRow(25, [{ col: 0, mergeTo: lastCol, s: ST.SEC_DARK, val: `  ${(table.title || "TABEL RINCIAN PROYEKSI").toUpperCase()}${table.badge ? "  (" + table.badge + ")" : ""}` }]);

      const thSpec = [];
      for (let c = 0; c < totalCols; c++) {
        thSpec.push({ col: c, s: c === 0 ? ST.TH_LEFT : ST.TH_RIGHT, val: table.headers[c] || "" });
      }
      addRow(26, thSpec);

      table.rows.forEach((r, rIdx) => {
        const isEven = rIdx % 2 === 1;
        const st = table.rowStatuses && table.rowStatuses[rIdx];
        const rowSpec = [];
        for (let c = 0; c < totalCols; c++) {
          let s;
          if (st === "over") s = c === 0 ? ST.TD_OVER_LEFT : ST.TD_OVER_NUM;
          else if (st === "safe") s = c === 0 ? ST.TD_SAFE_LEFT : ST.TD_SAFE_NUM;
          else if (c === 0) s = isEven ? ST.TD_LEFT_B : ST.TD_LEFT_A;
          else if (c === table.headers.length - 1) s = isEven ? ST.TD_ACC_B : ST.TD_ACC_A;
          else s = isEven ? ST.TD_NUM_B : ST.TD_NUM_A;
          rowSpec.push({ col: c, s, val: r[c] != null ? r[c] : "" });
        }
        addRow(24, rowSpec);
      });
    }

    // 6. Footer
    addBlank(10);
    addRow(22, [{ col: 0, mergeTo: lastCol, s: ST.FOOTER, val: "Dokumen ini disusun oleh Welly Leo — Senior Financial Consultant & Ex-Branch Manager  •  WA Bisnis: 0816-602-318  •  Kerahasiaan Data Terjaga 100%" }]);

    const colsXml = colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    const mergesXml = merges.length ? `<mergeCells count="${merges.length}">${merges.map((m) => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>` : "";

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colsXml}</cols>
  <sheetData>${sheetRows.join("")}</sheetData>
  ${mergesXml}
  <pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.2" footer="0.2"/>
  <pageSetup orientation="portrait" fitToWidth="1" fitToHeight="1"/>
</worksheet>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="14">
    <font><sz val="10.5"/><color rgb="FF1A2621"/><name val="Calibri"/></font>
    <font><b/><sz val="15"/><color rgb="FFF0DAA2"/><name val="Calibri"/></font>
    <font><sz val="9.5"/><color rgb="FFCFE0D8"/><name val="Calibri"/></font>
    <font><b/><sz val="10.5"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10.5"/><color rgb="FFF0DAA2"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF08120E"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF3C5449"/><name val="Calibri"/></font>
    <font><b/><sz val="10.5"/><color rgb="FF0A1914"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF0B3D27"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF0A5434"/><name val="Calibri"/></font>
    <font><i/><sz val="9.5"/><color rgb="FF4B6359"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFB91C1C"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F764A"/><name val="Calibri"/></font>
    <font><i/><sz val="9"/><color rgb="FF5A6E65"/><name val="Calibri"/></font>
  </fonts>
  <fills count="13">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF071510"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF10271E"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF176947"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0C2019"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDFBE76"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF3F7F5"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE6F6EE"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFBF6E9"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFDECEC"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF4F6F5"/></patternFill></fill>
  </fills>
  <borders count="5">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border><left style="thin"><color rgb="FFD5E0DA"/></left><right style="thin"><color rgb="FFD5E0DA"/></right><top style="thin"><color rgb="FFD5E0DA"/></top><bottom style="thin"><color rgb="FFD5E0DA"/></bottom><diagonal/></border>
    <border><left style="medium"><color rgb="FFC9A156"/></left><right style="thin"><color rgb="FFDFBE76"/></right><top style="thin"><color rgb="FFDFBE76"/></top><bottom style="thin"><color rgb="FFDFBE76"/></bottom><diagonal/></border>
    <border><left style="thin"><color rgb="FFF5C2C7"/></left><right style="thin"><color rgb="FFF5C2C7"/></right><top style="thin"><color rgb="FFF5C2C7"/></top><bottom style="thin"><color rgb="FFF5C2C7"/></bottom><diagonal/></border>
    <border><left style="thin"><color rgb="FFA7E3C6"/></left><right style="thin"><color rgb="FFA7E3C6"/></right><top style="thin"><color rgb="FFA7E3C6"/></top><bottom style="thin"><color rgb="FFA7E3C6"/></bottom><diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="29">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"><alignment vertical="center"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="6" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="6" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="9" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="9" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="10" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="12" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="12" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="11" fillId="11" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="11" fillId="11" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="12" fillId="9" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1" indent="1"/></xf>
    <xf numFmtId="0" fontId="12" fillId="9" borderId="4" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="13" fillId="12" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="Laporan Finansial" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;

    const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    return makeZipBlob([
      { name: "[Content_Types].xml", content: contentTypesXml },
      { name: "_rels/.rels", content: rootRelsXml },
      { name: "xl/workbook.xml", content: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", content: wbRelsXml },
      { name: "xl/styles.xml", content: stylesXml },
      { name: "xl/worksheets/sheet1.xml", content: sheetXml },
    ]);
  }

  function exportExcelReport(payload) {
    const blob = buildXlsxBlob(payload);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeFilename(payload.calcTitle) + ".xlsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  window.WellyExporter = {
    exportPdf: exportPdfReport,
    exportExcel: exportExcelReport,
    _buildSpreadsheetXml: buildSpreadsheetXml,
  };
})();

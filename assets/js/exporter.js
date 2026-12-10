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
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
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
        .map(
          (row) =>
            `<tr>${row.map((cell, ci) => `<td class="${ci === 0 ? "c-left c-bold" : "c-right c-num"}">${escHtml(cell)}</td>`).join("")}</tr>`
        )
        .join("");
      tableHtml = `
        <div class="section-title">${escHtml(table.title || "Rincian Tabel Proyeksi")}</div>
        <table>
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>`;
    }

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Laporan ${escHtml(calcTitle)} — Welly Leo</title>
  <style>
    @page { size: A4; margin: 14mm; }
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

    // Compact, balanced column widths (in points) so Excel looks crisp on 1 page without stretched strips!
    const colWidths = [];
    for (let i = 0; i < totalCols; i++) {
      if (i === 0) colWidths.push(totalCols >= 6 ? 78 : 112);
      else if (i === 1 && totalCols >= 6) colWidths.push(74);
      else colWidths.push(totalCols >= 7 ? 112 : totalCols === 6 ? 124 : 138);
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

    rowsXml.push(`   <Row ss:Height="23">
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Bidang Usaha</Data></Cell>
    <Cell ${leftValSpan > 1 ? `ss:MergeAcross="${leftValSpan - 1}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.business || "-")}</Data></Cell>
    <Cell ss:StyleID="BioLabel"><Data ss:Type="String">Topik Konsultasi</Data></Cell>
    <Cell ${rightValSpan > 0 ? `ss:MergeAcross="${rightValSpan}" ` : ""}ss:StyleID="BioVal"><Data ss:Type="String">${escXml(client.topic || "-")}</Data></Cell>
   </Row>`);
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
    const estimatedLines = Math.max(3, Math.ceil(adviceClean.length / 95) + (adviceClean.match(/\n/g) || []).length);
    const adviceHeight = Math.min(160, Math.max(54, estimatedLines * 17 + 16));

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

      // Data rows with alternating luxury zebra shading
      table.rows.forEach((r, rIdx) => {
        const isEven = rIdx % 2 === 1;
        const cells = [];
        for (let c = 0; c < totalCols; c++) {
          const val = r[c] != null ? r[c] : "";
          const style =
            c === 0
              ? isEven ? "TblLeftB" : "TblLeftA"
              : c === table.headers.length - 1
              ? isEven ? "TblAccentB" : "TblAccentA"
              : isEven ? "TblNumB" : "TblNumA";
          cells.push(`    <Cell ss:StyleID="${style}"><Data ss:Type="String">${escXml(val)}</Data></Cell>`);
        }
        rowsXml.push(`   <Row ss:Height="21">\n${cells.join("\n")}\n   </Row>`);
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
    <Layout x:Orientation="Landscape"/>
    <PageMargins x:Bottom="0.5" x:Left="0.4" x:Right="0.4" x:Top="0.5"/>
   </PageSetup>
   <FitToPage/>
   <Print>
    <FitWidth>1</FitWidth>
    <FitHeight>0</FitHeight>
   </Print>
   <DoNotDisplayGridlines/>
  </WorksheetOptions>
 </Worksheet>
</Workbook>`;
  }

  function exportExcelReport(payload) {
    const xml = buildSpreadsheetXml(payload);
    const blob = new Blob(["\ufeff" + xml], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeFilename(payload.calcTitle) + ".xls";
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

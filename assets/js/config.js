/**
 * Konfigurasi Utama Landing Page Welly Leo
 * Ubah nomor WhatsApp atau URL video eksternal di sini bila diperlukan.
 */
window.WELLY_CONFIG = {
  brandName: "Welly Leo",
  role: "Senior Financial Consultant & Risk Specialist",
  whatsappNumber: "62816602318", // Format internasional tanpa + atau 0 di depan
  whatsappDisplay: "0816-602-318",
  messages: {
    clientConsultation:
      "Halo Pak Welly, saya pemilik bisnis dan ingin berkonsultasi mengenai proteksi kredit (KRK), tax planning, serta pembentukan Paper Asset.",
    partnerRecruitment:
      "Halo Pak Welly, saya seorang profesional (Banker/Sales) yang tertarik berdiskusi mengenai peluang membangun bisnis keuangan bersama tim Anda.",
    generalInquiry:
      "Halo Pak Welly, saya mengunjungi website Anda dan ingin menjadwalkan sesi diskusi singkat.",
  },
  // Opsional: Jika nanti Anda sudah memiliki link YouTube Embed atau file MP4,
  // cukup isi URL-nya di bawah ini untuk menggantikan motion explainer bawaan.
  customVideoUrls: {
    krk: "",
    paperAsset: "",
    businessCareer: "",
  },
};

window.buildWaUrl = function (message) {
  const num = window.WELLY_CONFIG.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
};

import { restorationMeta } from "./restoration";
import { services } from "./services";
import { implantMethods } from "./technology";

export const defaultBookingService = "Konsultasi Umum";

export const bookingServices: readonly string[] = [
  defaultBookingService,
  ...services.map((service) => service.title),
  restorationMeta.bookingService,
  ...implantMethods.map((method) => method.title),
];

export const contactTimeValues = ["Pagi", "Siang", "Sore"] as const;
export type ContactTimeValue = (typeof contactTimeValues)[number];

export const contactTimes: ReadonlyArray<{
  value: ContactTimeValue;
  label: string;
  hours: string;
}> = [
  { value: "Pagi", label: "Pagi", hours: "08.00–11.00" },
  { value: "Siang", label: "Siang", hours: "11.00–15.00" },
  { value: "Sore", label: "Sore", hours: "15.00–18.00" },
];

export const bookingCopy = {
  eyebrow: "Konsultasi Awal",
  title: "Rencanakan kunjungan Anda",
  intro:
    "Isi data singkat berikut. Tim Nuva Dental akan menghubungi Anda pada waktu yang dipilih untuk mencocokkan jadwal dan kebutuhan perawatan.",
  sidebar: {
    title: "Konsultasi yang tenang, dimulai dari percakapan.",
    text: "Kami akan mendengar keluhan Anda, menjelaskan opsi yang tersedia, dan membantu merencanakan langkah berikutnya.",
    benefits: [
      "Diskusi awal tanpa tekanan",
      "Dipandu langsung oleh tim klinik",
      "Ringkasan otomatis via WhatsApp",
    ],
  },
  fields: {
    fullName: {
      label: "Nama Lengkap",
      placeholder: "Contoh: Rina Wijaya",
      autoComplete: "name",
    },
    whatsapp: {
      label: "Nomor WhatsApp",
      placeholder: "0812 3456 7890",
      hint: "Gunakan nomor aktif yang terdaftar di WhatsApp.",
      autoComplete: "tel",
    },
    service: {
      label: "Pilihan Layanan",
      placeholder: "Pilih layanan",
    },
    contactTime: {
      label: "Waktu Nyaman Dihubungi",
    },
    notes: {
      label: "Catatan",
      optional: "opsional",
      placeholder: "Ceritakan singkat keluhan atau pertanyaan Anda...",
      hint: "Maksimal 500 karakter.",
    },
  },
  consentPrefix: "Data Anda hanya digunakan untuk menindaklanjuti permintaan konsultasi ini.",
  consentLink: "Kebijakan Privasi",
  submitLabel: "Kirim Permintaan Konsultasi",
  submittingLabel: "Mengirim permintaan...",
  requiredNote: "Kolom bertanda * wajib diisi.",
  fallback: {
    text: "Koneksi ke server sedang terganggu. Anda tetap dapat melanjutkan lewat WhatsApp dengan data yang sudah diisi.",
    buttonLabel: "Lanjut via WhatsApp",
  },
  success: {
    eyebrow: "Permintaan diterima",
    titleTemplate: "Terima kasih, {name}!",
    body: "Permintaan konsultasi Anda sudah kami terima. Tim Nuva Dental akan menghubungi Anda melalui WhatsApp pada waktu yang dipilih.",
    summary: {
      name: "Nama",
      service: "Layanan",
      phone: "WhatsApp",
      time: "Waktu dihubungi",
      notes: "Catatan",
    },
    emptyNotes: "Tidak ada catatan tambahan",
    primaryCta: "Lanjut ke WhatsApp Klinik",
    secondaryCta: "Selesai",
    note: "Tombol WhatsApp membuka percakapan berisi ringkasan data Anda agar tim kami dapat merespons lebih cepat.",
  },
  validation: {
    fullNameMin: "Nama lengkap minimal 2 karakter.",
    fullNameMax: "Nama lengkap maksimal 80 karakter.",
    fullNameChars: "Nama hanya boleh berisi huruf, spasi, titik, koma, atau tanda hubung.",
    whatsappRequired: "Nomor WhatsApp wajib diisi.",
    whatsappFormat: "Gunakan format nomor Indonesia, misalnya 0812 3456 7890 atau +62812 3456 7890.",
    serviceInvalid: "Pilih layanan yang ingin dikonsultasikan.",
    contactTimeInvalid: "Pilih waktu yang nyaman untuk dihubungi.",
    notesMax: "Catatan maksimal 500 karakter.",
    generic: "Periksa kembali data yang Anda isi.",
    network: "Permintaan belum terkirim. Periksa koneksi Anda lalu coba lagi.",
    rateLimited: "Terlalu banyak permintaan dalam waktu singkat. Silakan coba lagi beberapa menit lagi atau hubungi kami via WhatsApp.",
  },
  serviceOtherPrompt: "Layanan lainnya",
} as const;

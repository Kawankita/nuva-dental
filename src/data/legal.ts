export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export const privacyMeta = {
  title: "Kebijakan Privasi",
  description:
    "Penjelasan singkat tentang data yang Anda kirim melalui formulir konsultasi Nuva Dental dan bagaimana data tersebut digunakan.",
  eyebrow: "Informasi Pasien",
  updatedLabel: "Terakhir diperbarui",
  updatedAt: "26 Desember 2026",
  intro:
    "Kebijakan ini berlaku untuk formulir permintaan konsultasi dan tombol WhatsApp di situs Nuva Dental. Kami berupaya menjaga data Anda tetap terbatas pada kebutuhan menindaklanjuti permintaan konsultasi.",
  backLabel: "Kembali ke beranda",
  contactTitle: "Pertanyaan tentang data Anda?",
  contactBody:
    "Sampaikan pertanyaan atau permintaan terkait data konsultasi Anda melalui telepon atau WhatsApp klinik.",
  phoneLabel: "Telepon",
  whatsappLabel: "WhatsApp",
  footerNote:
    "Halaman ini merupakan ringkasan informasi, bukan dokumen hukum final. Konten dapat diperbarui mengikuti operasional klinik.",
} as const;

export const privacySections: LegalSection[] = [
  {
    id: "data-yang-dikumpulkan",
    title: "1. Data yang Anda berikan",
    paragraphs: [
      "Saat mengisi formulir konsultasi, Anda memberikan data berikut secara sukarela:",
    ],
    bullets: [
      "Nama lengkap",
      "Nomor WhatsApp aktif",
      "Pilihan layanan atau metode perawatan",
      "Preferensi waktu untuk dihubungi (pagi, siang, atau sore)",
      "Catatan tambahan yang Anda tulis sendiri, misalnya keluhan singkat atau pertanyaan",
    ],
  },
  {
    id: "tujuan-penggunaan",
    title: "2. Tujuan penggunaan data",
    paragraphs: [
      "Data tersebut hanya digunakan untuk menghubungi Anda kembali, memahami kebutuhan awal Anda, serta mencocokkan jadwal konsultasi dengan tim klinik.",
      "Kami tidak menggunakan data formulir untuk mengirim promosi yang tidak Anda minta.",
    ],
  },
  {
    id: "pemrosesan-dan-pihak-ketiga",
    title: "3. Pemrosesan dan berbagi data",
    paragraphs: [
      "Permintaan konsultasi diproses oleh server situs ini dan dapat diteruskan ke kanal notifikasi internal klinik agar tim dapat menindaklanjuti lebih cepat. Setelah formulir terkirim, Anda juga dapat melanjutkan percakapan melalui WhatsApp dengan ringkasan data yang Anda isi.",
      "Kami tidak menjual data pribadi Anda. Data hanya dapat diakses oleh pihak yang membantu operasional layanan, seperti penyedia layanan hosting atau WhatsApp, sesuai kebutuhan teknis tersebut.",
    ],
  },
  {
    id: "penyimpanan",
    title: "4. Penyimpanan dan keamanan",
    paragraphs: [
      "Kami membatasi jumlah permintaan yang dikirim dalam kurun waktu tertentu untuk mencegah penyalahgunaan formulir. Data yang diterima disimpan dan digunakan seperlunya untuk menindaklanjuti konsultasi Anda.",
      "Meskipun kami menggunakan langkah teknis yang wajar, tidak ada transmisi melalui internet yang sepenuhnya bebas risiko. Mohon tidak mengirim data medis sensitif atau dokumen pencitraan melalui formulir ini; sampaikan hal tersebut saat konsultasi langsung.",
    ],
  },
  {
    id: "hak-anda",
    title: "5. Permintaan akses atau koreksi",
    paragraphs: [
      "Anda dapat meminta salinan, koreksi, atau penghapusan data konsultasi yang Anda kirimkan. Sampaikan permintaan tersebut melalui kontak klinik di bawah ini agar dapat kami bantu tindak lanjuti.",
    ],
  },
  {
    id: "perubahan",
    title: "6. Perubahan kebijakan",
    paragraphs: [
      "Ringkasan ini dapat diperbarui bila alur konsultasi atau layanan teknis berubah. Perubahan akan ditampilkan pada halaman ini beserta tanggal pembaruannya.",
    ],
  },
];

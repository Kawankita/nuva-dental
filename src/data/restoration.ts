export type RestorationCard = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const restorationMeta = {
  eyebrow: "Restorasi Total",
  titlePrimary: "Kapan restorasi total menjadi",
  titleAccent: "solusi paling tepat?",
  description:
    "Solusi bagi pasien yang ingin beralih dari gigi tiruan lepasan dan mengembalikan fungsi kunyah secara menyeluruh.",
  cardsAriaLabel: "Kondisi pasien yang dapat dipertimbangkan untuk restorasi total",
  cardActionHint: "Konsultasikan kondisi ini",
  scrollHint: "Geser untuk melihat kondisi lainnya",
  scrollPrevLabel: "Geser kartu restorasi ke kiri",
  scrollNextLabel: "Geser kartu restorasi ke kanan",
  ctaLineOne: "Cari tahu apakah restorasi total",
  ctaLineTwo: "cocok untuk kondisi Anda",
  ctaLabel: "Dapatkan Konsultasi",
  watermark: "NUVA DENTAL",
  bookingService: "Restorasi Total",
  cardNoteTemplate: "Saya ingin berkonsultasi mengenai kondisi: {title}.",
} as const;

export const restorationCards: RestorationCard[] = [
  {
    id: "kehilangan-seluruh-gigi",
    number: "01",
    title: "Kehilangan Seluruh Gigi",
    description:
      "Gigi tiruan lepasan terasa tidak nyaman? Implan penuh membantu memulihkan fungsi kunyah dan senyum yang lebih stabil.",
  },
  {
    id: "sebagian-besar-gigi-rusak",
    number: "02",
    title: "Sebagian Besar Gigi Rusak",
    description:
      "Kerusakan luas pada banyak gigi membuat perbaikan satu per satu kurang efisien dibandingkan restorasi menyeluruh.",
  },
  {
    id: "gigi-tersisa-tidak-dapat-dipertahankan",
    number: "03",
    title: "Gigi Tersisa Tidak Dapat Dipertahankan",
    description:
      "Bila sisa gigi sudah rapuh atau terinfeksi, pemulihan total dengan fondasi implan menjadi pilihan yang lebih terukur.",
  },
  {
    id: "waktu-perawatan-lebih-singkat",
    number: "04",
    title: "Ingin Waktu Perawatan Lebih Ringkas",
    description:
      "Protokol restorasi total dapat memangkas jumlah kunjungan dan membantu Anda kembali beraktivitas lebih cepat.",
  },
  {
    id: "tulang-rahang-menyusut",
    number: "05",
    title: "Tulang Rahang Mulai Menyusut",
    description:
      "Kehilangan gigi memicu penyusutan tulang. Perencanaan implan membantu menjaga struktur rahang tetap kuat dan seimbang.",
  },
];

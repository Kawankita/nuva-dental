export type Service = {
  id: string;
  title: string;
  cardTitle: string;
  cardSubtitle: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  indications: string[];
  duration: string;
  durationNote: string;
};

export const servicesMeta = {
  eyebrow: "Layanan",
  title: "Masalah gigi apa saja yang dapat kami tangani?",
  prevLabel: "Layanan sebelumnya",
  nextLabel: "Layanan berikutnya",
  carouselLabel: "Carousel layanan Nuva Dental",
  instructions: "Gunakan tombol panah atau geser kartu untuk melihat layanan lain.",
  detailEyebrow: "Detail layanan",
  indicationsTitle: "Umumnya ditangani untuk",
  durationLabel: "Estimasi durasi",
  durationNote: "Estimasi dapat berbeda setelah pemeriksaan langsung dan pembacaan pencitraan.",
  ctaLabel: "Konsultasikan Layanan Ini",
  bookingNoteTemplate: "Saya ingin berkonsultasi mengenai layanan: {title}.",
  closeLabel: "Tutup detail layanan",
  slideTemplate: "Layanan {index} dari {total}: {title}",
  dotLabelTemplate: "Tampilkan layanan {index}: {title}",
  dotLabelCurrentSuffix: ", layanan aktif",
} as const;

export const services: Service[] = [
  {
    id: "resesi-gusi",
    title: "Perawatan Resesi Gusi",
    cardTitle: "Perawatan Resesi Gusi",
    cardSubtitle: "Penutupan akar & jaringan gusi",
    category: "Periodonsia",
    description:
      "Gusi yang menurun membuka akar gigi sehingga mudah ngilu dan rawan infeksi. Kami menutup area resesi dengan teknik minim invasif untuk melindungi akar, mengurangi sensitivitas, dan merapikan garis senyum Anda.",
    image: "/images/services/gum-recession.webp",
    imageAlt: "Senyum sehat dengan gusi pink dan gigi putih yang rapi",
    indications: [
      "Gigi terasa ngilu saat minum atau makan dingin",
      "Garis gusi turun dan akar gigi mulai terlihat",
      "Gusi mudah berdarah atau tampak meradang",
    ],
    duration: "45–90 menit",
    durationNote: "Menyesuaikan jumlah area dan teknik cangkok jaringan yang dipilih.",
  },
  {
    id: "pencabutan-presisi",
    title: "Pencabutan Gigi Presisi",
    cardTitle: "Pencabutan Gigi Presisi",
    cardSubtitle: "Bedah minor terencana, minim trauma",
    category: "Bedah Mulut",
    description:
      "Tidak semua pencabutan harus terasa menakutkan. Dengan pencitraan awal dan anestesi lokal yang tepat, tindakan dilakukan sepresisi mungkin untuk menjaga jaringan sekitar tetap utuh dan mempercepat pemulihan.",
    image: "/images/services/extraction.webp",
    imageAlt: "Tim bedah mulut dengan pakaian steril melakukan tindakan di ruang operasi",
    indications: [
      "Gigi bungsu yang menekan atau merusak gigi sebelah",
      "Gigi retak atau rusak berat yang tidak dapat direstorasi",
      "Gigi goyang akibat infeksi atau penyakit gusi lanjut",
    ],
    duration: "30–60 menit",
    durationNote: "Pencabutan gigi bungsu terpendam dapat memerlukan waktu lebih panjang.",
  },
  {
    id: "implan-gigi",
    title: "Pemasangan Implan Gigi",
    cardTitle: "Pemasangan Implan Gigi",
    cardSubtitle: "Pengganti akar gigi yang permanen",
    category: "Implantologi",
    description:
      "Implan menggantikan akar gigi dengan sekrup titanium yang menyatu dengan tulang rahang. Hasilnya, gigi pengganti terasa lebih stabil, nyaman dipakai mengunyah, dan tidak perlu merusak gigi sehat di sebelahnya.",
    image: "/images/services/implant.webp",
    imageAlt: "Model rahang dengan implan titanium dan mahkota gigi berwarna putih",
    indications: [
      "Kehilangan satu atau beberapa gigi dan ingin pengganti permanen",
      "Gigi tiruan lepasan terasa mengganggu kenyamanan",
      "Kondisi tulang rahang memadai untuk penanaman implan",
    ],
    duration: "60–120 menit",
    durationNote: "Waktu pemulihan dan penyatuan implan bervariasi untuk setiap pasien.",
  },
  {
    id: "regenerasi-tulang",
    title: "Regenerasi Tulang Rahang",
    cardTitle: "Regenerasi Tulang Rahang",
    cardSubtitle: "Menyiapkan fondasi tulang untuk implan",
    category: "Bedah Mulut",
    description:
      "Tulang rahang yang menyusut setelah kehilangan gigi dapat membuat implan kurang stabil. Melalui pencitraan digital dan prosedur regenerasi, kami membangun kembali volume tulang sebagai fondasi yang kuat sebelum pemasangan implan.",
    image: "/images/services/bone-regeneration.webp",
    imageAlt: "Dokter menganalisis pencitraan panoramik rahang pada monitor klinik",
    indications: [
      "Volume tulang rahang menyusut setelah gigi hilang",
      "Terdapat infeksi atau kista yang merusak struktur tulang",
      "Persiapan penambahan tulang sebelum pemasangan implan",
    ],
    duration: "45–90 menit",
    durationNote: "Waktu penyembuhan jaringan tulang umumnya beberapa bulan sebelum implan dipasang.",
  },
  {
    id: "estetika-restorasi",
    title: "Estetika & Restorasi Klinis",
    cardTitle: "Estetika & Restorasi Klinis",
    cardSubtitle: "Veneer, mahkota & perbaikan senyum",
    category: "Estetika Klinis",
    description:
      "Dari perubahan warna hingga bentuk gigi yang kurang simetris, restorasi estetika membantu mengembalikan senyum yang proporsional tanpa mengorbankan fungsi gigi. Rencana perawatan disusun setelah diskusi terbuka tentang hasil yang Anda inginkan.",
    image: "/images/services/aesthetic.webp",
    imageAlt: "Dokter gigi melakukan perawatan restorasi estetika pada senyum pasien",
    indications: [
      "Gigi berubah warna atau bentuknya kurang simetris",
      "Celah kecil di antara gigi depan mengganggu penampilan",
      "Mahkota atau tambalan lama perlu diganti agar lebih natural",
    ],
    duration: "60–150 menit",
    durationNote: "Jumlah kunjungan menyesuaikan jenis restorasi dan kondisi gigi awal.",
  },
];

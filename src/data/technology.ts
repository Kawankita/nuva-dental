export type ImplantMethod = {
  id: string;
  title: string;
  shortDescription: string;
  detail: string[];
  indications: string[];
  duration: string;
  durationNote: string;
};

export const technologyMeta = {
  eyebrow: "Teknologi",
  titlePrimary: "Implantasi untuk",
  titleAccent: "setiap kondisi klinis",
  moreLabel: "Selengkapnya",
  calloutOpenTemplate: "Buka penjelasan metode {title}",
  centerImage: {
    src: "/images/implant-3d.webp",
    width: 771,
    height: 1070,
    alt: "Model rahang berlapis lilin dengan implan titanium dan mahkota gigi di tengahnya",
  },
  detailEyebrow: "Metode implantasi",
  detailIndicationsTitle: "Umumnya dipertimbangkan untuk",
  durationLabel: "Estimasi durasi",
  processLabel: "Perencanaan & tindakan",
  durationNote: "Estimasi dapat berbeda setelah pemeriksaan langsung dan pembacaan pencitraan.",
  ctaLabel: "Konsultasikan Metode Ini",
  bookingNoteTemplate: "Saya ingin berkonsultasi mengenai metode: {title}.",
  closeLabel: "Tutup detail metode",
} as const;

export const implantMethods: ImplantMethod[] = [
  {
    id: "implan-rahang-penuh",
    title: "Implan Rahang Penuh",
    shortDescription:
      "Restorasi seluruh lengkung gigi dengan jumlah implan yang direncanakan optimal, menggantikan gigi tiruan lepasan agar lebih stabil dan nyaman.",
    detail: [
      "Implan rahang penuh ditujukan untuk pasien yang kehilangan seluruh atau hampir seluruh gigi pada satu lengkung rahang. Beberapa implan ditanam pada titik strategis, lalu dihubungkan dengan rangkaian gigi tetap sehingga beban kunyah terdistribusi lebih merata.",
      "Sebelum tindakan, ketebalan dan kepadatan tulang dinilai melalui pencitraan 3D. Rencana penempatan disusun agar jumlah implan cukup untuk kenyamanan jangka panjang, tanpa tindakan yang berlebihan.",
    ],
    indications: [
      "Seluruh atau hampir seluruh gigi pada satu rahang hilang",
      "Gigi tiruan lepasan sering bergeser atau tidak nyaman",
      "Ingin solusi gigi tetap yang tidak perlu dilepas-pasang",
    ],
    duration: "2–4 jam per rahang",
    durationNote: "Meliputi pemasangan implan; pemasangan gigi sementara dan permanen dilakukan bertahap.",
  },
  {
    id: "implantasi-seketika",
    title: "Implantasi Seketika",
    shortDescription:
      "Pemasangan implan segera setelah pencabutan gigi untuk mempersingkat rangkaian tindakan dan menjaga bentuk jaringan gusi.",
    detail: [
      "Pada kondisi yang tepat, implan dapat ditempatkan pada hari yang sama dengan pencabutan gigi. Pendekatan ini mengurangi satu tahap operasi serta membantu mempertahankan kontur tulang dan gusi di sekitar bekas gigi.",
      "Keberhasilan implantasi seketika sangat bergantung pada kondisi jaringan lunak, kualitas tulang, dan kestabilan awal implan. Karena itu, keputusan diambil setelah evaluasi klinis dan pencitraan yang cermat.",
    ],
    indications: [
      "Gigi yang harus dicabut masih dikelilingi jaringan gusi yang sehat",
      "Ingin mengurangi jumlah kunjungan dan masa tunggu",
      "Volume serta kepadatan tulang di sekitar gigi dinilai memadai",
    ],
    duration: "45–90 menit",
    durationNote: "Tindakan tambahan seperti regenerasi tulang dapat memengaruhi durasi.",
  },
  {
    id: "implantasi-navigasi-3d",
    title: "Implantasi Navigasi 3D",
    shortDescription:
      "Perencanaan posisi implan secara digital sebelum tindakan, membantu penempatan lebih presisi dan terukur.",
    detail: [
      "Pemindaian 3D digunakan untuk memetakan tulang rahang, posisi akar gigi tetangga, dan jalur saraf. Dokter kemudian menentukan posisi, sudut, serta kedalaman implan secara virtual sebelum tindakan dimulai.",
      "Rencana tersebut diterjemahkan menjadi panduan cetak atau navigasi real-time saat operasi. Pendekatan ini membantu menjaga presisi penempatan, terutama pada area dengan ruang tulang yang terbatas.",
    ],
    indications: [
      "Kondisi tulang atau jalur saraf perlu dipetakan dengan teliti",
      "Membutuhkan penempatan implan yang sangat presisi",
      "Ingin memahami rencana tindakan sebelum prosedur dimulai",
    ],
    duration: "60–120 menit",
    durationNote: "Pemindaian dan penyusunan rencana digital dilakukan sebelum hari tindakan.",
  },
  {
    id: "implantasi-bertahap-klasik",
    title: "Implantasi Bertahap Klasik",
    shortDescription:
      "Prosedur dua tahap standar dengan fase penyatuan tulang sebelum mahkota permanen dipasang.",
    detail: [
      "Implantasi bertahap memisahkan proses penanaman implan dan pemasangan mahkota dalam dua fase. Setelah implan ditanam, jaringan dibiarkan menyembuh dan tulang rahang diberi waktu menyatu dengan permukaan implan.",
      "Pendekatan klasik ini memberikan kontrol bertahap pada setiap fase penyembuhan. Dokter dapat memastikan fondasi implan benar-benar stabil sebelum gigi permanen dibuat dan dipasang.",
    ],
    indications: [
      "Tulang rahang memerlukan waktu untuk menyatu dengan implan",
      "Kondisi jaringan sekitar memerlukan penyembuhan bertahap",
      "Menginginkan pendekatan yang terukur dan terdokumentasi",
    ],
    duration: "60–90 menit per tahap",
    durationNote: "Jeda antartahap umumnya beberapa bulan dan dipantau melalui kontrol berkala.",
  },
];

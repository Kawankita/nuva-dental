export type NavLink = {
  label: string;
  href: string;
};

export type HeroStat = {
  value: string;
  label: string;
};

export type HeroBadge = {
  icon: "shield" | "sparkles";
  title: string;
  subtitle: string;
};

const rawPhone = process.env.NEXT_PUBLIC_CLINIC_PHONE?.trim();
const placeholderPhone = "+62XXXXXXXXXXX";
const hasRealPhone = Boolean(rawPhone && !rawPhone.includes("X") && !rawPhone.includes("x"));
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();

export const siteConfig = {
  name: "Nuva Dental",
  tagline: "Klinik Bedah Mulut & Implan Digital",
  shortDescription:
    "Klinik bedah mulut dan implan gigi digital dengan perencanaan menyeluruh, tindakan minim invasif, dan pendampingan pasien dari diagnosis hingga pemulihan.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nuvadental.id",
  locale: "id_ID",
  contact: {
    phoneDisplay: hasRealPhone && rawPhone ? rawPhone : "+62 8XX-XXXX-XXXX",
    phoneHref: `tel:${(rawPhone ?? placeholderPhone).replace(/[^\d+]/g, "")}`,
    whatsappNumber: rawWhatsapp
      ? rawWhatsapp.replace(/[^\dXx]/g, "").toUpperCase()
      : "628XXXXXXXXXX",
    address: {
      street: "[Alamat klinik belum diisi]",
      city: "[Kota]",
      region: "[Provinsi]",
      postalCode: "[Kode pos]",
      country: "ID",
    },
    hours: [
      { days: "Senin – Jumat", time: "09.00 – 18.00 WIB" },
      { days: "Sabtu", time: "09.00 – 14.00 WIB" },
      { days: "Minggu & hari libur", time: "Tutup" },
    ],
  },
  navLinks: [
    { label: "Layanan", href: "#layanan" },
    { label: "Teknologi", href: "#teknologi" },
    { label: "Restorasi Total", href: "#restorasi" },
    { label: "Konsultasi", href: "#konsultasi" },
  ] satisfies NavLink[],
  hero: {
    badge: "Klinik Bedah Mulut & Implan Digital",
    titleMuted: "drg. [Nama Dokter]",
    titleStrong: "Spesialis Bedah Mulut",
    description:
      "Perawatan bedah mulut dan implan gigi dengan perencanaan digital yang menyeluruh — dari diagnosis awal hingga fungsi kunyah Anda pulih dengan nyaman.",
    ctaLabel: "Buat Janji Temu",
    ctaService: "Konsultasi Umum",
    stats: [
      { value: "[XX]+", label: "Tahun Pengalaman" },
      { value: "[XXX]+", label: "Prosedur per Tahun" },
    ] satisfies HeroStat[],
    image: {
      src: "/images/hero-doctor.webp",
      alt: "Potret dokter Nuva Dental mengenakan jas praktik putih dengan tangan terlipat, tersenyum tenang di studio.",
      width: 1069,
      height: 1837,
    },
    badges: [
      {
        icon: "shield",
        title: "Mitra Resmi",
        subtitle: "Sistem implan bersertifikat",
      },
      {
        icon: "sparkles",
        title: "Restorasi Penuh",
        subtitle: "Perencanaan implan digital 3D",
      },
    ] satisfies HeroBadge[],
  },
  ui: {
    skipToContent: "Lewati ke konten utama",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    mobileMenuTitle: "Menu navigasi Nuva Dental",
    primaryNavLabel: "Navigasi utama",
    mobileNavLabel: "Navigasi seluler",
    callClinic: "Hubungi Nuva Dental",
    phoneLabel: "Telepon klinik",
    drawerNote: "Konsultasi awal tanpa tekanan, dijawab langsung oleh tim klinik.",
    bookLabel: "Buat Janji",
    homeLabel: "Nuva Dental — kembali ke awal halaman",
    closeModal: "Tutup jendela",
  },
} as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${siteConfig.url}/#klinik`,
  name: siteConfig.name,
  description: siteConfig.shortDescription,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/og-cover.jpg`,
  telephone: siteConfig.contact.phoneDisplay,
  priceRange: "$$",
  medicalSpecialty: "Dentistry",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.address.street,
    addressLocality: siteConfig.contact.address.city,
    addressRegion: siteConfig.contact.address.region,
    postalCode: siteConfig.contact.address.postalCode,
    addressCountry: siteConfig.contact.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "14:00",
    },
  ],
  availableService: [
    "Perawatan Resesi Gusi",
    "Pencabutan Gigi Presisi",
    "Pemasangan Implan Gigi",
    "Regenerasi Tulang Rahang",
    "Estetika & Restorasi Klinis",
    "Restorasi Total",
  ].map((name) => ({ "@type": "MedicalProcedure", name })),
};

# Nuva Dental — Landing Page

Landing page untuk **Nuva Dental**, klinik bedah mulut & implan digital. Dibangun dengan Next.js App Router (TypeScript), Tailwind CSS v4, GSAP + ScrollTrigger, dan Lenis.

- **Production:** https://nuva-dental.vercel.app
- **Repository:** https://github.com/Kawankita/nuva-dental

Cakupan rilis ini adalah **Fase 1** sesuai `prd.md` / `agent.md`:

- Navbar adaptif (transparan di atas hero → glass pill mengambang saat scroll di desktop; pill putih + drawer di mobile)
- Hero dengan potret dokter, dua floating glass badge (desktop), statistik, dan CTA utama
- Layanan — arced carousel 5 kartu + modal detail layanan
- Teknologi — centerpiece implan 3D dengan 4 callout + modal detail metode
- Restorasi Total — deretan kartu horizontal, watermark raksasa, dan CTA bar gelap
- Modal booking terhubung ke `POST /api/booking` dan WhatsApp klinik
- Halaman `/kebijakan-privasi` (bahasa Indonesia)

**Belum dibangun (Fase 2 — "Usulan"):** Testimonials, FAQ, dan Footer. Bagian ini hanya dikerjakan bila diminta.

## Menjalankan

Prasyarat: Node.js 20.9+ dan npm.

```bash
npm install
cp .env.example .env.local   # lalu isi nilai yang diperlukan
npm run dev                  # http://localhost:3000
```

Script lain:

| Perintah | Fungsi |
| --- | --- |
| `npm run lint` | ESLint (`eslint .`) |
| `npm run typecheck` | Pemeriksaan tipe TypeScript (`tsc --noEmit`) |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build produksi |

Di Windows PowerShell, gunakan `npm.cmd` / `npx.cmd` bila kebijakan eksekusi memblokir `npm.ps1`.

## Variabel Lingkungan

Lihat `.env.example`:

| Variabel | Lingkup | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | publik | URL kanonis, Open Graph, JSON-LD. Default `https://nuvadental.id`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | publik | Nomor WhatsApp klinik, mis. `6281234567890`. Dipakai untuk deep link `wa.me` pada ringkasan booking. Bila kosong, tetap berupa placeholder `628XXXXXXXXXX` (tautan tidak berfungsi sampai diisi). |
| `NEXT_PUBLIC_CLINIC_PHONE` | publik | Nomor telepon untuk `tel:` dan tampilan di drawer mobile. Bila kosong memakai placeholder `+62 8XX-XXXX-XXXX`. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | publik | Opsional. Bila diisi (mis. `G-XXXXXXX`), skrip GA4 `gtag.js` dimuat. Bila kosong, event tetap masuk ke `window.dataLayer` untuk dibaca GTM. |
| `BOOKING_WEBHOOK_URL` | server-only | Opsional. Bila diisi, setiap booking valid dikirim sebagai `POST` JSON ke URL ini (timeout 5 detik; kegagalan webhook tidak menggagalkan respons ke pasien). |

## Placeholder yang Wajib Diganti Sebelum Rilis

Semua konten terpusat di `src/data/*.ts`:

- `src/data/site.ts` — nama dokter `drg. [Nama Dokter]`, statistik `[XX]+` / `[XXX]+`, alamat `[Alamat klinik belum diisi]`, kota/provinsi/kode pos, jam praktik, nomor telepon/WhatsApp. JSON-LD (`Dentist`) memakai data yang sama, jadi ikut terbarui.
- `src/data/legal.ts` — naskah Kebijakan Privasi masih berupa draf umum; wajib ditinjau/disesuaikan oleh klinik (termasuk bagian keamanan data, karena booking dikirim ke webhook/WhatsApp bila dikonfigurasi) sebelum dipublikasikan.
- `src/data/services.ts`, `technology.ts`, `restoration.ts`, `booking.ts` — salinan (copy) layanan, metode, kartu restorasi, dan teks formulir. Durasi/takaran di kartu detail adalah estimasi umum untuk ilustrasi, bukan janji klinis.
- Aset di `public/images/` — ganti dengan foto resmi klinik bila tersedia (lihat bagian Aset).
- `NEXT_PUBLIC_SITE_URL`, nomor telepon, dan WhatsApp pada `.env.local`.

## Struktur Singkat

```
src/
  app/
    layout.tsx                 Font Onest, metadata/OG, JSON-LD, skip link, GA4 opsional, providers
    page.tsx                   Navbar + susunan 4 section
    globals.css                Token Tailwind (@theme inline), layout, komponen, keyframes
    icon.svg                   Favicon
    kebijakan-privasi/page.tsx Halaman kebijakan privasi
    api/booking/route.ts       Endpoint booking (Zod, honeypot, rate limit, webhook)
  components/
    layout/Navbar.tsx          Navbar fixed: glass pill desktop, pill + drawer mobile
    sections/                  Hero (+ HeroCta), Services, Technology, Restoration
    modals/                    ServiceDetailModal, MethodDetailModal
    ui/                        Button, Badge, Modal, BookingModal, ToothIcon
    providers/                 BookingProvider (state + modal booking), SmoothScroll (Lenis)
    motion/Reveal.tsx          Scroll reveal GSAP + ScrollTrigger
  data/                        Seluruh konten & copy (site, services, technology, restoration, booking, legal)
  lib/                         booking-schema, analytics, scroll-lock, scroll-to, cn
  styles/tokens.css            Token warna, tipografi, radius, shadow, motion
public/images/                 Foto hero, implan 3D, kartu layanan, OG cover
```

## Perilaku Booking

Alur: CTA di mana pun → `BookingProvider.openBooking({ service?, notes?, source })` → modal booking baru selalu di-mount bersih (form tidak menyimpan sisa input) → submit → `POST /api/booking`.

Request JSON:

```json
{
  "fullName": "Rina Wijaya",
  "whatsapp": "0812 3456 7890",
  "service": "Pemasangan Implan Gigi",
  "contactTime": "Sore",
  "notes": "Opsional, maks. 500 karakter",
  "website": ""
}
```

`fullName` minimal 2 / maksimal 80 karakter (huruf, spasi, titik, koma, tanda hubung). `whatsapp` menerima format `08xx`, `628xx`, atau `+628xx` (8–13 digit setelah awalan). `service` harus salah satu dari `bookingServices` di `src/data/booking.ts` (Konsultasi Umum, 5 layanan, Restorasi Total, 4 metode implantasi). `website` adalah honeypot dan wajib kosong.

Respons:

| Status | Arti |
| --- | --- |
| `200` | `{ ok: true, whatsappUrl, message }` — `whatsappUrl` mengarah ke `https://wa.me/<nomor klinik>?text=<ringkasan>` |
| `400` | JSON tidak valid atau honeypot terisi |
| `413` | Body melebihi 8 KB |
| `422` | Validasi gagal; `fieldErrors` berisi pesan per field |
| `429` | Lebih dari 8 permintaan per IP dalam 10 menit; disertai header `Retry-After` |

Semua respons memakai `Cache-Control: no-store`. Rate limit disimpan **in-memory per instance server** (cukup untuk satu proses/VM; untuk deployment serverless multi-instance, ganti dengan penyimpanan bersama seperti Redis/Upstash). Booking **tidak** disimpan di database — data hanya diteruskan ke webhook (bila diisi) dan ke ringkasan WhatsApp. Bila menginginkan penyimpanan permanen, tambahkan di `route.ts` sebelum respons `200`.

Bila request gagal (jaringan/server sedang bermasalah), modal menampilkan opsi fallback "Lanjut via WhatsApp" dengan data yang sudah diisi.

## Analytics

Event dikirim lewat `trackEvent()` (`src/lib/analytics.ts`) ke `window.dataLayer`:

| Event | Parameter utama | Kapan |
| --- | --- | --- |
| `cta_booking_click` | `section_source`, `service` | Setiap CTA pembuka booking (hero, navbar, drawer, kartu layanan, CTA restorasi, modal detail) |
| `booking_form_submit` | `section_source`, `service`, `contact_time` | Submit form berhasil |
| `phone_or_whatsapp_click` | `channel`, `section_source` | Klik tautan telepon di navbar/drawer |
| `service_carousel_interact` | `action` (`arrow`, `dot`, `swipe`, `open_detail`), `index`, `service` | Interaksi carousel layanan |
| `tech_callout_open` | `method_title` | Membuka detail dari salah satu callout teknologi |

## Aksesibilitas & Gerak

- Satu `<h1>`, landmark `<header>` / `<main>`, `lang="id"`, skip link "Lewati ke konten utama", dan label ARIA berbahasa Indonesia.
- Modal & drawer: `role="dialog"`, `aria-modal`, focus trap, `Esc`, klik overlay, penguncian scroll bersama (Lenis dihentikan saat overlay terbuka), dan pengembalian fokus ke pemicu.
- Form: label eksplisit, `aria-invalid`, error terhubung via `aria-describedby` dengan `role="alert"` per field, dan status tombol yang jelas.
- Carousel: tombol panah (disabled di ujung), dot navigasi, dukungan geser (pointer/touch), dan live region `aria-live="polite"` untuk mengumumkan kartu aktif. Kartu non-aktif tidak dapat di-fokus.
- `prefers-reduced-motion: reduce`: Lenis dinonaktifkan, GSAP reveal langsung menampilkan konten, animasi CSS (float/glow/modal) dinonaktifkan.
- Kartu restorasi yang dapat diklik adalah `<button>`, watermark diberi `aria-hidden="true"` dan `user-select: none`.

## Aset & Sumber Gambar

Semua gambar sudah dikompresi ke WebP/JPEG:

| Berkas | Isi | Sumber |
| --- | --- | --- |
| `public/images/hero-doctor.webp` | Potret dokter (cutout) | Pexels foto #15752232, diolah (background removal + crop) |
| `public/images/services/gum-recession.webp` | Kartu Perawatan Resesi Gusi | Pexels foto #3762441 |
| `public/images/services/extraction.webp` | Kartu Pencabutan Gigi Presisi | Pexels foto #19577906 |
| `public/images/services/bone-regeneration.webp` | Kartu Regenerasi Tulang Rahang | Pexels foto #6502017 |
| `public/images/services/aesthetic.webp` | Kartu Estetika & Restorasi Klinis | Pexels foto #6627519 |
| `public/images/services/implant.webp` | Kartu Pemasangan Implan Gigi | Komposit 3D implan (dibuat khusus untuk proyek ini, turunan dari `implant-3d.webp`) |
| `public/images/implant-3d.webp` | Centerpiece Teknologi | Komposit 3D model rahang + implan (dibuat khusus untuk proyek ini) |
| `public/images/og-cover.jpg` | Gambar Open Graph 1200×630 | Komposit hero + brand |

Catatan: foto Pexels dipakai sesuai lisensi Pexels; lakukan pemeriksaan lisensi akhir sebelum publikasi komersial dan ganti dengan foto klinik/dokter resmi bila tersedia. Referensi visual `ref.jpg` hanya dipakai sebagai acuan tata letak — nama, logo, foto, dan teks tidak disalin.

## Catatan QA

Selama pengembangan, build dan perilaku berikut sudah diverifikasi:

- `npm run lint`, `tsc --noEmit`, dan `npm run build` bersih.
- QA browser otomatis (Playwright, Chrome) pada viewport 1440×900 dan 375×812, ditambah pemeriksaan overflow horizontal di 320, 360, 390, 768, 1024, 1280, dan 1920 px.
- Alur yang diuji: navigasi anchor + Lenis, glass nav saat scroll, navbar fixed di semua section, drawer mobile, carousel (panah, dot, swipe, disabled di ujung), 4 callout teknologi, kartu restorasi (scroll/arrow/prefill), modal detail → prefill booking, validasi form realtime, submit sukses + tautan WhatsApp, reset form saat dibuka ulang, focus trap, `Esc`, klik overlay, event `dataLayer`, isolasi rate limit API, `prefers-reduced-motion`, dan halaman kebijakan privasi.
- Skrip QA tersebut tidak disertakan di repositori ini; tidak ada test suite bawaan proyek.

## Deployment

Proyek sudah di-deploy ke Vercel sebagai project `nuva-dental`:

- Production: https://nuva-dental.vercel.app
- Alias lama tetap aktif: https://dental1-seven.vercel.app
- Deploy ulang manual: `npx.cmd vercel@latest --prod --yes` dari root proyek.

Auto-deploy dari push GitHub belum aktif karena project Vercel belum terhubung ke integrasi GitHub (perlu memasang GitHub App Vercel di https://github.com/apps/vercel lalu `vercel git connect https://github.com/Kawankita/nuva-dental.git`). Sampai saat itu, jalankan deploy manual atau hubungkan repositori lewat dashboard Vercel.

Proyek kompatibel dengan Vercel atau hosting Next.js lain yang mendukung Route Handlers. Sebelum go-live:

1. Isi semua variabel lingkungan di dashboard hosting (jangan commit `.env.local`).
2. Ganti seluruh placeholder di `src/data/site.ts` dan tinjau `src/data/legal.ts`.
3. Konfirmasi format nomor WhatsApp klinik (`wa.me` memakai format `628…`) dan nomor telepon.
4. Bila perlu notifikasi booking, arahkan `BOOKING_WEBHOOK_URL` ke endpoint (CRM, Google Apps Script, Make/Zapier, dsb.) dan pertimbangkan rate limit bersama untuk banyak instance.
5. Perbarui `NEXT_PUBLIC_SITE_URL` ke domain final agar metadata, OG image, dan JSON-LD benar.
6. Setelah mengganti placeholder atau domain, deploy ulang ke production.

# Arsitektur Teknis — Landing Page Nuva Dental

**Nama Brand:** Nuva Dental\
**Dokumen Terkait:** `desain.md`, `prd.md`, `agent.md`

---

## 1. Ringkasan Arsitektur & Tech Stack

Landing page **Nuva Dental** dirancang sebagai aplikasi web statis-hibrida (*Static Site Generation* dengan satu *API Route* ringan untuk form booking) agar mencapai waktu muat ultra-cepat, SEO optimal, dan animasi halus setara standar agensi modern.

| Lapisan | Teknologi Rekomendasi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Utama** | **Next.js 15+ (App Router)** + **TypeScript** | *Server Components* untuk HTML awal yang ringan & ramah SEO, optimasi gambar bawaan (`next/image`), dan optimasi font (`next/font/google`). |
| **Styling & Design Tokens** | **Tailwind CSS v4** + **CSS Variables (`tokens.css`)** | Memetakan langsung seluruh token warna, radius, spacing, dan shadow dari `desain.md` agar konsisten di seluruh komponen. |
| **Animasi & Scroll** | **GSAP 3 (+ ScrollTrigger)** & **Lenis** (opsional) | Presisi tinggi untuk animasi lengkungan carousel layanan, *scroll reveal* lembut, dan efek *floating* tanpa membebani *main thread*. |
| **Ikon** | **Lucide React** | Garis tipis bersih (`strokeWidth={1.6}`), ukuran bundle kecil (*tree-shakeable*), selaras dengan gaya *soft medical premium*. |
| **Form & Validasi** | **React Hook Form** + **Zod** | Validasi skema bersama antara *client* dan *server* (`/api/booking`) untuk keamanan dan umpan balik cepat. |
| **Aset 3D / Visual** | **WebP/AVIF resolusi 2x** (default) atau **Spline / Three.js ringan** (opsional fase lanjut) | Render 3D berformat WebP/AVIF transparan menjamin LCP `< 2.5s` pada perangkat mobile kelas menengah tanpa overhead WebGL berat. |

---

## 2. Struktur Direktori Proyek

```text
nuva-dental/
├── public/
│   └── images/
│       ├── hero-doctor.webp           # Potret dokter studio transparan
│       ├── implant-3d.webp            # Model 3D rahang & implan transparan
│       └── services/                  # Foto/render layanan rasio 4:5
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Load font Onest, metadata SEO, JSON-LD, Lenis wrapper
│   │   ├── page.tsx                   # Komposisi utama section (Server Component)
│   │   ├── globals.css                # Import Tailwind + tokens.css + utilitas glass/glow
│   │   └── api/
│   │       └── booking/
│   │           └── route.ts           # Endpoint POST validasi Zod + kirim notifikasi/CRM
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             # Client: Desktop transparan + Mobile pill & drawer
│   │   │   └── Footer.tsx             # Server: Footer gelap (Usulan Fase 2)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx        # Server + micro-client untuk CTA & floating badge
│   │   │   ├── ServicesSection.tsx    # Client: Arched Photo Carousel + swipe & panah
│   │   │   ├── TechnologySection.tsx  # Client: 3D Centerpiece + 4 Callouts + Detail Modal
│   │   │   ├── RestorationSection.tsx # Client: Horizontal cards + Watermark + Dark CTA Bar
│   │   │   ├── TestimonialsSection.tsx# (Usulan Fase 2)
│   │   │   └── FaqSection.tsx         # (Usulan Fase 2)
│   │   └── ui/
│   │       ├── Button.tsx             # Varian: primary-lime, glass-pill, icon-lime
│   │       ├── Badge.tsx              # Varian: category-chip, floating-glass
│   │       ├── Modal.tsx              # Aksesibel (focus trap, Esc close, aria-modal)
│   │       ├── BookingModal.tsx       # Client: Form booking + prefill layanan + redirect WA
│   │       └── SmoothScroll.tsx       # Client: Lenis wrapper (nonaktif saat reduced-motion)
│   ├── data/
│   │   ├── site.ts                    # Info brand Nuva Dental, kontak, nav links, stats
│   │   ├── services.ts                # Data 5+ layanan untuk Arched Carousel
│   │   ├── technology.ts              # Data 4 metode implantasi & detail modal
│   │   └── restoration.ts             # Data kartu kondisi restorasi total
│   ├── lib/
│   │   ├── booking-schema.ts          # Skema Zod bersama (client & API route)
│   │   └── analytics.ts               # Helper aman untuk push event GA4 / GTM
│   └── styles/
│       └── tokens.css                 # CSS Variables persis sesuai desain.md
├── desain.md
├── prd.md
├── arsitektur.md
└── agent.md
```

---

## 3. Strategi Komponen: Server vs Client Boundary

Untuk menjaga ukuran JavaScript sekecil mungkin, pemisahan *rendering* mengikuti prinsip berikut:

* **Server Components (Default):** `page.tsx`, tata letak kontainer section, teks statis, struktur watermark, dan schema SEO. Data dibaca langsung dari `src/data/*.ts`.
* **Client Components (`"use client"`):** Dibatasi hanya pada komponen dengan state/interaksi langsung:
  * `Navbar.tsx` (status buka/tutup menu mobile drawer & *scroll-aware state*).
  * `ServicesSection.tsx` (indeks kartu aktif, kalkulasi sudut lengkungan & `translateY`, gestur *touch swipe*, dan klik panah).
  * `TechnologySection.tsx` (state modal/bottom-sheet untuk detail 4 titik metode implantasi).
  * `BookingModal.tsx` & konteks global ringan `BookingProvider.tsx` (membuka modal dari tombol CTA mana pun sambil membawa parameter `defaultService`).
  * `SmoothScroll.tsx` (inisialisasi Lenis + sinkronisasi GSAP ScrollTrigger).

---

## 4. Arsitektur Visual & Animasi Kunci

### 4.1 Mekanisme Arched Carousel (`ServicesSection`)

Alih-alih memuat library 3D berat, efek lengkungan kartu pada Section Layanan dihitung secara deterministik dari jarak indeks kartu terhadap kartu aktif (`offset = cardIndex - activeIndex`):

* `rotate = offset * 11deg` (estimasi; `0deg` di tengah, `±11deg` di samping, `±22deg` di tepi).
* `translateY = (offset * offset) * 24px` (kurva parabola halus sehingga kartu makin ke samping makin turun).
* Animasi transisi menggunakan GSAP (`duration: 0.5`, `ease: "power3.out"`) atau CSS `transform` terakselerasi GPU (`will-change: transform`), dan pada mobile menggunakan interaksi *swipe* + tombol panah dengan 1 kartu utama di tengah.

### 4.2 Sistem Token CSS (`src/styles/tokens.css`)

* Seluruh variabel dari Bab 9 `desain.md` didefinisikan di `:root` pada `src/styles/tokens.css` dan diimpor di `globals.css`.
* Konfigurasi Tailwind memetakan variabel tersebut (misal `bg-accent-lime`, `text-primary`, `text-secondary-aa`, `rounded-section`) agar tidak ada nilai HEX mentah yang tersebar di banyak file komponen.

### 4.3 Manajemen `prefers-reduced-motion`

* Semua animasi GSAP dibungkus `gsap.matchMedia()` dengan pengecekan `(prefers-reduced-motion: no-preference)`.
* Jika pengguna mengaktifkan *reduce motion* di sistem operasi, animasi *floating*, *scroll reveal*, dan Lenis dinonaktifkan secara otomatis; seluruh konten langsung tampil penuh (`opacity: 1`).

---

## 5. Alur Data Booking & Integrasi Backend

```text
[Pengguna Klik CTA]
       │ (bawa konteks layanan, mis. "Restorasi Total")
       ▼
[BookingModal.tsx] ── validasi lokal (React Hook Form + Zod)
       │
       ▼ POST /api/booking
[API Route Next.js]
  ├── 1. Validasi ulang payload dengan Zod
  ├── 2. Cek honeypot field & rate-limit IP ringan (anti-spam)
  ├── 3. Kirim notifikasi ke Webhook / Email Admin / CRM Klinik
  └── 4. Kembalikan status 200 + URL deep-link WhatsApp terformat
       │
       ▼
[Tampilan Sukses di Modal] ── opsi klik "Lanjut ke WhatsApp Klinik"
```

---

## 6. Optimasi Performa & SEO

1. **Font Loading:** Muat `Onest` (weights `400, 500, 600`) menggunakan `next/font/google` dengan `display: 'swap'` dan variabel CSS `--font-onest` untuk mencegah *layout shift* (FOUT/CLS).
2. **Optimasi Gambar:**
   * Potret dokter di Hero wajib memakai `priority` dan `sizes="(max-width: 768px) 90vw, 48vw"` agar menjadi elemen LCP tercepat.
   * Foto kartu layanan dan model 3D implan memakai *lazy loading* bawaan Next.js serta format WebP/AVIF.
3. **Structured Data (JSON-LD):** Tanamkan skema `Dentist` / `MedicalClinic` pada `layout.tsx` yang memuat nama klinik (`Nuva Dental`), layanan utama, alamat, jam operasional, dan nomor telepon (diisi dari `src/data/site.ts`).
4. **Aksesibilitas Modal & Carousel:** Gunakan `role="dialog"`, `aria-modal="true"`, penguncian fokus keyboard (*focus trap*) pada modal, serta `aria-label` berbahasa Indonesia pada seluruh tombol ikon bulat (`"Hubungi Nuva Dental"`, `"Layanan sebelumnya"`, `"Layanan berikutnya"`).

---

## 7. Environment Variables & Deployment

### Environment Variables (`.env.example`)

```bash
NEXT_PUBLIC_SITE_URL="https://nuvadental.id"
NEXT_PUBLIC_WHATSAPP_NUMBER="628XXXXXXXXXX"
NEXT_PUBLIC_CLINIC_PHONE="+62XXXXXXXXXXX"
NEXT_PUBLIC_GA_MEASUREMENT_ID=""

# Server-only (untuk notifikasi form booking)
BOOKING_WEBHOOK_URL=""
BOOKING_NOTIFY_EMAIL=""
```

### Deployment

* **Platform Rekomendasi:** Vercel (dukungan penuh Next.js App Router, Edge Caching untuk halaman statis, dan *Serverless Function* untuk `/api/booking`).
* **Pipeline Kualitas:** Jalankan `npm run lint`, `npm run typecheck` (`tsc --noEmit`), dan `npm run build` sebelum setiap *merge* ke branch produksi.
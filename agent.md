# Panduan Kerja AI Coding Agent (`agent.md`) — Nuva Dental

Dokumen ini adalah panduan operasional wajib bagi AI coding agent saat membangun, memodifikasi, atau mengaudit landing page **Nuva Dental**.

---

## 1. Sumber Kebenaran (*Single Source of Truth*)

Sebelum menulis atau mengubah kode apa pun, agent **wajib membaca dan mematuhi** tiga dokumen utama secara berurutan:

1. **`desain.md`** — Aturan warna, kontras WCAG, tipografi `Onest`, spacing, radius, glassmorphism, state komponen, animasi, dan CSS variables.
2. **`prd.md`** — Ruang lingkup fitur, copywriting Bahasa Indonesia, alur pengguna, dan kebutuhan non-fungsional.
3. **`arsitektur.md`** — Tech stack, struktur folder, batas Server/Client Component, mekanisme carousel lengkungan, dan alur API booking.

Jika terdapat konflik antara asumsi umum dan spesifikasi dokumen, **selalu ikuti dokumen spesifikasi** (kecuali ada instruksi eksplisit terbaru dari pemilik proyek).

---

## 2. Prioritas Skill & Pola Implementasi (*Skill-First Workflow*)

Saat mengerjakan tugas di editor AI yang mendukung pemanggilan skill, prioritaskan panduan praktik terbaik untuk domain berikut:

* **Next.js App Router (`@nextjs`):** Gunakan Server Components secara default, muat font `Onest` lewat `next/font/google`, gunakan `next/image` dengan prop `priority` pada foto Hero, dan isolasi `"use client"` hanya di komponen interaktif.
* **Tailwind CSS (`@tailwindcss`):** Petakan seluruh design token dari `src/styles/tokens.css` ke konfigurasi tema Tailwind; hindari *magic numbers* atau nilai HEX acak di dalam class komponen.
* **GSAP (`@gsap`):** Gunakan `gsap.context()` di dalam `useEffect` (dengan `ctx.revert()` saat *unmount*) dan bungkus animasi dengan `gsap.matchMedia()` agar patuh pada `prefers-reduced-motion: reduce`.
* **Lenis (`@lenis`):** Jika *smooth scroll* diaktifkan, sinkronkan dengan GSAP ScrollTrigger dan matikan otomatis saat pengguna mengaktifkan *reduced motion* atau saat modal terbuka (`lenis.stop()` / `lenis.start()`).

---

## 3. Urutan Kerja Bertahap (*Build Sequence*)

Kerjakan implementasi secara terstruktur dan verifikasi setiap fase sebelum lanjut:

1. **Fase 1 — Fondasi & Design Tokens**
   * Inisialisasi proyek Next.js (TypeScript, Tailwind CSS) dan pasang dependensi inti (`lucide-react`, `gsap`, `react-hook-form`, `zod`).
   * Buat `src/styles/tokens.css` berisi seluruh CSS Variables dari Bab 9 `desain.md`.
   * Konfigurasi font `Onest` di `src/app/layout.tsx` beserta metadata SEO dasar Nuva Dental.
   * Siapkan file data terstruktur di `src/data/` (`site.ts`, `services.ts`, `technology.ts`, `restoration.ts`).
2. **Fase 2 — Komponen UI Primitif**
   * Bangun `Button.tsx` (varian `primary-lime`, `glass-pill`, `icon-lime` lengkap dengan state *default, hover, focus-visible, disabled*), `Badge.tsx`, `Modal.tsx` (aksesibel dengan *focus trap* & `Esc`), dan `BookingModal.tsx`.
3. **Fase 3 — 4 Section Inti (Desktop & Mobile)**
   * Bangun berurutan: `Navbar.tsx` + `HeroSection.tsx` → `ServicesSection.tsx` (Arched Carousel) → `TechnologySection.tsx` (3D Centerpiece + 4 Callouts + Modal) → `RestorationSection.tsx` (Horizontal Cards + Watermark + Floating Dark CTA Bar).
   * Pastikan celah antar-section (`12px` desktop / `8px` mobile) dan sudut membulat (`32px` desktop / `24px` mobile) konsisten.
4. **Fase 4 — Endpoint Booking & Integrasi**
   * Bangun `src/lib/booking-schema.ts` dan `src/app/api/booking/route.ts` beserta tautan fallback WhatsApp terformat.
   * Hubungkan seluruh tombol CTA ke `BookingModal` dengan *prefill* layanan sesuai konteks section.
5. **Fase 5 — Section Usulan (Hanya Jika Diminta)**
   * Bangun `TestimonialsSection.tsx`, `FaqSection.tsx`, dan `Footer.tsx` hanya setelah pemilik proyek menyetujui Fase 2.

---

## 4. Aturan Ketat & Guardrails (Wajib Patuh)

### Visual & Aksesibilitas

* **Kontras Aksen Lime:** Teks dan ikon di atas `#C4EA6F` **wajib** `#1E1E1E`. Dilarang keras memakai teks putih di atas lime.
* **Kontras Teks Sekunder:** Gunakan `#666666` (`--color-text-secondary-accessible`) untuk teks deskripsi/body kecil di atas `#FFFFFF` dan `#EFEFEF` agar lulus WCAG AA (`>= 4.5:1`). Cadangkan `#8A8A8A` hanya untuk aksen frasa H2 berukuran besar.
* **Tipografi:** Pertahankan `font-weight: 500` (*medium*) dan *letter-spacing* rapat pada heading. Jangan gunakan *bold* berlebih atau *ALL CAPS* pada judul panjang.
* **Satu Warna Aksen:** Dilarang menambahkan warna aksen kedua (misalnya biru, merah muda, atau toska) di luar palet monokrom + lime `#C4EA6F`.
* **Adaptasi Mobile (`375px–390px`):**
  * Navbar mobile wajib berupa bar pill putih melayang di atas Hero.
  * Sembunyikan 2 *floating glass badges* Hero pada mobile agar foto dokter tetap bersih.
  * Pada Section Teknologi mobile, ringkas 4 titik menjadi judul + `Selengkapnya +` (detail muncul di modal/bottom-sheet).

### Konten & Keaslian

* Gunakan Bahasa Indonesia yang natural, profesional, dan orisinal untuk **Nuva Dental**.
* **Dilarang keras** menyalin nama dokter, teks bahasa asing, logo, atau foto dari gambar referensi.
* Untuk informasi klinis yang belum diberikan klien (nama dokter, SIP/STR, alamat, nomor telepon/WhatsApp), gunakan placeholder yang jelas di `src/data/site.ts` dan jangan mengarang data medis palsu.

### Kode & Kualitas

* Jangan menaruh teks konten secara *hardcoded* di dalam komponen UI — pisahkan semua konten ke `src/data/*.ts`.
* Setiap tombol ikon wajib memiliki `aria-label` deskriptif berbahasa Indonesia.
* Watermark raksasa pada Section Restorasi Total wajib diberi `aria-hidden="true"` dan `pointer-events-none select-none`.

---

## 5. Checklist Verifikasi Mandiri (*Definition of Done*)

Sebelum melaporkan pekerjaan selesai, agent wajib memastikan seluruh poin berikut terpenuhi:

* \[ \] `npm run lint` dan `npx tsc --noEmit` lulus tanpa error.
* \[ \] `npm run build` berhasil tanpa *warning* fatal atau kesalahan *hydration*.
* \[ \] Tata letak telah diperiksa pada viewport **Desktop (`1440px`)** dan **Mobile (`375px`)** tanpa *horizontal overflow* halaman.
* \[ \] Seluruh 4 state tombol (`default`, `hover`, `focus-visible`, `disabled`) berfungsi dan terlihat jelas.
* \[ \] Arched Carousel di Section Layanan merespons klik panah dan *swipe* mobile dengan mulus.
* \[ \] 4 titik di Section Teknologi dapat membuka detail penjelasan pada desktop maupun mobile.
* \[ \] Modal Booking dapat dibuka dari semua CTA, memvalidasi input dengan benar, dan mereset/menutup bersih dengan tombol `Esc` maupun klik di luar modal.
* \[ \] Animasi berhenti atau disederhanakan dengan benar saat `prefers-reduced-motion: reduce` aktif.
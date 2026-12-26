# Spesifikasi Desain UI/UX — Landing Page Klinik Gigi `[NAMA BRAND]`

Dokumen ini berisi hasil analisis visual dari referensi desktop dan mobile serta panduan sistem desain lengkap untuk pengembangan landing page klinik gigi **`[NAMA BRAND]`**. Seluruh nilai perkiraan dari observasi visual ditandai dengan **(estimasi)**, dan seluruh teks contoh menggunakan Bahasa Indonesia orisinal.

---

## 1. Ringkasan Gaya dan Prinsip Desain

### Arah Visual

* **Estetika Utama:** *Soft Medical Premium* — memadukan ketenangan klinis dengan nuansa arsitektural modern yang bersih, hangat, dan presisi.
* **Komposisi Ruang:** Lapang (*generous whitespace*) dengan pendekatan *modular rounded blocks* (setiap section utama dibungkus kontainer bersudut membulat besar `32px` yang dipisahkan celah tipis putih `8px–12px` (estimasi)).
* **Strategi Warna:** Monokromatik netral (putih, abu studio, abu lembut, arang gelap) dengan **satu warna aksen tunggal** (*lime* `#C4EA6F`) yang bekerja sebagai penunjuk aksi (CTA), sorotan metrik, dan aura teknologi.
* **Kedalaman Visual:** Mengandalkan perbedaan warna permukaan (*surface layering*), *glassmorphism* halus di atas fotografi, dan *radial glow* berwarna lime — bukan *drop shadow* tebal.

### Prinsip Desain Utama

1. **Kepercayaan Klinis Tanpa Kesan Kaku:** Potret dokter berkualitas studio dan visual 3D anatomi gigi ditempatkan sebagai pusat perhatian untuk membangun kredibilitas medis tanpa terlihat seperti brosur rumah sakit konvensional.
2. **Hierarki Aksi Tunggal:** Warna lime `#C4EA6F` hanya dipakai pada titik konversi utama (tombol buat janji, tombol telepon, panah navigasi, angka statistik, dan *glow* 3D) agar mata pengunjung langsung tertuju pada CTA.
3. **Keterbacaan & Kontras Terukur:** Teks di atas warna aksen lime **wajib** menggunakan warna gelap `#1E1E1E`, dan setiap teks di atas foto wajib dilapisi latar *glassmorphism* gelap atau terang yang terjaga kontrasnya.
4. **Adaptif Desktop ke Mobile:** Elemen kompleks pada desktop (seperti *floating badges* di Hero dan deskripsi panjang pada 4 titik teknologi) disederhanakan pada mobile agar layar tetap lega dan tombol CTA tetap mudah dijangkau ibu jari (*thumb-friendly*).

---

## 2. Warna, Fungsi, dan Cek Kontras (WCAG 2.1)

### Palet Warna Utama

| Token / Nama | Nilai HEX / RGBA | Fungsi Utama | Catatan Referensi |
| :--- | :--- | :--- | :--- |
| **Accent Lime** | `#C4EA6F` | Tombol CTA primer, ikon telepon, tombol panah carousel, angka statistik Hero, *radial glow* 3D | Cocok dengan referensi; wajib dipasangkan dengan teks gelap `#1E1E1E` |
| **Accent Lime Hover** | `#B4DE5A` (estimasi) | State *hover* tombol CTA primer dan tombol ikon lime | Sedikit lebih pekat untuk umpan balik interaktif |
| **Accent Lime Active** | `#A3CF47` (estimasi) | State *active/pressed* tombol CTA primer | Memberi rasa tekan yang tegas |
| **Text Primary / Dark Surface** | `#1E1E1E` | Teks utama (heading, body penting), teks di atas aksen lime, latar bar CTA gelap melayang | Kontras sangat tinggi pada latar terang & lime |
| **Text Secondary (Dekoratif/Besar)** | `#8A8A8A` | Frasa kedua pada H2 dua warna, label halus, teks sekunder berukuran besar | Sesuai referensi; perlu penyesuaian untuk body kecil (lihat cek kontras) |
| **Text Secondary (Aksesibel Body)** | `#666666` (estimasi) | Rekomendasi warna teks deskripsi body `14px–16px` di atas putih dan `#EFEFEF` | Disarankan agar memenuhi standar WCAG AA (`>= 4.5:1`) |
| **Surface White** | `#FFFFFF` | Latar halaman dasar, latar Section Teknologi, kartu putih di Restorasi Total, tombol panah dalam kartu layanan | Memberi kesan steril dan lapang |
| **Surface Neutral** | `#EFEFEF` | Latar kontainer Section Layanan dan Section Restorasi Total | Memisahkan blok konten tanpa garis tepi keras |
| **Surface Chip / Pill** | `#E4E4E4` (estimasi) | Latar badge kategori kecil ("Layanan", "Teknologi") di atas latar `#EFEFEF` atau `#FFFFFF` | Lebih gelap sedikit dari `#EFEFEF` agar terpisah halus |
| **Hero Gradient Start** | `#BDBDBD` | Warna tepi/kiri latar gradasi studio Hero | Sesuai referensi (estimasi akurasi warna) |
| **Hero Gradient End** | `#D6D6D6` | Warna tengah/kanan latar gradasi studio Hero (efek cahaya di belakang dokter) | Memberi dimensi studio pada foto dokter |
| **Hero Text Muted** | `rgba(255, 255, 255, 0.72)` (estimasi) | Warna baris/kata pertama pada H1 dua warna di Hero | Kontras visual halus dengan kata kedua `#FFFFFF` |
| **Glass Light** | `rgba(255, 255, 255, 0.35)` (estimasi) | Latar *floating badge* di Hero dan tombol navbar transparan | Dipadukan `backdrop-filter: blur(12px)` + border `rgba(255,255,255,0.45)` |
| **Glass Dark** | `rgba(30, 30, 30, 0.58)` (estimasi) | Latar bar label judul di bagian atas kartu foto Section Layanan | Menjaga keterbacaan teks putih di atas foto terang maupun gelap |
| **Watermark Text** | `rgba(255, 255, 255, 0.75)` (estimasi) | Teks raksasa di latar belakang Section Restorasi Total (di atas `#EFEFEF`) | Murni dekoratif (diabaikan oleh *screen reader* via `aria-hidden="true"`) |
| **Border Subtle** | `rgba(30, 30, 30, 0.08)` (estimasi) | Garis lingkaran konsentris di Section Teknologi dan pembatas tipis kartu | Sangat halus agar tidak mengganggu visual |

### Audit Kontras (WCAG 2.1)

| Kombinasi (Teks / Latar) | Rasio Kontras | Status WCAG | Rekomendasi Senior UI/UX |
| :--- | :--- | :--- | :--- |
| `#1E1E1E` di atas `#FFFFFF` | `16.67 : 1` | **AAA (Lulus)** | Ideal untuk semua ukuran teks. |
| `#1E1E1E` di atas `#EFEFEF` | `14.50 : 1` | **AAA (Lulus)** | Ideal untuk heading dan teks kartu. |
| `#1E1E1E` di atas `#C4EA6F` | `12.18 : 1` | **AAA (Lulus)** | Wajib digunakan untuk semua teks & ikon di atas tombol/badge lime. |
| `#FFFFFF` di atas `#C4EA6F` | `1.37 : 1` | **Gagal** | **Dilarang.** Jangan pernah meletakkan teks putih di atas aksen lime. |
| `#FFFFFF` di atas `#1E1E1E` | `16.67 : 1` | **AAA (Lulus)** | Ideal untuk teks pada bar CTA gelap melayang. |
| `#8A8A8A` di atas `#FFFFFF` | `3.45 : 1` | **AA Teks Besar saja** | Aman untuk aksen H2 dua warna (`>= 24px`). Untuk body `14px–16px`, gunakan `#666666` (`5.74 : 1`, **AA Lulus**). |
| `#8A8A8A` di atas `#EFEFEF` | `3.00 : 1` | **Batas Bawah AA Besar** | Hindari untuk teks kecil di atas `#EFEFEF`; gunakan `#666666` (`4.99 : 1`, **AA Lulus**). |
| `#FFFFFF` di atas `#BDBDBD` (Hero) | `1.88 : 1` | **Gagal (Catatan Referensi)** | Referensi memakai putih di atas abu `#BDBDBD–#D6D6D6`. Untuk mempertahankan nuansa *airy* sekaligus meningkatkan keterbacaan, tambahkan gradasi gelap halus (*scrim*) di sisi kiri Hero menuju `#8F8F8F` (estimasi) atau berikan *text-shadow* ultra-halus `0 1px 12px rgba(0,0,0,0.12)` (estimasi), atau pertimbangkan teks `#1E1E1E` jika target proyek mewajibkan kepatuhan WCAG AA ketat. |

---

## 3. Skala Tipografi (Desktop & Mobile)

### Font Family

* **Utama:** `'Onest', sans-serif` (Google Fonts — karakter geometris lembut, modern, sangat kuat pada bobot *Medium 500*).
* **Alternatif / Fallback:** `'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.
* **Karakteristik:** Heading menggunakan bobot **Medium (`500`)**, bukan *Bold (`700`)*, dengan *letter-spacing* rapat (`-0.02em` hingga `-0.03em`) untuk kesan editorial medis yang tenang.

### Tabel Skala Tipografi

| Peran Teks | Desktop (`>= 1024px`) | Mobile (`< 768px`) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Watermark** | `160px–220px` (estimasi, `clamp(88px, 14vw, 220px)`) | `64px–80px` (estimasi) | `600` | `0.90` | `-0.04em` |
| **H1 (Hero Title)** | `56px` (estimasi) | `32px` (estimasi) | `500` | `1.08` | `-0.03em` |
| **H2 (Section Title)** | `40px` (estimasi) | `26px` (estimasi) | `500` | `1.15` | `-0.025em` |
| **H3 (Card / Feature Title)** | `20px` (estimasi) | `17px` (estimasi) | `500` | `1.25` | `-0.015em` |
| **Stat Number (Hero KPI)** | `36px` (estimasi) | `28px` (estimasi) | `500` | `1.05` | `-0.02em` |
| **Body Large (Hero Lead)** | `16px` (estimasi) | `14px` (estimasi) | `400` | `1.45` | `-0.005em` |
| **Body Default** | `15px` (estimasi) | `14px` (estimasi) | `400` | `1.50` | `0em` |
| **Body Small (Card Desc)** | `13px` (estimasi) | `12px` (estimasi) | `400` | `1.45` | `0em` |
| **Button / CTA Label** | `14px` (estimasi) | `14px` (estimasi) | `500` | `1.00` | `-0.01em` |
| **Nav Link** | `13px` (estimasi) | `16px` (menu drawer) | `400` / `500` | `1.20` | `0em` |
| **Micro Badge / Label** | `12px` (estimasi) | `11px` (estimasi) | `500` | `1.20` | `0.01em` |

---

## 4. Spacing, Grid, Container, dan Breakpoint

### Skala Spacing (Base `4px` / `8px`)

* `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px` (estimasi).
* **Celah Antar Section (Page Gap):** `12px` pada desktop, `8px` pada mobile (estimasi) — menciptakan garis pemisah putih bersih di antara kontainer bersudut membulat.
* **Padding Internal Section:**
  * Desktop: `64px` atas/bawah (`80px` pada Section Teknologi), `48px` kiri/kanan (estimasi).
  * Mobile: `40px` atas/bawah, `20px` kiri/kanan (estimasi).

### Container & Grid System

| Breakpoint | Lebar Layar | Max Container | Margin Luar Halaman | Jumlah Kolom | Gutter |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop Wide** | `>= 1440px` | `1360px` (estimasi) | `40px` (estimasi) | `12` kolom | `24px` |
| **Desktop Standard** | `1024px – 1439px` | `100%` (max `1280px`) | `24px` (estimasi) | `12` kolom | `20px` |
| **Tablet** | `768px – 1023px` | `100%` | `20px` (estimasi) | `8` kolom | `16px` |
| **Mobile** | `<= 767px` (acuan `375px–390px`) | `100%` | `12px` (estimasi) | `4` kolom | `12px` |

---

## 5. Radius, Shadow, dan Efek Visual

### Border Radius

* **Kontainer Section:** `32px` (desktop), `24px` (mobile).
* **Kartu Foto Layanan (Carousel):** `24px` (estimasi — terlihat sedikit lebih membulat dibanding kartu teks standar).
* **Kartu Konten Standar (Restorasi Total):** `16px`.
* **Bar CTA Gelap Melayang:** `9999px` (pill penuh pada desktop), `24px` (mobile, karena bertumpuk vertikal).
* **Tombol CTA, Badge, Pill Label, Nav Mobile:** `9999px` (pill).
* **Tombol Ikon Bulat (Telepon, Panah, Menu):** `50%`.

### Shadow & Elevasi

Gaya desain menghindari bayangan pekat. Elevasi dibentuk lewat kontras permukaan dan bayangan sangat tipis:

* **Card Subtle Shadow:** `0 4px 20px rgba(30, 30, 30, 0.04)` (estimasi).
* **Floating Glass Badge Shadow:** `0 8px 24px rgba(30, 30, 30, 0.08)` (estimasi).
* **Floating Dark CTA Bar Shadow:** `0 12px 32px rgba(30, 30, 30, 0.16)` (estimasi).
* **CTA Button Hover Shadow:** `0 6px 20px rgba(196, 234, 111, 0.45)` (estimasi).

### Efek Khusus

1. **Glow Lime Radial (Section Teknologi & Aksen Ikon):**
   * Lapisan radial lembut di belakang model 3D implan:
   * `background: radial-gradient(circle, rgba(196, 234, 111, 0.55) 0%, rgba(196, 234, 111, 0.22) 42%, rgba(196, 234, 111, 0) 72%);` (estimasi).
   * Dipadukan `filter: blur(28px)` (estimasi) agar transisi ke latar putih benar-benar halus tanpa batas lingkaran yang keras.
2. **Lingkaran Konsentris (Section Teknologi):**
   * 3–4 lingkaran tipis berpusat tepat di tengah model 3D (`diameter: 360px, 520px, 680px, 840px` (estimasi) pada desktop).
   * Garis `1px solid rgba(30, 30, 30, 0.05)` (estimasi), tanpa isi (*transparent fill*).
3. **Glassmorphism (Badge Hero & Label Kartu Foto):**
   * **Varian Terang (Hero Badge):** `background: rgba(255, 255, 255, 0.36); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.48);` (estimasi).
   * **Varian Gelap (Label Kartu Foto Layanan):** `background: rgba(24, 24, 24, 0.56); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.14);` (estimasi).

---

## 6. Komponen dan State Interaksi

### 6.1 Tombol Primer (Primary Lime Pill CTA)

Contoh teks: `Buat Janji Temu +` atau `Dapatkan Konsultasi +`.

* **Dimensi:** Tinggi `48px` (desktop), `52px` (mobile full-width), padding horizontal `24px`, radius `9999px`, ikon `+` (`14px`) berjarak `10px` di kanan teks (estimasi).

| State | Latar | Teks & Ikon | Border / Outline | Transform / Efek |
| :--- | :--- | :--- | :--- | :--- |
| **Default** | `#C4EA6F` | `#1E1E1E` | `none` | `none` |
| **Hover** | `#B4DE5A` (estimasi) | `#1E1E1E` | `none` | `translateY(-1px)`, shadow glow lime halus |
| **Focus (Keyboard)** | `#C4EA6F` | `#1E1E1E` | `2px solid #1E1E1E`, `outline-offset: 3px` | Menjaga aksesibilitas navigasi keyboard |
| **Disabled** | `#E2E8D5` (estimasi) | `#8A8A8A` | `none` | `cursor: not-allowed`, `opacity: 0.7` |

### 6.2 Tombol Sekunder / Glass Pill (Navbar CTA)

Contoh teks: `Buat Janji +` pada navbar desktop.

* **Dimensi:** Tinggi `38px`, padding horizontal `16px`, radius `9999px` (estimasi).

| State | Latar | Teks & Ikon | Border / Outline | Transform / Efek |
| :--- | :--- | :--- | :--- | :--- |
| **Default** | `rgba(255, 255, 255, 0.25)` | `#1E1E1E` | `1px solid rgba(255, 255, 255, 0.45)` | `backdrop-filter: blur(10px)` |
| **Hover** | `rgba(255, 255, 255, 0.55)` | `#1E1E1E` | `1px solid rgba(255, 255, 255, 0.8)` | Transisi halus `200ms` |
| **Focus** | `rgba(255, 255, 255, 0.45)` | `#1E1E1E` | `2px solid #1E1E1E`, `outline-offset: 2px` | `none` |
| **Disabled** | `rgba(255, 255, 255, 0.15)` | `rgba(30, 30, 30, 0.4)` | `1px solid rgba(255, 255, 255, 0.2)` | `cursor: not-allowed` |

### 6.3 Tombol Ikon Bulat (Telepon & Panah Carousel)

* **Dimensi:** `38px × 38px` (navbar telepon) dan `36px × 36px` (panah `←` / `→` carousel layanan) (estimasi).

| State | Latar | Ikon | Border / Outline | Transform / Efek |
| :--- | :--- | :--- | :--- | :--- |
| **Default** | `#C4EA6F` | `#1E1E1E` | `none` | `none` |
| **Hover** | `#B4DE5A` | `#1E1E1E` | `none` | `scale(1.06)` |
| **Focus** | `#C4EA6F` | `#1E1E1E` | `2px solid #1E1E1E`, `outline-offset: 2px` | `none` |
| **Disabled** | `#E4E4E4` | `#A3A3A3` | `none` | `cursor: not-allowed` (saat di ujung carousel non-loop) |

### 6.4 Badge Kategori & Floating Glass Badge

* **Badge Kategori (Section Eyebrow):** Latar `#E4E4E4` (estimasi), teks `#666666`, padding `6px 12px`, radius `9999px`, ukuran teks `12px`. Bersifat non-interaktif.
* **Floating Glass Badge (Hero Desktop):** Latar *Glass Light*, padding `10px 16px 10px 10px`, radius `9999px`, dilengkapi lingkaran ikon `36px` di kiri dengan aksen lime lembut dan 2 baris teks `#1E1E1E` (`12px`, *medium*).

### 6.5 Kartu Foto Layanan (Carousel Card)

* **Dimensi Desktop:** Lebar `280px–310px`, tinggi `340px–370px`, radius `24px`, `overflow: hidden` (estimasi).
* **Isi:** Foto/visual 3D penuh di latar; bar *Glass Dark* di bagian atas (`margin: 12px`, `padding: 12px 14px`, `radius: 16px`) berisi judul putih, subjudul 1 baris, dan tombol bulat putih `36px` berisi ikon panah `#1E1E1E`.
* **State:**
  * **Default:** Posisi dan rotasi mengikuti lengkungan carousel.
  * **Hover:** Foto di dalam kartu membesar halus (`scale(1.04)`), tombol bulat putih berubah menjadi `#C4EA6F`, ikon panah bergeser `2px` ke kanan/atas.
  * **Focus:** `outline: 2px solid #1E1E1E; outline-offset: 4px`.
  * **Disabled:** Tidak berlaku (seluruh kartu adalah tautan detail layanan).

### 6.6 Tautan Aksi Teks (`Selengkapnya +` pada Section Teknologi)

* **Default:** Teks `#1E1E1E` (`13px`, *medium*) + ikon `+` `12px`.
* **Hover:** Garis bawah halus muncul, ikon `+` berputar `90deg` atau berubah warna latar lingkaran kecil lime.
* **Focus:** `outline: 2px solid #1E1E1E; outline-offset: 3px; border-radius: 4px`.
* **Disabled:** `opacity: 0.4; pointer-events: none`.

### 6.7 Bar CTA Gelap Melayang (Section Restorasi Total)

* **Desktop:** Pill gelap `#1E1E1E`, tinggi `68px`, padding `10px 10px 10px 14px`, radius `9999px`, *max-width* `540px` (estimasi). Berisi ikon 3D/ilustrasi kecil `44px` di kiri, teks ajakan 2 baris `#FFFFFF` di tengah, dan tombol Primer Lime di kanan.
* **Mobile:** Kontainer gelap `#1E1E1E`, radius `24px`, padding `16px`, lebar `100%`, menumpuk baris ikon + teks di atas tombol Primer Lime *full-width*.

---

## 7. Layout Tiap Section (Desktop & Mobile)

### Section 1: Hero & Navbar

* **Desktop (`>= 1024px`):**
  * Kontainer membulat `32px`, tinggi minimum `680px–740px` (estimasi), latar gradasi linear/radial `#BDBDBD` ke `#D6D6D6`.
  * **Navbar Transparan (tinggi `72px`):** Kiri logo teks `[NAMA BRAND]`; tengah 6 menu (`Layanan ▾`, `Kasus`, `Tentang Kami`, `Ulasan`, `Artikel`, `Kontak`); kanan tombol glass `Buat Janji +` dan tombol bulat lime telepon.
  * **Grid 2 Kolom (52% kiri / 48% kanan):**
    * Kiri: Badge spesialisasi (`Klinik Bedah Mulut & Implan`), H1 dua warna (misal: `drg. [Nama Dokter]` abu terang + `Spesialis Implan` putih), deskripsi 2 baris (`Perawatan bedah mulut dan implan presisi dengan perencanaan digital menyeluruh`), tombol CTA lime `Buat Janji Temu +`, dan 2 statistik di bagian bawah (`20+` tahun pengalaman | `300+` prosedur per tahun) dipisah garis vertikal tipis `1px solid rgba(255,255,255,0.35)`.
    * Kanan: Potret dokter berjas putih hingga menyentuh tepi bawah kontainer Hero, didampingi 2 *floating glass badges* (kanan atas: `Mitra Resmi Implan Bersertifikat`; kiri bawah dekat lengan: `Ahli Restorasi Penuh & Implan Digital`).
* **Mobile (`< 768px`):**
  * **Navbar Melayang:** Bar pill putih `#FFFFFF` di bagian paling atas dalam Hero (`margin: 12px`, tinggi `48px`, radius `9999px`). Kiri: `[NAMA BRAND]` gelap; kanan: tombol bulat lime telepon + tombol bulat abu menu hamburger.
  * **Susunan Vertikal:** Badge spesialisasi → H1 dua warna → deskripsi singkat.
  * **Area Tengah (Asimetris):** 2 angka statistik (`20+`, `300+`) ditumpuk vertikal di sisi kiri, sementara foto dokter mengisi sisi kanan-bawah. *Floating glass badges* disembunyikan agar tidak menutupi wajah dokter.
  * **CTA Bawah:** Tombol lime `Buat Janji Temu +` selebar `100%` (dengan margin `16px`) melayang di bagian bawah menutupi tepi bawah foto dokter.

### Section 2: Layanan (Carousel Lengkungan)

* **Desktop (`>= 1024px`):**
  * Kontainer latar `#EFEFEF`, radius `32px`, `overflow: hidden`, padding atas `56px` dan bawah `64px` (estimasi).
  * **Header Tengah:** Badge `Layanan` → H2 2 baris (`Masalah gigi apa saja yang dapat kami tangani`) → sepasang tombol bulat lime (`←` `→`) berjarak `8px` tepat di bawah judul.
  * **Arched Card Carousel:** Menampilkan 5 kartu foto (2 kartu terluar terpotong di tepi kontainer sebagai petunjuk geser). Kartu tengah tegak (`rotate(0deg)`, `translateY(0)`), kartu di kiri/kanan langsung miring ringan (`-11deg` / `+11deg`, `translateY(24px)` (estimasi)), kartu terluar miring lebih dalam (`-22deg` / `+22deg`, `translateY(72px)` (estimasi)).
  * Contoh 5 layanan orisinal: *Perawatan Resesi Gusi*, *Pencabutan Gigi Presisi*, *Pemasangan Implan Gigi*, *Regenerasi Tulang Rahang*, *Estetika & Veneer Klinis*.
* **Mobile (`< 768px`):**
  * Kontainer `#EFEFEF`, radius `24px`. Header tetap rata tengah dengan tombol `←` `→`.
  * **Carousel:** Menampilkan 1 kartu utama tegak di tengah (`lebar ~74vw`) dengan tepi kartu kiri dan kanan yang miring mengintip (*peek*) di kedua sisi layar. Mendukung *touch swipe*.

### Section 3: Teknologi (Model 3D Implan & 4 Titik Penjelasan)

* **Desktop (`>= 1024px`):**
  * Kontainer latar `#FFFFFF`, padding vertikal `80px`, horizontal `48px` (estimasi).
  * **Header Kiri:** Badge `Teknologi` → H2 dua warna (`Implantasi untuk` warna `#1E1E1E` + `setiap kondisi klinis` warna `#8A8A8A`).
  * **Kanvas Tengah (Radial Layout, tinggi \~`580px` (estimasi)):**
    * Pusat: Model 3D rahang dan implan transparan (`lebar ~420px` (estimasi)) di atas *radial lime glow* dan 3–4 lingkaran konsentris tipis.
    * 4 Titik Penjelasan (*callouts*) ditempatkan di sekeliling model (kiri atas, kanan atas, kanan bawah, kiri bawah). Masing-masing terdiri dari titik indikator bulat (*ring dot* `#1E1E1E`), judul metode, deskripsi 2–3 baris (`#666666`), dan tautan `Selengkapnya +`.
    * Contoh 4 metode orisinal: *Implan Rahang Penuh*, *Implantasi Seketika*, *Implantasi Navigasi 3D*, *Implantasi Bertahap Klasik*.
* **Mobile (`< 768px`):**
  * Header rata kiri.
  * **Susunan Ringkas:** 2 titik penjelasan diletakkan di atas model 3D (format 2 kolom sejajar) dan 2 titik lainnya di bawah model 3D. Untuk menjaga kebersihan layar mobile, paragraf deskripsi disembunyikan dan hanya menampilkan titik indikator, judul, serta tautan `Selengkapnya +` (yang membuka *bottom sheet* / modal detail saat diketuk).

### Section 4: Restorasi Total

* **Desktop (`>= 1024px`):**
  * Kontainer latar `#EFEFEF`, radius `32px`, `overflow: hidden`, padding atas `56px`, bawah `40px` (estimasi).
  * **Header 2 Kolom:** Kiri H2 (`Kapan restorasi total menjadi solusi paling tepat`); kanan paragraf ringkas (`Solusi bagi pasien yang ingin beralih dari gigi tiruan lepasan dan mengembalikan fungsi kunyah secara menyeluruh`).
  * **Deretan Kartu Horizontal:** 4–5 kartu putih `#FFFFFF` (`radius: 16px`, `padding: 20px`, `lebar: 260px` (estimasi)) berjejer horizontal dengan dukungan geser. Contoh topik orisinal: *Kehilangan Seluruh Gigi*, *Sebagian Besar Gigi Rusak*, *Gigi Tersisa Tidak Dapat Dipertahankan*, *Ingin Waktu Perawatan Lebih Singkat*.
  * **Watermark Raksasa:** Teks ultra-besar (`[NAMA BRAND]` atau `RESTORASI`) berwarna putih transparan di belakang bagian bawah section.
  * **Bar CTA Gelap Melayang:** Ditempatkan rata tengah di bagian bawah, menumpuk di atas watermark raksasa.
* **Mobile (`< 768px`):**
  * Header bertumpuk vertikal (H2 lalu paragraf).
  * Deretan kartu menjadi *horizontal scroll-snap* (1 kartu penuh `~76vw` + kartu berikutnya mengintip di kanan).
  * Watermark raksasa tetap tampil di bawah kartu, diikuti Bar CTA Gelap versi bertumpuk vertikal (*full-width*) di bagian paling bawah.

### Section Tambahan — **Usulan** (Tidak Ada pada Referensi)

Karena gambar referensi berhenti pada Section Restorasi Total, berikut tiga section pelengkap yang disarankan untuk melengkapi alur konversi klinik gigi. Seluruhnya tetap memakai sistem blok membulat `32px`, warna `#FFFFFF`/`#EFEFEF`, dan aksen `#C4EA6F`:

1. **Testimoni & Studi Kasus Pasien (Usulan):**
   * Latar `#FFFFFF`. Header kiri dengan badge `Ulasan Pasien` dan H2 dua warna.
   * Grid 3 kolom (desktop) / swipe carousel (mobile) berisi kartu `#EFEFEF` (`radius: 16px`) dengan foto perbandingan/ilustrasi klinis (opsional), kutipan singkat pasien, nama inisial + jenis perawatan, dan rating bintang aksen lime/gelap.
2. **FAQ / Pertanyaan Umum (Usulan):**
   * Latar `#EFEFEF`, radius `32px`. Layout 2 kolom desktop (kiri judul + ajakan konsultasi, kanan daftar *accordion* putih `radius: 16px` dengan ikon `+` yang berubah menjadi `×` saat terbuka). Mobile bertumpuk vertikal.
3. **Footer (Usulan):**
   * Kontainer gelap `#1E1E1E`, radius `32px` (selaras dengan Bar CTA Gelap).
   * Berisi logo `[NAMA BRAND]` putih, alamat klinik, jam operasional, nomor telepon & WhatsApp (tombol pill lime), tautan navigasi ringkas, informasi izin praktik medis, serta tautan Kebijakan Privasi.

---

## 8. Ikon, Gambar, dan Animasi

### Gaya Ikon

* **Set Rekomendasi:** Lucide Icons atau Phosphor Icons (*Regular/Light*, `stroke-width: 1.5px–1.75px`).
* **Ukuran Standar:** `14px` (ikon `+` pada tombol), `16px–18px` (panah, telepon, menu), `20px` (ikon di dalam *floating badge*).
* **Titik Indikator Teknologi:** Lingkaran ganda (*bullseye*) `10px` dengan tepi `2px solid #1E1E1E` dan inti `#FFFFFF` atau `#C4EA6F`.

### Panduan Gambar & Aset Visual

* **Potret Dokter (Hero):** Foto studio profesional beresolusi tinggi (PNG transparan/cutout), pencahayaan netral lembut (*softbox* merata), jas medis putih bersih, menghadap kamera dengan postur ramah dan percaya diri.
* **Foto Layanan (Carousel):** Rasio potret `4:5` (estimasi), perpaduan fotografi klinis bersih (ruang tindakan steril, senyum sehat) dan render 3D medis bernuansa putih-hijau lime agar selaras dengan identitas merek. Hindari foto medis berdarah atau terlalu grafis.
* **Model 3D Implan (Teknologi):** Render 3D transparan/semi-translusen berformat WebP/PNG resolusi 2x (atau model interaktif ringan `.glb` / spline jika anggaran performa mengizinkan) dengan latar belakang transparan penuh.

### Animasi & Mikro-Interaksi

Semua animasi wajib menghormati `prefers-reduced-motion: reduce`.

| Elemen / Aksi | Jenis Animasi | Durasi | Easing |
| :--- | :--- | :--- | :--- |
| **Hover Tombol & Tautan** | Transisi warna latar, bayangan, `translateY(-1px)` | `200ms` (estimasi) | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| **Geser Carousel Layanan** | Translasi X/Y + interpolasi sudut rotasi kartu | `500ms` (estimasi) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Hover Kartu Foto Layanan** | Zoom halus foto `scale(1.04)` + tombol panah ke lime | `350ms` (estimasi) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Reveal Section saat Scroll** | `opacity: 0 → 1`, `translateY(24px → 0)` | `600ms` (estimasi) | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Floating Badge Hero & 3D Implan** | Melayang vertikal sangat pelan (`±6px`) | `4000ms` (estimasi, loop) | `ease-in-out` |
| **Glow Lime Teknologi** | Denyut lembut (*breathing opacity* `0.45 ↔ 0.65`) | `3600ms` (estimasi, loop) | `ease-in-out` |
| **Accordion FAQ (Usulan)** | Ekspansi tinggi konten + rotasi ikon `+` `45deg` | `280ms` (estimasi) | `cubic-bezier(0.4, 0, 0.2, 1)` |

---

## 9. Design Token (CSS Variables)

```css
:root {
  /* === Colors: Brand & Accent === */
  --color-accent-lime: #C4EA6F;
  --color-accent-lime-hover: #B4DE5A;   /* estimasi */
  --color-accent-lime-active: #A3CF47;  /* estimasi */
  --color-accent-lime-disabled: #E2E8D5;/* estimasi */

  /* === Colors: Neutral & Text === */
  --color-text-primary: #1E1E1E;
  --color-text-secondary: #8A8A8A;
  --color-text-secondary-accessible: #666666; /* estimasi (WCAG AA body) */
  --color-text-inverse: #FFFFFF;
  --color-text-hero-muted: rgba(255, 255, 255, 0.72); /* estimasi */

  /* === Colors: Surfaces === */
  --color-bg-page: #FFFFFF;
  --color-bg-section: #EFEFEF;
  --color-bg-card: #FFFFFF;
  --color-bg-chip: #E4E4E4;             /* estimasi */
  --color-bg-dark: #1E1E1E;
  --color-hero-grad-start: #BDBDBD;
  --color-hero-grad-end: #D6D6D6;

  /* === Colors: Glass & Borders === */
  --color-glass-light-bg: rgba(255, 255, 255, 0.36);     /* estimasi */
  --color-glass-light-border: rgba(255, 255, 255, 0.48); /* estimasi */
  --color-glass-dark-bg: rgba(24, 24, 24, 0.56);         /* estimasi */
  --color-glass-dark-border: rgba(255, 255, 255, 0.14);  /* estimasi */
  --color-border-subtle: rgba(30, 30, 30, 0.08);         /* estimasi */
  --color-ring-concentric: rgba(30, 30, 30, 0.05);       /* estimasi */
  --color-watermark: rgba(255, 255, 255, 0.75);          /* estimasi */

  /* === Typography === */
  --font-sans: 'Onest', 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;

  --text-h1-desktop: 56px;              /* estimasi */
  --text-h1-mobile: 32px;               /* estimasi */
  --text-h2-desktop: 40px;              /* estimasi */
  --text-h2-mobile: 26px;               /* estimasi */
  --text-h3-desktop: 20px;              /* estimasi */
  --text-h3-mobile: 17px;               /* estimasi */
  --text-body-lg: 16px;                 /* estimasi */
  --text-body: 15px;                    /* estimasi */
  --text-body-sm: 13px;                 /* estimasi */
  --text-badge: 12px;                   /* estimasi */

  --tracking-tight: -0.03em;
  --tracking-heading: -0.025em;
  --tracking-normal: 0em;

  /* === Spacing & Layout === */
  --container-max: 1360px;              /* estimasi */
  --section-gap-desktop: 12px;          /* estimasi */
  --section-gap-mobile: 8px;            /* estimasi */
  --section-pad-y-desktop: 64px;        /* estimasi */
  --section-pad-x-desktop: 48px;        /* estimasi */
  --section-pad-y-mobile: 40px;         /* estimasi */
  --section-pad-x-mobile: 20px;         /* estimasi */

  /* === Border Radius === */
  --radius-section-desktop: 32px;
  --radius-section-mobile: 24px;        /* estimasi */
  --radius-card-photo: 24px;            /* estimasi */
  --radius-card: 16px;
  --radius-pill: 9999px;

  /* === Shadows & Effects === */
  --shadow-card: 0 4px 20px rgba(30, 30, 30, 0.04);           /* estimasi */
  --shadow-badge: 0 8px 24px rgba(30, 30, 30, 0.08);          /* estimasi */
  --shadow-cta-bar: 0 12px 32px rgba(30, 30, 30, 0.16);       /* estimasi */
  --shadow-lime-hover: 0 6px 20px rgba(196, 234, 111, 0.45);  /* estimasi */
  --blur-glass: 12px;                                         /* estimasi */
  --glow-lime-radial: radial-gradient(
    circle,
    rgba(196, 234, 111, 0.55) 0%,
    rgba(196, 234, 111, 0.22) 42%,
    rgba(196, 234, 111, 0) 72%
  );                                                          /* estimasi */

  /* === Motion === */
  --duration-fast: 200ms;               /* estimasi */
  --duration-base: 350ms;               /* estimasi */
  --duration-slow: 500ms;               /* estimasi */
  --ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-subtle: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

---

## 10. Do & Don't

| Aspek | Do (Lakukan) | Don't (Hindari) |
| :--- | :--- | :--- |
| **Warna Aksen** | Gunakan `#C4EA6F` secara selektif hanya untuk CTA utama, tombol navigasi, angka KPI, dan *glow* 3D, selalu dengan teks gelap `#1E1E1E`. | Jangan menggunakan teks putih di atas `#C4EA6F`, dan jangan menambahkan warna aksen kedua (seperti biru medis standar atau toska) yang merusak kesan monokromatik. |
| **Tipografi** | Pertahankan bobot *Medium (`500`)* dengan *letter-spacing* rapat pada H1/H2, dan terapkan efek dua warna hanya pada satu frasa kunci. | Jangan memakai *Extra Bold (`800`)*, huruf kapital semua (*ALL CAPS*) pada judul panjang, atau mencampur lebih dari satu keluarga font. |
| **Kontainer & Ruang** | Pertahankan sudut membulat `32px` antar-section dengan celah putih konsisten dan ruang kosong yang lega di sekeliling model 3D. | Jangan menempelkan garis tepi (*border*) gelap tebal di sekeliling section atau memenuhi ruang kosong di Section Teknologi dengan kotak/kartu berlatar penuh. |
| **Fotografi & 3D** | Gunakan foto dokter dengan pencahayaan studio netral yang menyatu dengan gradasi abu Hero, serta visual klinis yang bersih dan estetis. | Jangan memakai foto stok dengan latar biru/kuning mencolok, foto prosedur medis yang tampak menakutkan, atau gambar beresolusi rendah. |
| **Efek Glassmorphism** | Terapkan *backdrop blur* halus hanya pada *floating badge* Hero dan bar label di atas foto kartu layanan. | Jangan menggunakan *glassmorphism* di atas latar polos `#FFFFFF` atau `#EFEFEF` (efek buram tidak terlihat dan justru membuat UI tampak kotor). |
| **Adaptasi Mobile** | Sembunyikan elemen dekoratif berlebih di Hero mobile dan ringkas 4 titik teknologi menjadi tautan yang membuka detail agar layar tetap lapang. | Jangan memaksakan 2 *floating badge* Hero dan 4 paragraf panjang teknologi tampil bersamaan di layar `375px` hingga saling menumpuk. |
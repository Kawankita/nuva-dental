# Product Requirements Document (PRD) — Landing Page Nuva Dental

**Nama Brand:** Nuva Dental *(tagline: Klinik Bedah Mulut & Implan Digital)*\
**Dokumen Terkait:** `desain.md`, `arsitektur.md`, `agent.md`\
**Bahasa Konten:** Bahasa Indonesia

---

## 1. Ringkasan Produk & Tujuan Bisnis

### Visi Produk

Membangun landing page modern bergaya *soft medical premium* untuk **Nuva Dental** yang memposisikan klinik sebagai pusat bedah mulut, implantologi digital, dan restorasi gigi menyeluruh yang presisi, nyaman, dan transparan.

### Masalah yang Diselesaikan

* Calon pasien implan dan restorasi gigi sering merasa cemas terhadap prosedur bedah mulut dan ragu memilih klinik karena informasi medis di situs konvensional terlalu kaku, berantakan, atau menakutkan.
* Situs klinik gigi umum sering membanjiri pengunjung dengan terlalu banyak tombol dan warna sehingga menghambat keputusan untuk segera menjadwalkan konsultasi.

### Tujuan Bisnis Utama

1. **Meningkatkan Konversi Konsultasi:** Mengarahkan pengunjung secara jelas ke satu aksi utama — menjadwalkan konsultasi melalui formulir booking cepat atau kontak langsung telepon/WhatsApp.
2. **Membangun Kredibilitas Medis:** Menonjolkan keahlian dokter spesialis, metrik pengalaman klinis, dan visualisasi teknologi implan 3D secara tenang dan terpercaya.
3. **Pengalaman Optimal di Mobile:** Memastikan pengunjung dari perangkat seluler (mayoritas trafik lokal) dapat membaca informasi inti dan menekan tombol CTA dengan satu tangan tanpa elemen yang saling menumpuk.

---

## 2. Target Audiens & Persona

| Persona | Profil Singkat | Kebutuhan Utama | Keraguan Umum |
| :--- | :--- | :--- | :--- |
| **Pasien Restorasi Total** | Usia 45–65 tahun (atau keluarga yang mencarikan untuk orang tua), mengalami kehilangan banyak/seluruh gigi atau tidak nyaman dengan gigi tiruan lepasan. | Solusi permanen yang nyaman dipakai makan dan bicara, waktu pemulihan jelas, dokter berpengalaman. | Takut nyeri operasi, khawatir prosedur terlalu lama, bingung apakah kondisi tulangnya cocok. |
| **Pasien Implan & Bedah Presisi** | Usia 28–50 tahun, profesional aktif dengan 1–2 gigi hilang, resesi gusi, atau butuh pencabutan/bedah mulut berisiko rendah. | Penanganan minim invasif berbasis perencanaan 3D, hasil estetis alami, jadwal fleksibel. | Takut hasil tidak natural, biaya tidak jelas, atau klinik kurang steril. |

---

## 3. Ruang Lingkup Fitur

### Fase 1 — Inti (Sesuai Struktur Referensi)

1. **Navbar Adaptif:** Transparan di atas Hero pada desktop; bar pill putih melayang pada mobile dengan akses cepat telepon dan menu drawer.
2. **Section 1 — Hero:** Label spesialisasi, judul dokter/klinik dua warna, deskripsi singkat, CTA primer lime, 2 metrik pengalaman, potret dokter studio, dan 2 *floating glass badges* (khusus desktop).
3. **Section 2 — Layanan (Arched Carousel):** Header tengah, navigasi panah kiri/kanan, dan carousel kartu foto melengkung dengan label *glassmorphism* gelap serta tombol detail pada tiap kartu.
4. **Section 3 — Teknologi (3D Showcase):** Visual 3D rahang & implan dengan *radial lime glow* dan lingkaran konsentris, dikelilingi 4 titik penjelasan metode implantasi dengan tautan `Selengkapnya +` yang membuka modal/drawer detail.
5. **Section 4 — Restorasi Total:** Header 2 kolom, deretan kartu horizontal skenario klinis, watermark raksasa `NUVA DENTAL`, dan bar CTA gelap melayang.
6. **Modal / Drawer Booking Konsultasi:** Formulir ringkas yang terbuka dari setiap tombol CTA (`Buat Janji Temu +`, `Buat Janji +`, `Dapatkan Konsultasi +`).

### Fase 2 — Tambahan (Usulan)

Section berikut ditandai sebagai **Usulan** pada `desain.md` karena tidak tercantum di gambar referensi, namun direkomendasikan sebelum peluncuran penuh:

* **Section 5 — Testimoni & Studi Kasus Pasien (Usulan)**
* **Section 6 — FAQ / Pertanyaan Umum (Usulan)**
* **Section 7 — Footer Gelap Informatif (Usulan)**

---

## 4. Spesifikasi Fungsional per Section

### 4.1 Navbar & Navigasi

* **Desktop:** Menampilkan logo teks `Nuva Dental` di kiri, 6 tautan navigasi di tengah (`Layanan`, `Kasus`, `Tentang Kami`, `Ulasan`, `Artikel`, `Kontak`), serta tombol glass `Buat Janji +` dan tombol bulat lime telepon di kanan.
* **Mobile:** Bar pill putih melayang berisi logo `Nuva Dental`, tombol telepon lime, dan tombol menu hamburger yang membuka *slide-over menu drawer* dengan daftar navigasi + tombol CTA penuh.
* **Perilaku Klik:** Tautan navigasi menggulir halus (*smooth scroll*) ke section terkait; tombol telepon memicu `tel:[NOMOR_TELEPON]`; tombol `Buat Janji +` membuka Modal Booking.

### 4.2 Section Hero

* Menampilkan spesialisasi (`Klinik Bedah Mulut & Implan Digital`), nama dokter/klinik dua warna (`drg. [Nama Dokter]` + `Spesialis Bedah Mulut`), deskripsi singkat 2 baris, tombol CTA `Buat Janji Temu +`, dan 2 angka statistik (`[XX]+` tahun pengalaman, `[XXX]+` prosedur per tahun).
* Pada desktop, 2 *floating glass badges* menampilkan kredensial klinis (misal: sertifikasi sistem implan resmi dan keahlian restorasi penuh). Pada mobile, badge ini disembunyikan untuk menjaga ruang pandang foto dokter.

### 4.3 Section Layanan (Carousel Lengkungan)

* Menampilkan minimal 5 kartu layanan utama:
  1. Perawatan Resesi Gusi
  2. Pencabutan Gigi Presisi
  3. Pemasangan Implan Gigi
  4. Regenerasi Tulang Rahang
  5. Estetika & Restorasi Klinis
* **Interaksi:** Pengguna dapat menggeser kartu via tombol panah `←` / `→` (desktop & mobile) atau gestur *swipe* (mobile/touchpad). Kartu di tengah selalu tegak (`0deg`), sementara kartu kiri/kanan berotasi membentuk lengkungan halus.
* Mengklik kartu atau tombol panah di pojok kanan atas kartu membuka **Drawer/Modal Detail Layanan** berisi ringkasan prosedur, indikasi, estimasi durasi, dan tombol langsung `Konsultasikan Layanan Ini +`.

### 4.4 Section Teknologi (Model 3D & 4 Titik Penjelasan)

* Menampilkan model 3D rahang & implan di tengah dengan 4 metode utama di sekelilingnya:
  1. **Implan Rahang Penuh** — Restorasi seluruh lengkung gigi dengan jumlah implan optimal untuk menggantikan gigi tiruan lepasan.
  2. **Implantasi Seketika** — Pemasangan implan segera setelah pencabutan gigi guna mempersingkat jumlah tindakan.
  3. **Implantasi Navigasi 3D** — Perencanaan posisi implan secara digital sebelum tindakan untuk akurasi maksimal.
  4. **Implantasi Bertahap Klasik** — Prosedur dua tahap standar dengan fase penyatuan tulang sebelum pemasangan mahkota.
* **Interaksi:** Pada desktop, deskripsi tampil langsung dan tombol `Selengkapnya +` membuka modal penjelasan mendalam. Pada mobile, hanya judul dan `Selengkapnya +` yang tampil di layar utama; mengetuknya membuka *bottom sheet* agar tata letak tetap lega.

### 4.5 Section Restorasi Total

* Menampilkan 4–5 kartu putih kondisi pasien yang cocok untuk restorasi total (kehilangan seluruh gigi, sebagian besar gigi rusak, gigi tersisa tidak dapat dipertahankan, kebutuhan durasi perawatan lebih ringkas).
* Pada layar sempit/mobile, kartu dapat digeser horizontal dengan *scroll-snap*.
* Bar CTA gelap melayang di bagian bawah berisi pesan ajakan (`Cari tahu apakah restorasi total cocok untuk kondisi Anda`) dan tombol `Dapatkan Konsultasi +` yang membuka Modal Booking dengan pilihan layanan otomatis terisi *Restorasi Total*.

### 4.6 Modal Booking Konsultasi

* **Field Wajib:** Nama Lengkap, Nomor WhatsApp (format Indonesia), Pilihan Keluhan/Layanan (dropdown yang otomatis terisi sesuai titik klik pengguna), Preferensi Waktu Hubungi (Pagi / Siang / Sore).
* **Field Opsional:** Catatan singkat kondisi gigi.
* **Validasi & Konfirmasi:** Validasi *real-time* sebelum kirim. Setelah berhasil, tampilkan pesan konfirmasi dengan opsi tombol langsung lanjut ke WhatsApp resmi klinik (`wa.me`) membawa ringkasan data yang sudah diisi.

---

## 5. Alur Pengguna Utama (*User Flow*)

1. **Masuk ke Halaman (Landing):** Pengunjung melihat Hero, menangkap spesialisasi klinik, kredensial dokter, dan tombol CTA lime.
2. **Eksplorasi Layanan & Teknologi:** Pengunjung menggulir ke Section Layanan (menggeser carousel lengkungan) dan Section Teknologi (membaca 4 metode implan / membuka detail `Selengkapnya +`).
3. **Validasi Kecocokan:** Di Section Restorasi Total, pengunjung mencocokkan kondisi giginya pada deretan kartu horizontal.
4. **Konversi (Booking):** Pengunjung menekan `Buat Janji Temu +` atau `Dapatkan Konsultasi +` → Modal Booking terbuka → Mengisi data → Mengirim permintaan → Menerima konfirmasi & opsi chat WhatsApp langsung.

---

## 6. Kebutuhan Non-Fungsional

| Kategori | Target / Standar |
| :--- | :--- |
| **Performa (Core Web Vitals)** | LCP `<= 2.5s`, CLS `<= 0.1`, INP `<= 200ms` pada jaringan 4G standar. |
| **Aksesibilitas** | Kepatuhan WCAG 2.1 Level AA: kontras teks body `>= 4.5:1` (pakai `#666666` untuk body sekunder, `#1E1E1E` di atas `#C4EA6F`), navigasi keyboard penuh (`Tab`, `Enter`, `Esc` untuk tutup modal), dan dukungan `prefers-reduced-motion: reduce`. |
| **SEO & Keterindeksan** | Struktur heading semantik (`H1` tunggal), meta title/description Bahasa Indonesia, Open Graph image, dan Schema.org `Dentist` / `MedicalClinic`. |
| **Responsivitas** | Tampilan presisi di rentang `360px` (mobile kecil) hingga `1440px+` (desktop lebar) tanpa *horizontal overflow* halaman. |
| **Keamanan & Privasi** | Transmisi form via HTTPS, sanitasi input di sisi server, tidak menyimpan rekam medis sensitif di *localStorage*, dan tautan Kebijakan Privasi pada form booking. |

---

## 7. Metrik Keberhasilan & Pelacakan Event

| Event / KPI | Tujuan Pengukuran |
| :--- | :--- |
| `cta_booking_click` (atribut: `section_source`) | Mengetahui section mana (Hero, Navbar, Restorasi Total, Layanan) yang paling efektif mendorong klik CTA. |
| `booking_form_submit` | Rasio konversi utama pengunjung menjadi prospek konsultasi. |
| `phone_or_whatsapp_click` | Mengukur konversi kontak langsung dari tombol telepon lime dan konfirmasi WhatsApp. |
| `service_carousel_interact` | Mengukur keterlibatan pengguna pada kartu layanan melengkung. |
| `tech_callout_open` | Mengetahui metode implantasi mana yang paling diminati pengunjung. |

---

## 8. Daftar Data Nyata yang Perlu Disiapkan Klien

Sebelum rilis ke produksi, seluruh placeholder berikut wajib diganti dengan data resmi klinik:

* `[Nama Dokter]` & gelar spesialis resmi beserta nomor SIP/STR.
* Angka statistik aktual (`[XX]+` tahun pengalaman, `[XXX]+` prosedur per tahun) dan nama sertifikasi/mitra implan resmi.
* Foto studio potret dokter (cutout transparan), foto klinis layanan asli, dan aset 3D implan berlisensi.
* Alamat lengkap klinik, jam operasional, nomor telepon resmi, nomor WhatsApp admin, dan tautan Google Maps.
* Testimoni pasien asli yang telah disetujui untuk publikasi (jika Fase 2 diaktifkan).
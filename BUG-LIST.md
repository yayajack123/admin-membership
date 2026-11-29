# Daftar Bug dan Perbaikan

Daftar temuan awal untuk dilanjutkan pada pengecekan berikutnya.

## Web

**Lingkungan pengujian:** viewport 1440 × 719 CSS px.

### WEB-01 — Pisahkan kolom referensi dan keanggotaan

- **Status:** Belum dikerjakan
- **Halaman:** [Anggota](https://gb-nasdem.finitree.com/admin/anggota)
- **Kondisi saat ini:** Informasi referensi dan keanggotaan digabung dalam satu kolom dengan judul **“Direferensikan oleh / Keanggotaan”**.
- **Perubahan yang diharapkan:** Pisahkan informasi tersebut menjadi dua kolom: **“Direferensikan oleh”** dan **“Keanggotaan”**.
- **Elemen terkait:**

  ```css
  main#fi-main-content > div > div > div > div > div > div:nth-of-type(3) > div > div > div:nth-of-type(1) > div > div:nth-of-type(2) > table > thead > tr > th:nth-of-type(6)
  ```

### WEB-02 — Gunakan CKEditor untuk isi agenda

- **Status:** Belum dikerjakan
- **Halaman:** [Agenda Event](https://gb-nasdem.finitree.com/admin/agenda-event)
- **Kondisi saat ini:** Isi agenda ditampilkan sebagai teks biasa.
- **Perubahan yang diharapkan:** Gunakan CKEditor untuk pengisian isi agenda.
- **Elemen terkait:**

  ```css
  div#mountedActionSchema0\.body > div:nth-of-type(3) > div:nth-of-type(1)
  ```

## Mobile

### MOB-01 — Logo terpotong pada splash screen

- **Status:** Belum dikerjakan
- **Halaman:** Splash screen
- **Kondisi saat ini:** Logo terlihat terpotong saat splash screen ditampilkan.
- **Hasil yang diharapkan:** Logo tampil utuh dan proporsional.

### MOB-02 — Outline text button terlalu dekat dengan teks

- **Status:** Belum dikerjakan
- **Area:** General
- **Kondisi saat ini:** Jarak antara outline komponen text button dan teks terlalu sempit.
- **Hasil yang diharapkan:** Tambahkan jarak yang cukup agar teks dan outline terlihat rapi.

### MOB-03 — Loader terus tampil di menu KTA

- **Status:** Belum dikerjakan
- **Halaman:** KTA
- **Kondisi saat ini:** Loader terus tampil saat membuka menu KTA.
- **Hasil yang diharapkan:** Loader berhenti setelah proses pemuatan selesai dan konten KTA ditampilkan. Jika terjadi kegagalan, tampilkan pesan yang sesuai.

### MOB-04 — Jadikan light mode sebagai tema default

- **Status:** Belum dikerjakan
- **Area:** General
- **Kondisi saat ini:** Tema default perlu disesuaikan.
- **Perubahan yang diharapkan:** Gunakan light mode sebagai tema default.

### MOB-05 — Toggle dark mode tidak terlihat saat light mode aktif

- **Status:** Belum dikerjakan
- **Halaman:** Profile
- **Kondisi saat ini:** Toggle dark mode tidak terlihat ketika aplikasi menggunakan light mode.
- **Hasil yang diharapkan:** Toggle terlihat jelas dan tetap dapat digunakan pada light mode.

### MOB-06 — Gunakan toast setelah menyalin kode referral

- **Status:** Belum dikerjakan
- **Halaman:** Profile
- **Kondisi saat ini:** Aplikasi menggunakan alert setelah kode referral berhasil disalin.
- **Perubahan yang diharapkan:** Ganti alert dengan toast sebagai konfirmasi keberhasilan.

### MOB-07 — Sesuaikan field yang dapat diedit dengan Figma

- **Status:** Belum dikerjakan
- **Halaman:** Edit Data
- **Kondisi saat ini:** Pengaturan field data personal yang tidak dapat diedit perlu disesuaikan.
- **Hasil yang diharapkan:** Status dapat atau tidak dapat diedit pada setiap field mengikuti desain Figma.

### MOB-08 — Teks filter grafik anggota terlalu panjang

- **Status:** Belum dikerjakan
- **Halaman:** Grafik Anggota
- **Kondisi saat ini:** Teks pada filter grafik anggota perlu dibatasi dan ukuran filter perlu disesuaikan.
- **Perubahan yang diharapkan:** Batasi teks maksimal satu baris dengan ellipsis, serta sesuaikan ukuran filter menggunakan **huge content**.

### MOB-09 — Sesuaikan field wajib dengan Figma

- **Status:** Belum dikerjakan
- **Halaman:** Daftar — Step 1
- **Kondisi saat ini:** Pengaturan field wajib perlu disesuaikan.
- **Hasil yang diharapkan:** Penanda dan validasi field wajib mengikuti desain Figma.

### MOB-10 — Sesuaikan font weight pada label input dan tombol

- **Status:** Belum dikerjakan
- **Area:** General
- **Kondisi saat ini:** Font weight pada label input, text button, dan button perlu diperiksa kembali.
- **Hasil yang diharapkan:** Gunakan font weight **medium** pada label input, text button, dan button.

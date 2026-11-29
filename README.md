# Garda NasDem Hub

Project HTML, CSS, dan JavaScript yang berisi prototipe panel admin serta landing page untuk kebutuhan download APK Android Garda NasDem Hub. Keduanya dapat dibuka tanpa instalasi dependensi atau backend.

## Mulai menggunakan

| Halaman | File | Kegunaan |
| --- | --- | --- |
| Landing page download APK Android | `download.html` | Menampilkan tombol download, mockup aplikasi, dan panduan instalasi Android. |
| Panel admin | `index.html` | Membuka dashboard prototipe dan navigasi pengelolaan anggota. |

Buka file HTML langsung di browser. Untuk pengembangan melalui server lokal, jalankan dari direktori project:

```sh
python3 -m http.server 8000
```

Lalu buka [landing page download](http://localhost:8000/download.html) atau [panel admin](http://localhost:8000/).

Font memerlukan koneksi Google Fonts dan menggunakan font sistem jika tidak tersedia. Editor artikel admin menggunakan CKEditor 5 melalui CDN; jika tidak tersedia, kolom teks biasa tetap dapat digunakan.

## Landing page download APK Android

### Tujuan dan tampilan

`download.html` adalah landing page untuk distribusi APK Android secara manual selama aplikasi belum tersedia di Google Play dan App Store. Halaman berdiri sendiri, tanpa navigasi admin atau footer.

- Tombol **Download APK Android** menjadi tindakan utama.
- Tombol **Panduan instalasi** membuka modal berisi langkah download, izin instalasi, serta instal dan buka aplikasi.
- Dua mockup menampilkan halaman selamat datang dan beranda aplikasi.
- Desktop menggunakan dua kolom: informasi aplikasi di kiri dan mockup di kanan, dengan kedua tombol dalam satu baris.
- Mobile menggunakan pembagian area atas dan bawah masing-masing 50vh. Jika konten atas tidak muat, area bertambah tinggi dan seluruh halaman bergulir.
- Modal memiliki tombol tutup, dukungan Escape, dan transisi 200ms. Reduced motion menggunakan fade tanpa scale; pembukaan dan penutupan melalui keyboard berlangsung instan.

### Status tautan download

Saat ini tombol mengarah sementara ke [gardanasdemhub.id](https://gardanasdemhub.id/), sesuai kebutuhan tahap desain. Tujuan tersebut adalah situs web, belum merupakan tautan file APK. File APK belum disertakan dalam repository. Versi aplikasi, ukuran file, dan minimum Android belum dicantumkan karena belum dikonfirmasi.

Konfigurasi ada di `download.js`:

```js
const APK_URL = 'https://gardanasdemhub.id/';
```

Untuk integrasi developer:

1. Ganti `APK_URL` dengan URL APK yang sudah ditandatangani dan dipublikasikan, atau ambil nilainya dari sumber data dinamis.
2. Setelah URL tersedia, isi `href` pada `#download-apk` dan hapus `aria-disabled`.
3. Sesuaikan teks `#apk-status` agar menjelaskan file APK yang sebenarnya; teks saat ini masih menjelaskan tujuan sementara.
4. Jika URL belum tersedia atau gagal dimuat, pertahankan tombol tanpa `href`, gunakan `aria-disabled="true"`, dan tampilkan status yang sesuai.
5. Verifikasi unduhan dan instalasi dengan perangkat Android setelah APK tersedia.

Panduan instalasi mengacu pada [bantuan Android](https://support.google.com/android/answer/9457058) dan [dokumentasi distribusi Android](https://developer.android.com/studio/publish). Nama menu dan pembatasan instalasi mengikuti perangkat serta versi Android. Panduan tidak meminta pengguna menonaktifkan Play Protect.

### File landing page

| File / direktori | Isi |
| --- | --- |
| `download.html` | Struktur landing page dan modal panduan instalasi. |
| `download.css` | Layout responsif, gaya tombol, serta transisi modal. |
| `download.js` | Konfigurasi tujuan download dan interaksi modal. |
| `assets/download/app-welcome.png` | Mockup halaman selamat datang. |
| `assets/download/app-home.png` | Mockup beranda aplikasi. |
| `assets/download/motion/` | Token dan perilaku interaksi dari motion kit. |
| `assets/garda-nasdem-hub.png` | Logo aplikasi. |
| `outputs/download/` | Pratinjau dan catatan verifikasi; screenshot dapat mendahului perubahan terbaru. |

## Prototipe panel admin

### Struktur dan cakupan

Setiap menu memiliki file HTML sendiri, misalnya `statistik.html` dan `anggota.html`. Logika dan gaya bersama berada di `app.js`, `shop-dashboard.css`, `heroicons.js`, dan `kta.css`.

Navigasi mengikuti kelompok Ringkasan, Keanggotaan, Pengelolaan, Master Data, dan Pengaturan. Cakupan prototipe meliputi:

- Dashboard dan statistik dengan kartu status serta filter provinsi, kota, dan unit.
- Pengelolaan anggota, antrean perubahan jabatan, perpanjangan KTA, dan unit organisasi.
- Hierarki organisasi, informasi kode provinsi, dan detail SK dengan dokumen PDF contoh.
- Pratinjau KTA dua sisi mengikuti Figma dan pembuatan PDF melalui dialog cetak browser.
- Artikel, agenda, pengajuan artikel untuk simulasi kurasi dan publikasi, serta pratinjau gambar artikel.
- Data master wilayah dan jabatan, akun admin, serta pengaturan lokal.

### Data lokal dan peran demo

Semua nama, angka, dokumen, akun, dan tindakan pada panel admin adalah contoh. Perubahan tersimpan di browser; gunakan **Reset data contoh** di sidebar untuk mengembalikan data awal. Pratinjau artikel dapat menyimpan gambar maksimal 500 KB per gambar; kapasitas total mengikuti penyimpanan browser.

Gunakan **Peran demo** untuk berpindah antara Super Admin dan Admin Provinsi DKI Jakarta. Pilihan dipertahankan selama sesi browser. Super Admin melihat seluruh menu; tampilan Admin Provinsi dibatasi pada contoh cakupan DKI Jakarta serta artikel dan agenda yang dibuat dengan peran tersebut. Pembatasan ini hanya simulasi antarmuka, tanpa autentikasi atau otorisasi server. Pilihan wewenang organisasi juga belum menjadi kontrol akses produksi.

Akun dan password admin bersifat simulasi dan tidak dapat dipakai untuk login. Pengaturan tidak mengubah layanan resmi. Publikasi tidak mengirim notifikasi, dokumen SK tidak benar-benar diunggah, dan KTA maupun QR contoh bukan kartu resmi. Data master wilayah hanya mencakup wilayah contoh.

### Penomoran KTA contoh

Format nomor KTA lokal adalah `PP-YYYYMMDD-HHMMSS-NNN`:

| Bagian | Arti |
| --- | --- |
| `PP` | Kode provinsi 01–38 berdasarkan urutan abjad; daftarnya tersedia di Organisasi. |
| `YYYYMMDD-HHMMSS` | Waktu registrasi contoh. |
| `NNN` | Nomor urut pada detik yang sama. |

Nomor yang sudah diterbitkan dipertahankan. Waktu registrasi data bawaan adalah simulasi, dan penomoran belum menjamin keunikan lintas perangkat.

### Handover dan integrasi yang belum tersedia

Detail anggota menyediakan pilihan tingkat DPP/DPW/DPD serta flag izin pengusulan SK sebagai simulasi. Detail SK menyediakan tempat hasil pembacaan susunan pengurus; Organisasi menampilkan SK yang disetujui.

Pembacaan Excel, validasi KTA, pengisian SK digital, pembatasan pengajuan pada aplikasi anggota, sinkronisasi mobile, dokumen asli, notifikasi dan email, autentikasi, penghapusan akun, serta uji beban masih memerlukan integrasi produksi. Nomenklatur organisasi final masih menunggu keputusan.

Keputusan PM yang masih diperlukan:

| Referensi | Keputusan |
| --- | --- |
| K-02 | Tingkatan dan cakupan admin. |
| K-03 | Login. |
| K-04 | Aset resmi KTA. |
| K-05 / K-06 | Kewenangan dan menu agenda. |
| K-07 | Verifikasi perubahan data. |
| K-08 | Akses statistik. |
| K-09 / K-10 | Menu dan retensi penghapusan akun. |
| K-11 | Kolom referral dan jabatan. |

## Git dan Vercel

| Pengaturan | Nilai |
| --- | --- |
| Repository | [yayajack123/admin-membership](https://github.com/yayajack123/admin-membership) |
| Project Vercel | `admin-nasdem` |
| Team | `juliartarya06s-projects` |
| Framework | Other — halaman statis HTML, CSS, dan JavaScript. |
| Root directory | Direktori utama repository. |
| URL project | [admin-nasdem.vercel.app](https://admin-nasdem.vercel.app) |
| Path landing page APK | `/download.html` |

Project Vercel sudah terhubung ke repository GitHub ini. Perubahan yang di-commit dan di-push diproses melalui integrasi Git Vercel sesuai pengaturan branch dan akses project. Halaman root tetap membuka panel admin melalui `index.html`; landing page download diakses melalui `/download.html`. Deployment dapat meminta login Vercel sesuai pengaturan perlindungan project.

Direktori lokal juga sudah di-link melalui `.vercel/project.json`. Direktori `.vercel` diabaikan oleh Git melalui `.gitignore`; developer lain dapat membuat link lokal sendiri dengan:

```sh
vercel link --project admin-nasdem --scope juliartarya06s-projects
```

## Dokumen pendukung

| Dokumen | Kegunaan |
| --- | --- |
| [PRD_ADMIN.md](PRD_ADMIN.md) | Kebutuhan panel admin. |
| [CHECKLIST_PRD_ADMIN.md](CHECKLIST_PRD_ADMIN.md) | Checklist implementasi kebutuhan. |
| [HANDOVER_PENYESUAIAN_MOBILE_ADMIN.md](HANDOVER_PENYESUAIAN_MOBILE_ADMIN.md) | Catatan handover penyesuaian mobile dan admin. |
| [BUG-LIST.md](BUG-LIST.md) | Daftar masalah yang dicatat. |
| [AUDIT_DATA_CONTOH.md](AUDIT_DATA_CONTOH.md) | Audit penggunaan data contoh. |
| [design.md](design.md) | Referensi desain dan pola modal admin. |
| [KEBIJAKAN_PRIVASI.md](KEBIJAKAN_PRIVASI.md) | Dokumen kebijakan privasi. |
| [SYARAT_KETENTUAN.md](SYARAT_KETENTUAN.md) | Dokumen syarat dan ketentuan. |

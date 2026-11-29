# Checklist kesesuaian Admin terhadap PRD

Tanggal pemeriksaan: 12 November 2026. Acuan: [PRD_ADMIN.md](PRD_ADMIN.md).

Pemeriksaan mencakup file halaman, logika di [app.js](app.js), aset, dan keterangan [README.md](README.md). Ini audit implementasi prototipe lokal, bukan persetujuan kesiapan produksi. Tidak dilakukan pengujian visual atau klik menyeluruh di browser. Uji render memakai Node VM dengan DOM tiruan.

## Cara membaca

- `[x] Ada`: implementasi ditemukan untuk kebutuhan tersebut pada tingkat prototipe lokal.
- `[ ] Sebagian`: ada UI atau sebagian perilaku, tetapi hasil PRD belum lengkap.
- `[ ] Belum`: implementasi hasil yang diminta belum ditemukan.
- `[ ] Konfirmasi`: aturan PRD perlu diperjelas sebelum dapat dinilai penuh.

Centang tidak berarti fitur telah terintegrasi dengan backend atau aplikasi anggota. Batas lokal dijelaskan pada setiap bagian.

## Pemetaan halaman

| Menu PRD | Halaman implementasi | Hasil |
| --- | --- | --- |
| Dashboard | [index.html](index.html) | Ada |
| Database Anggota | [anggota.html](anggota.html) | Ada |
| KTA Management | [kta.html](kta.html) | Ada |
| Pengusulan SK | [sk.html](sk.html) | Ada |
| Article Management | [artikel.html](artikel.html) | Ada |
| Organization Management | [organisasi.html](organisasi.html) | Ada |
| Admin Management | [admin.html](admin.html) | Ada |
| Statistik | [statistik.html](statistik.html) | Ada |

Halaman tambahan: [verifikasi.html](verifikasi.html), [agenda.html](agenda.html), dan [hapus.html](hapus.html). Ketiganya tidak tercantum sebagai menu terpisah dalam PRD_ADMIN.md; keberadaannya bukan kekurangan. Ruang lingkupnya dapat dirujuk ke PRD lengkap.

## 1. Dashboard

Bukti: `dashboard()`, `filters()`, `provinceChart()`, `statusChart()`, dan `bars()` di app.js.

- [x] **Ada:** kartu total anggota.
- [x] **Ada:** kartu anggota aktif dan tidak aktif.
- [x] **Ada:** kartu menunggu persetujuan dan ditolak.
- [x] **Ada:** distribusi anggota per provinsi, kota/kabupaten, dan unit.
- [x] **Ada:** filter periode, provinsi, kota, unit, dan status menghitung ulang data tampilan.
- [ ] **Konfirmasi:** kartu “Anggota baru” menggunakan jumlah semua anggota setelah filter, sama dengan “Total anggota”. Tanpa filter periode, seluruh tanggal registrasi dihitung. Definisi periode anggota baru belum ditentukan dalam PRD_ADMIN.md.
- [ ] **Belum:** data berasal dari registrasi aplikasi anggota dan database bersama. Saat ini menggunakan seed dan localStorage.

## 2. Database Anggota dan verifikasi

Bukti: `memberPage()`, `memberDetail()`, `memberForm()`, `toolbar()`, `filtered()`, handler `kta-activate`, `member-status`, dan submit `member-form`.

- [x] **Ada:** tabel nama, nomor anggota, wilayah, kota/kabupaten, unit, status, dan tanggal registrasi.
- [x] **Ada:** pencarian serta filter provinsi, kota, unit, dan status.
- [x] **Ada:** detail anggota, termasuk identitas, organisasi, referral, jabatan, dan informasi verifikasi.
- [x] **Ada:** kolom “Direferensikan oleh” menampilkan kode referral pengajak.
- [x] **Ada:** kolom “Keanggotaan / Jabatan” terpisah dan mengambil data anggota pada baris tersebut.
- [x] **Ada:** edit data anggota disimpan secara lokal, termasuk pembaruan wilayah mengikuti unit organisasi yang dipilih.
- [x] **Ada:** admin demo dan super admin demo dapat menyetujui anggota menunggu melalui “Generate & aktifkan KTA”; `verifiedBy` dan `verifiedAt` diisi.
- [x] **Ada:** aksi tolak, aktifkan, dan nonaktifkan anggota mengubah status lokal.
- [ ] **Sebagian:** penolakan mengubah status, tetapi tidak menyimpan petugas dan tanggal keputusan penolakan. Informasi verifikasi saat ini dicatat pada persetujuan.
- [ ] **Sebagian:** fungsi `changeQueue()` dan handler `change-decision` tersedia untuk perubahan jabatan, tetapi `render()` tidak memanggil `changeQueue()`. Antrean tersebut belum muncul di halaman verifikasi. Keputusan perubahan juga belum mencatat petugas/tanggal verifikasi.
- [ ] **Sebagian:** hasil filter PRD mencakup periode; filter tanggal tersedia pada Dashboard/Statistik, tetapi toolbar Database Anggota belum menyediakan filter periode registrasi.
- [ ] **Belum:** menerima registrasi/perubahan profil dari aplikasi anggota dan mengirim hasil verifikasi kembali ke aplikasi tersebut.

## 3. KTA Management

Bukti: `memberPage(false,true)`, `ktaDetail()`, `ktaCards()`, `generateMemberNumber()`, handler `kta-activate`, `kta-generate`, `kta-download`, [kta.css](kta.css), dan aset `assets/kta/`.

- [x] **Ada:** daftar KTA dan pratinjau kartu depan/belakang.
- [x] **Ada:** pembuatan nomor anggota dan aktivasi KTA untuk anggota menunggu secara lokal.
- [x] **Ada:** penanganan KTA belum terbit, anggota ditolak, dan KTA tidak aktif.
- [x] **Ada:** cetak/simpan PDF melalui dialog cetak browser.
- [x] **Ada:** tidak ditemukan alur request cetak fisik di admin.
- [ ] **Sebagian:** kartu menggunakan template/aset contoh dan QR statis. Kesesuaian dengan template resmi belum dapat disahkan dari PRD_ADMIN.md karena template resmi tidak dilampirkan di file tersebut.
- [ ] **Sebagian:** perubahan data anggota tercermin ketika kartu dirender ulang; tombol “Simulasi perbarui KTA” untuk nomor yang sudah terbit hanya menampilkan toast dan menutup modal. Belum ada penerbitan ulang atau penyimpanan versi KTA.
- [ ] **Konfirmasi:** cetak fisik lewat WhatsApp sekretariat disebut PRD, tetapi tautan/alur WhatsApp tidak ditemukan di admin. Perlu ditetapkan apakah tombolnya memang dibutuhkan di admin atau cukup pada aplikasi anggota.
- [ ] **Belum:** KTA resmi, QR verifikasi aktual, serta penomoran unik lintas perangkat melalui backend.

## 4. Pengusulan SK

Bukti: `skPage()`, `proposalDetail()`, handler `proposal-doc` dan `proposal-status`, serta PDF/PNG contoh di `assets/dokumen-contoh/`.

- [x] **Ada:** daftar pengusulan dengan daerah, pengunggah, tanggal, dan status.
- [x] **Ada:** detail surat permohonan, rekomendasi DPW, dan susunan pengurus.
- [x] **Ada:** pratinjau dokumen contoh dan tautan buka PDF.
- [x] **Ada:** status Menunggu, Disetujui, dan Ditolak.
- [x] **Ada:** tombol Setujui/Tolak hanya dirender untuk super admin demo pada pengusulan menunggu; handler juga memeriksa peran tersebut.
- [x] **Ada:** keputusan mengubah status pengusulan lokal.
- [ ] **Sebagian:** validasi kelengkapan memakai keberadaan nama berkas contoh, belum memeriksa berkas asli. Rekomendasi hanya diwajibkan kode untuk unit DPD; PRD_ADMIN.md menyebut dokumen wajib secara umum. Cocokkan pengecualian ini dengan PRD lengkap.
- [ ] **Belum:** penerimaan dan penyimpanan dokumen asli dari aplikasi anggota.
- [ ] **Belum:** hasil keputusan tampil di Riwayat Pengusulan anggota melalui integrasi aplikasi/database bersama.

## 5. Article Management

Bukti: `contentPage('Artikel')`, `contentForm()`, `articlePreview()`, handler `content-delete`, submit `content-form`, serta pemuatan CKEditor di artikel.html.

- [x] **Ada:** daftar, buat, edit, dan hapus artikel secara lokal.
- [x] **Ada:** judul, foto utama, kategori, dan isi; tersedia tanggal sebagai field tambahan.
- [x] **Ada:** unggah/pratinjau/hapus foto lokal dengan validasi jenis file dan ukuran maksimal 500 KB.
- [x] **Ada:** simpan draft dan terbitkan menyimpan status berbeda; pilihan berasal dari tombol submit.
- [x] **Ada:** pratinjau artikel dan filter Draft/Terbit.
- [x] **Ada:** editor rich text dengan fallback textarea jika CKEditor tidak tersedia.
- [ ] **Belum:** artikel terbit otomatis muncul di aplikasi anggota. Status Terbit baru mengubah data browser admin.
- [ ] **Belum:** memastikan draft tidak dapat dibaca melalui aplikasi/API anggota; belum ada sisi anggota/API yang dapat diperiksa.
- [ ] **Belum:** notifikasi aplikasi dan email saat publikasi. UI dan README secara eksplisit menyatakan notifikasi tidak dikirim.

## 6. Organization Management

Bukti: `orgPage()`, `orgForm()`, submit `org-form`, `allowed()`, `counts()`, dan handler `org-delete`.

- [x] **Ada:** hierarki Pusat → Provinsi → Kota/Kabupaten → Kecamatan/Unit ditampilkan.
- [x] **Ada:** tambah, edit, dan hapus unit lokal; unit yang masih digunakan anggota tidak dapat dihapus.
- [x] **Ada:** perubahan lokasi/unit organisasi memperbarui anggota yang memakai unit tersebut.
- [x] **Ada:** pilihan filter dan pengelompokan statistik menggunakan data wilayah/unit.
- [ ] **Sebagian:** master provinsi/kota untuk formulir hanya mencakup DKI Jakarta, Jawa Barat, dan Jawa Timur beserta kota contoh. Daftar 38 kode provinsi tersedia sebagai informasi, bukan master organisasi lengkap.
- [ ] **Sebagian:** Pusat adalah label tetap; provinsi/kota merupakan pengelompokan data unit, belum entitas organisasi yang dapat dikelola terpisah.
- [ ] **Sebagian:** struktur organisasi belum menentukan hak akses dinamis; pembatasan anggota masih memakai provinsi DKI Jakarta yang ditulis langsung dalam kode.

## 7. Admin Management dan batas akses

Bukti: `restricted`, `navigation()`, `render()`, `allowed()`, `adminPage()`, `adminForm()`, submit `admin-form`, dan pemilih `#role`.

- [x] **Ada:** halaman Admin & Hak Akses hanya tersedia bagi peran super admin demo melalui navigasi dan penjagaan render halaman.
- [x] **Ada:** buat/edit akun admin lokal dengan nama, email, password simulasi, peran, cakupan, dan pilihan wewenang.
- [x] **Ada:** Admin Provinsi demo melihat data anggota, KTA, SK, dan ringkasan yang dibatasi ke DKI Jakarta.
- [ ] **Belum:** akun yang dibuat dapat login sebagai identitas admin aktual. Pemilih peran demo masih menjadi sumber peran sesi.
- [ ] **Belum:** cakupan akun baru mengendalikan akses. `scope` disimpan, tetapi `allowed()` tidak membacanya dan tidak mendukung pembatasan per kota/unit.
- [ ] **Belum:** pilihan `permissions` membatasi tindakan/menu. Nilainya hanya disimpan.
- [ ] **Sebagian:** pembatasan menu dilakukan di sisi UI; handler submit `admin-form` tidak memeriksa ulang peran super admin. Belum ada otorisasi server untuk melindungi data/tindakan.
- [ ] **Belum:** backend autentikasi dan otorisasi untuk memastikan admin hanya dapat mengakses wilayah/unit yang ditetapkan.

## 8. Statistik

Bukti: `dashboard(true)`, `growthChart()`, `statusChart()`, `filters()`, dan `bars()`.

- [x] **Ada:** total anggota, aktif, dan tidak aktif.
- [x] **Ada:** distribusi per provinsi, kota/kabupaten, dan unit.
- [x] **Ada:** grafik pertumbuhan berdasarkan bulan registrasi.
- [x] **Ada:** filter periode, provinsi, kota, unit, dan status.
- [ ] **Sebagian:** grafik berjudul “Jumlah kumulatif berdasarkan tanggal registrasi” dihitung setelah filter periode/status/wilayah diterapkan. Jika periode dipilih, anggota sebelum awal periode tidak menjadi saldo awal. Definisi pertumbuhan/kumulatif perlu disepakati.
- [ ] **Belum:** statistik dari database anggota bersama; perhitungan masih menggunakan data lokal browser.

## Temuan teknis yang memengaruhi verifikasi

- [ ] **Perbaiki listener penutupan modal:** baris terakhir app.js memanggil `$('#dialog')` di luar IIFE, sementara `$` dan `articleEditor` didefinisikan di dalam IIFE. Uji Node VM untuk semua 11 halaman menghasilkan render awal lalu `ReferenceError: $ is not defined`. Listener `close` tersebut tidak terpasang; pembersihan editor saat modal ditutup belum terjamin. Error ini tidak berarti render awal semua halaman gagal.
- [ ] **Hubungkan antrean perubahan:** `changeQueue()` belum dipanggil oleh `render()`, sehingga adanya fungsi tidak dapat dihitung sebagai alur verifikasi perubahan yang sudah tersedia bagi pengguna.

## Urutan tindak lanjut

1. Perbaiki error listener modal dan tampilkan antrean verifikasi perubahan data.
2. Lengkapi filter periode Database Anggota dan pencatatan petugas/tanggal keputusan verifikasi.
3. Tetapkan definisi anggota baru, kumulatif pertumbuhan, aturan dokumen SK, template KTA resmi, dan lokasi alur WhatsApp.
4. Hubungkan identitas akun, scope, dan permissions ke pembatasan menu/tindakan yang konsisten, lalu tegakkan melalui backend.
5. Integrasikan registrasi anggota, dokumen SK, riwayat keputusan, penerbitan KTA, publikasi artikel, serta notifikasi aplikasi/email.
6. Uji alur lengkap di browser untuk kedua peran, termasuk form di footer modal, lalu uji integrasi terhadap aplikasi anggota.

## Hasil pemeriksaan yang dijalankan

- Delapan halaman menu utama PRD ditemukan, ditambah tiga halaman pendukung.
- Uji render awal dengan Node VM dan DOM tiruan: 11 halaman menghasilkan HTML konten; semuanya juga memunculkan error listener di luar IIFE yang dijelaskan di atas.
- Pemeriksaan sintaks `node --check app.js` dijalankan terpisah. Lolos sintaks tidak membuktikan bebas error runtime.
- Tidak ada perubahan fitur/kode aplikasi dalam audit ini. Checklist mencatat kondisi implementasi pada tanggal pemeriksaan.

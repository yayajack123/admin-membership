# Handover Perubahan Mobile dan Admin

**Versi:** 1.1  
**Tanggal pembaruan:** 22 November 2026

## Log perubahan

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.1 | 22 November 2026 | Menambahkan spesifikasi template Excel DPP, pembacaan dan validasi nomor KTA, serta catatan konfirmasi periode SK. |

Checklist ini berisi perubahan dan pekerjaan yang diminta dalam tindak lanjut. Kebutuhan umum dari dokumen meeting yang sudah sesuai dengan implementasi tidak dicantumkan ulang. Status setiap item tetap perlu dicek terhadap versi aplikasi terbaru sebelum dikerjakan.

## Mobile

### Pendaftaran anggota

- [ ] Tambahkan alert pada unggah foto: rasio **1:1**, ukuran maksimal **1 MB**, dan foto digunakan pada KTA.
- [ ] Tambahkan input wajib **jenis kelamin** dan **pendidikan terakhir**.
- [ ] Tambahkan input wajib **RT dan RW**; masing-masing hanya menerima angka dan maksimal 3 digit.
- [ ] Hapus input **Catatan Tambahan**.
- [ ] Sesuaikan form langkah 2 agar dropdown **unit organisasi** memiliki sumber data sendiri dan tidak terhubung dengan data provinsi atau kabupaten/kota.

### KTA

- [ ] Perbarui logo pada KTA sesuai logo yang disepakati.
- [ ] Ubah tujuan QR menjadi tautan PDF publik yang hanya menampilkan **sisi depan KTA**.

### Pengusulan SK

- [ ] Batasi akses menu Pengusulan SK hanya untuk anggota DPP, DPW, atau DPD yang ditunjuk admin melalui flag akses anggota.
- [ ] Sesuaikan form dan template Excel susunan pengurus dengan format khusus untuk masing-masing tingkat **DPP, DPW, dan DPD**.

#### Template Excel DPP

- Template DPP tersedia di [Template Pengurus DPP](outputs/dpp_template/Template_Pengurus_DPP.xlsx), disusun berdasarkan lampiran SK DPP GPND 2026 halaman 3–6.
- Sheet **Pengurus DPP** memiliki header pada baris pertama: `nomor_anggota`, `nama_anggota`, dan `jabatan`. Setiap baris mewakili satu anggota dan satu jabatan; jabatan yang memiliki beberapa pemegang disediakan dalam baris terpisah.
- Template menyediakan 70 baris posisi, meliputi pimpinan, 49 ketua bidang, sekretariat, bendahara, badan, dan Komandan Baret Nasional. Kolom nomor dan nama anggota diisi oleh pengusul; nomor anggota diperlakukan sebagai teks agar formatnya terjaga.
- [ ] Sesuaikan pembaca Excel dengan nama sheet dan header tersebut. Validasi nomor anggota terhadap data anggota, lalu tampilkan hasil sebagai daftar nama anggota beserta jabatan yang diajukan. Template ini belum membuktikan bahwa fitur impor aplikasi sudah terhubung atau mendukung format tersebut.
- [ ] Jika nomor KTA tidak valid atau tidak ditemukan dalam sistem, tetap baca dan tampilkan baris tersebut beserta nama dan jabatan dari Excel. Berikan keterangan **“Nomor KTA tidak valid atau tidak ditemukan. Periksa kembali nomor KTA.”** agar pengusul dapat memeriksanya; jangan mengaitkan baris tersebut dengan data anggota sampai nomor yang benar ditemukan.

#### Detail riwayat dan log status SK

- [ ] Perbarui halaman **Detail Riwayat** untuk menampilkan status terkini dan membuka **Riwayat Pengajuan** sesuai referensi desain.
- [ ] Tampilkan log perubahan status dalam urutan terbaru di atas. Setiap entri memuat tanggal, waktu, judul, dan deskripsi; tampilkan hanya peristiwa yang sudah terjadi.
- [ ] Gunakan judul dan deskripsi berikut:
  - **Pengajuan dikirim:** Pengajuan SK dan berkas Anda telah dikirim.
  - **Menunggu approval:** Pengajuan Anda sedang menunggu pemeriksaan dan persetujuan admin.
  - **Menunggu pengesahan:** Pengajuan Anda telah disetujui dan sedang menunggu pengesahan SK.
  - **Selesai:** SK Anda telah disahkan dan proses pengajuan selesai.
  - **Ditolak:** Pengajuan SK Anda ditolak oleh admin. Hubungi admin untuk informasi selengkapnya.
- [ ] Tampilkan riwayat sesuai jalur yang terjadi, termasuk status **Ditolak** apabila pengajuan ditolak.

### Pengajuan artikel

- [ ] Tambahkan menu **Pengajuan Artikel** dengan form judul dan deskripsi.
- [ ] Tampilkan riwayat pengajuan artikel anggota yang memuat judul, deskripsi, dan tanggal pengajuan, sesuai referensi desain.

## Notifikasi email pendaftaran

- [ ] Kirim email ke alamat yang didaftarkan saat pengajuan akun berhasil dikirim, berisi informasi bahwa pendaftaran menunggu verifikasi admin.
- [ ] Kirim email ketika admin menyetujui akun.
- [ ] Kirim email ketika admin menolak pengajuan akun.
- [ ] Integrasikan layanan email transaksional melalui API atau SMTP; siapkan domain pengirim dan autentikasi email sesuai layanan yang dipilih.
- [ ] Proses pengiriman melalui antrean dengan pencatatan kegagalan dan percobaan ulang; kegagalan email tidak membatalkan pendaftaran atau perubahan status admin.
- [ ] Tentukan layanan email, domain pengirim, isi pesan, dan perkiraan volume pengiriman bersama tim.

Email digunakan sebagai notifikasi status, bukan sebagai verifikasi kepemilikan email. Tidak ada OTP atau tautan aktivasi akun melalui email dalam lingkup ini. Persetujuan anggota tetap dilakukan oleh admin; alamat email yang dimasukkan belum terbukti milik pendaftar.

## Admin / Super Admin

### Hak akses pengusulan SK

- [ ] Tambahkan flag pada data anggota agar admin dapat memberikan atau mencabut akses Pengusulan SK bagi anggota DPP, DPW, atau DPD yang ditunjuk.
- [ ] Terapkan pembatasan akses tersebut pada proses pengajuan, selain pada tampilan menu mobile.

### Pengusulan SK dan organisasi

- [ ] Catat tanggal dan waktu saat pengajuan dikirim dan setiap perubahan status SK, termasuk penolakan, agar dapat ditampilkan pada riwayat di mobile.
- [ ] Sediakan fitur membaca Excel susunan pengurus yang diunggah pada pengajuan SK.
- [ ] Validasi nomor KTA dalam Excel terhadap data anggota.
- [ ] Tampilkan hasil pembacaan Excel sebagai daftar anggota berdasarkan jabatan, mengikuti format DPP, DPW, atau DPD.
- [ ] Gunakan data Excel yang valid untuk mengisi SK digital.
- [ ] Sesuaikan menu **Organisasi** yang sudah dibuat agar menampilkan struktur DPP, DPW, dan DPD berdasarkan SK yang telah disetujui admin.
- [ ] Sesuaikan pilihan jabatan dan template Excel dengan nomenklatur final pada masing-masing tingkatan.

### Pengajuan artikel

- [ ] Tambahkan menu khusus **Pengajuan Artikel** untuk melihat kiriman anggota dari aplikasi.
- [ ] Sediakan detail pengajuan serta proses kurasi, edit, dan publikasi oleh admin atau PIC artikel.

## Hal yang perlu disiapkan atau dikonfirmasi

- [ ] Pihak organisasi memfinalisasi format dan nomenklatur susunan pengurus DPP, DPW, dan DPD untuk form, dropdown jabatan, dan template Excel.
- [ ] Konfirmasi periode SK DPP: judul halaman pertama menyebut **2026–2029**, sedangkan bagian keputusan dan lampiran menyebut **2026–2031**.
- [ ] Pastikan logo yang digunakan untuk pembaruan KTA.
- [ ] Tetapkan admin yang berwenang mengatur flag akses pengusulan SK dan memproses pengajuannya.
- [ ] Tetapkan PIC artikel dan alur kurasi sebelum publikasi.

## Keputusan yang sudah dikonfirmasi

- QR KTA mengarah ke PDF publik yang hanya menampilkan sisi depan KTA.
- Format nomor KTA tidak termasuk dalam perubahan spesifikasi saat ini; gunakan implementasi yang sudah ada.

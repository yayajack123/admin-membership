# Acuan data contoh anggota

Acuan untuk desain Figma Garda NasDem Hub, khususnya pendaftaran, KTA, beranda, dan profil. Semua data di bawah adalah data dummy untuk demonstrasi, bukan data anggota sebenarnya.

| Data | Nilai contoh |
| --- | --- |
| Nama lengkap | Raka Pratama |
| Tempat dan tanggal lahir | Jakarta, 1 Januari 1995 |
| NIK ditampilkan | 32•• •••• •••• 4210 |
| Nomor telepon | 081234567890 |
| Email | raka@example.com |
| Alamat | Jalan Segara Madu No. 12, Kelurahan Kedonganan, Kecamatan Kuta, Kabupaten Badung, Bali 80361 |
| Organisasi | Sekretaris, DPD Kota Bandung, Jawa Barat |
| Nomor anggota | 09-20260630-143015-001 |
| Terdaftar | 30 Juni 2026 pukul 14.30.15 |
| Masa berlaku contoh | 26 Oktober 2027 |
| Hobi / minat | Olahraga / kepemimpinan |
| Keterangan | Tertarik berkontribusi pada kegiatan pemuda. |
| Kode rujukan yang dipakai saat mendaftar | REF-9019203 — Sari Utami |
| Kode rujukan milik anggota | 79JFHK12 |

Alamat KTP dan wilayah organisasi merupakan dua data yang berbeda. Nomor contoh menggunakan `09` sebagai kode provinsi organisasi (Jawa Barat), berdasarkan urutan abjad 38 provinsi, bukan alamat KTP di Bali. Asumsi pemilihan provinsi ini perlu dikonfirmasi sebagai aturan produk sebelum implementasi. Zona waktu pendaftaran dan batas masa berlaku juga perlu ditetapkan. Nomor urut pada bagian akhir harus dihasilkan secara atomik agar tidak terjadi duplikasi.

Format contoh nomor anggota: `PP-YYYYMMDD-HHMMSS-NNN`, yaitu kode provinsi, tanggal, waktu, dan nomor urut untuk pendaftaran pada detik yang sama. Nomor anggota dan KTA hanya ditampilkan setelah status anggota aktif; pada kondisi menunggu atau ditolak, nomor belum terbit.

## Catatan audit

- Tempat dan tanggal lahir ditambahkan ke formulir pendaftaran, ringkasan konfirmasi, dan data profil karena sebelumnya hanya muncul pada KTA.
- KTA, konfirmasi, dan profil menggunakan nama dan NIK tersamarkan yang sama. Alamat diperbaiki menjadi Kabupaten Badung agar sesuai dengan Kedonganan dan Kuta.
- Nomor anggota di data organisasi disamakan dengan KTA. Kode rujukan milik anggota berbeda dari kode rujukan yang digunakan saat mendaftar.
- Label dan instruksi yang ditemukan dalam bahasa Inggris atau mengandung salah ejaan diganti dengan bahasa Indonesia, termasuk unduh, unggah, kata sandi, rujukan, dan agenda kegiatan.
- Desain adalah contoh statis. Kesesuaian data aktual, tautan, QR, hak akses, serta aturan penerbitan dan masa berlaku harus diverifikasi saat implementasi.

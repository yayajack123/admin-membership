# PRD Admin — Garda Nasdem Hub

Sumber: [PRD Aplikasi Digital Membership GP NasDem_Vendor](https://docs.google.com/document/d/1x16eiCdSAbFgn2ipU3Q8mrQHcmC8A3KyrGywupjvVLc/edit?tab=t.s2l8la65jwul), tab **Revisi 5**.

Konversi bagian **Admin Dashboard (pengurus)** pada 12 November 2026. Isi persyaratan dipertahankan sesuai dokumen sumber.

## Admin Dashboard (pengurus)

Dashboard dipakai pengurus untuk mengelola data yang dihasilkan aplikasi anggota. Akses menu mengikuti peran dan wilayah admin.

| Menu | Fungsi |
| --- | --- |
| Dashboard | Total anggota, anggota aktif, tidak aktif, menunggu persetujuan, ditolak, anggota baru, serta distribusi per provinsi, kota, dan unit |
| Database Anggota | Tabel anggota (nama, nomor anggota, wilayah, kota, unit, status, tanggal registrasi), pencarian, filter wilayah/kota/unit/status, detail anggota, kolom "direferensikan oleh" untuk kode referral, serta penanda pengurus/anggota beserta jabatannya. Admin dan super admin memverifikasi data yang masuk |
| KTA Management | Lihat dan generate KTA sesuai template, perbarui data KTA. Tidak ada fitur request cetak; cetak fisik lewat WhatsApp sekretariat |
| Pengusulan SK | Daftar pengusulan SK beserta dokumen wajibnya (surat permohonan, rekomendasi DPW, susunan pengurus), lengkap dengan daerah dan pengunggahnya. Super admin menyetujui atau menolak; status Menunggu, Disetujui, Ditolak |
| Article Management | Buat, simpan draft, publish, edit, dan hapus artikel (judul, foto utama, kategori, isi); artikel terbit otomatis di aplikasi dan memicu notifikasi |
| Organization Management | Atur struktur Pusat → Provinsi → Kota/Kabupaten → Kecamatan/Unit |
| Admin Management | Khusus Super Admin: buat akun admin dan tentukan wewenangnya |
| Statistik | Total, aktif, tidak aktif, per provinsi/kota/unit, dan pertumbuhan anggota; filter periode dan wilayah |

Struktur organisasi menjadi tulang punggung sistem: ia menentukan lokasi dan unit anggota, pengelompokan, batas akses admin, dan statistik.

**Aksi penting dan hasilnya**

| Aksi di dashboard | Fungsi | Hasilnya |
| --- | --- | --- |
| Database Anggota: verifikasi data | Memastikan data yang masuk benar | Data ditandai terverifikasi oleh admin atau super admin |
| Database Anggota dan Statistik: filter | Mempersempit data yang dilihat | Tabel atau grafik hanya menampilkan data sesuai wilayah, kota, unit, status, atau periode yang dipilih |
| Pengusulan SK: Setujui atau Tolak (super admin) | Memutuskan pengusulan | Status berubah menjadi Disetujui atau Ditolak dan terlihat di Riwayat Pengusulan anggota. Admin biasa tidak melihat tombol ini |
| Article Management: Simpan draft | Menyimpan artikel yang belum siap | Artikel tidak tampil di aplikasi sampai dipublish |
| Article Management: Publish | Menerbitkan artikel | Artikel tampil otomatis di aplikasi dan memicu notifikasi (aplikasi dan email) |
| Admin Management: buat akun admin (super admin) | Menambah admin beserta wewenangnya | Admin baru hanya dapat mengakses wilayah atau unit yang ditetapkan |


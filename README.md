# Garda NasDem Hub — prototipe admin

Buka `index.html` di browser. Prototipe menggunakan HTML, CSS, dan JavaScript lokal; tidak memerlukan instalasi atau backend. Inter memerlukan koneksi ke Google Fonts dan akan memakai font sistem jika tidak tersedia. Editor artikel menggunakan CKEditor 5 melalui CDN dan memerlukan koneksi internet; jika tidak tersedia, kolom teks biasa tetap dapat digunakan.

Semua nama, angka, dokumen, akun, dan tindakan adalah contoh. Perubahan tersimpan di penyimpanan browser; gunakan **Reset data contoh** pada sidebar untuk mengembalikan data awal. Pilih **Peran demo** untuk melihat perbedaan akses Super Admin dan Admin Provinsi DKI Jakarta. Fitur ini adalah simulasi tampilan, bukan sistem keamanan atau autentikasi.

Publikasi konten tidak mengirim notifikasi, dokumen SK tidak diunggah, dan KTA bukan kartu resmi. Nomor, template, QR, struktur organisasi, dan aset yang belum ditetapkan menggunakan contoh atau placeholder.

Setiap menu memiliki file HTML sendiri (misalnya `statistik.html` dan `anggota.html`), dengan `app.js` dan `shop-dashboard.css` sebagai logika dan gaya bersama. Pilihan peran demo dipertahankan selama sesi browser agar akses tetap konsisten saat berpindah halaman.

Filter anggota dan statistik mendukung provinsi, kota, dan unit. Data anggota, antrean perubahan jabatan contoh, serta unit organisasi dapat dikelola dalam simulasi lokal. Pratinjau artikel dapat menyimpan gambar contoh maksimal 500 KB per gambar dalam penyimpanan browser; kapasitas total bergantung pada browser. Berkas SK, akun, KTA resmi, sinkronisasi anggota, dan notifikasi tetap memerlukan backend.

Audit mockup: Dashboard dan Statistik menampilkan kartu status; Organisasi menampilkan hierarki wilayah contoh, dan pilihan wewenang admin disimpan sebagai simulasi tanpa membatasi akses. Detail SK menyediakan pratinjau PDF dokumen contoh; Pratinjau KTA dua sisi mengikuti Figma; PDF KTA dibuat melalui dialog cetak browser. Kartu dan QR adalah contoh, bukan kartu resmi. Data master wilayah hanya mencakup wilayah contoh di prototipe.

Keputusan PM yang masih diperlukan: tingkatan dan cakupan admin (K-02), login (K-03), aset resmi KTA (K-04), kewenangan dan menu agenda (K-05/K-06), verifikasi perubahan data (K-07), akses Statistik (K-08), menu dan retensi hapus akun (K-09/K-10), serta kolom referral dan jabatan (K-11). Integrasi mobile, dokumen asli, notifikasi dan email, autentikasi, penghapusan akun, serta uji beban tetap memerlukan sistem produksi.

Nomor KTA contoh menggunakan format `PP-YYYYMMDD-HHMMSS-NNN`: kode provinsi 01–38 berdasarkan urutan abjad, tanggal dan waktu registrasi contoh, serta nomor urut pada detik yang sama. Nomor tersimpan tetap dipertahankan setelah diterbitkan. Waktu registrasi untuk data bawaan adalah simulasi; penomoran ini hanya berlaku pada data lokal browser dan belum menjamin keunikan lintas perangkat.

Daftar kode provinsi 01–38 tersedia sebagai informasi di Organisasi. Pembuatan dan edit akun admin menyediakan password simulasi; data hanya tersimpan di browser dan tidak dapat dipakai untuk login.

### Menu dan peran demo

Navigasi mengikuti kelompok Ringkasan, Keanggotaan, Pengelolaan, Master Data, dan Pengaturan. Perpanjangan KTA, wilayah administratif, jabatan, dan pengaturan tersedia sebagai contoh lokal. Admin Provinsi dibatasi pada data anggota dan pengusulan DKI Jakarta serta hanya dapat mengelola artikel dan agenda yang dibuat dengan peran demo tersebut. Super Admin melihat seluruh menu. Data master wilayah dan pengaturan hanyalah contoh; perubahan pengaturan tidak mengubah layanan resmi. Perpanjangan, keputusan, akun, dan pembatasan akses tetap berupa simulasi tanpa autentikasi atau otorisasi server.

### Handover admin

Detail anggota menyediakan pilihan tingkat DPP/DPW/DPD dan flag izin pengusulan SK sebagai simulasi. Detail SK menampilkan tempat untuk hasil pembacaan susunan pengurus, dan Organisasi menampilkan SK yang disetujui. Pembacaan Excel, validasi KTA, pengisian SK digital, dan pembatasan pengajuan pada aplikasi anggota belum terhubung; nomenklatur final masih menunggu keputusan organisasi. Menu Pengajuan Artikel menyediakan contoh alur kurasi dan publikasi lokal tanpa mengirim data ke aplikasi anggota.

### Halaman download Android

Buka `download.html` untuk section download Garda NasDem Hub yang berdiri sendiri, tanpa navigasi atau footer. Gaya dan konfigurasi ada di `download.css` dan `download.js`. Isi konstanta `APK_URL` di `download.js` dengan URL APK yang sudah ditandatangani dan dipublikasikan untuk mengaktifkan tombol. Selama URL kosong, tombol berstatus belum tersedia. File APK belum disertakan; versi, ukuran, dan minimum Android belum dicantumkan karena belum dikonfirmasi.

Panduan instalasi mengacu pada [bantuan Android](https://support.google.com/android/answer/9457058) dan [dokumentasi distribusi Android](https://developer.android.com/studio/publish). Menu dan pembatasan instalasi bergantung pada perangkat serta versi Android.

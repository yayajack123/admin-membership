# Analisis desain: Filament Shop Demo

Sumber: [Shop Dashboard](https://demo.filamentphp.com/shop) dan [Products](https://demo.filamentphp.com/shop/products). Diamati pada 28 Oktober 2026 melalui akun demo, pada tampilan desktop sekitar 1280 × 720 px. Nilai data merupakan contoh dinamis, bukan target desain.

## Arah visual

Panel administrasi dengan tampilan gelap, padat, dan berorientasi data. Navigasi dan permukaan konten menggunakan warna hitam serta abu-abu hampir hitam; teks putih membentuk hierarki yang jelas. Biru dipakai untuk navigasi aktif dan tindakan utama, sedangkan hijau dan merah membantu membedakan kondisi data. Sudut membulat, garis batas tipis, dan ikon outline memberi kesan modern tanpa dekorasi berlebihan.

## Struktur aplikasi

- **Sidebar kiri:** lebar sekitar 320 px pada desktop, berlatar hampir hitam. Berisi logo, pencarian global dengan petunjuk `⌘+K`, navigasi utama, kelompok menu yang dapat dibuka atau ditutup, notifikasi, dan menu pengguna.
- **Navigasi:** kelompok Shop, HR, Projects, dan Blog. Item aktif memakai latar abu-abu gelap dengan teks dan ikon biru. Beberapa item memiliki badge angka di sisi kanan.
- **Konten utama:** dimulai setelah sidebar, dengan jarak sekitar 32 px dari tepi konten dan ruang antarbagian sekitar 20–24 px. Judul halaman berukuran besar dan tebal.
- **Theme preview:** tombol bulat oranye mengambang di kanan bawah untuk pengaturan tampilan demo. Ini merupakan kontrol demo, bukan fitur inti toko.

## Shop Dashboard

1. Judul **Shop Dashboard** di atas area konten.
2. Panel filter empat kolom: tanggal mulai, tanggal akhir, status pesanan, dan kategori produk. Setiap kontrol memiliki label di atasnya.
3. Empat kartu KPI dalam satu baris: Repeat Customer Rate, Avg Items / Order, Cancellation Rate, dan Revenue / Customer. Setiap kartu memuat label sekunder, angka besar, penjelasan singkat berwarna, ikon, dan sparkline di bagian bawah.
4. Dua panel grafik berdampingan: **Orders Year-over-Year** dan **Customer Growth**. Panel memiliki header dan garis pemisah; grafik memakai garis, titik data, area berwarna transparan, grid halus, label sumbu, dan legenda.
5. Panel **Flagged Orders** berupa tabel dengan pencarian, jumlah hasil, kolom Number, Customer, Status, Total price, Days old, dan Issue, serta kontrol jumlah baris dan navigasi halaman.
6. Panel analitik lain yang terlihat dalam struktur halaman: **Top Products by Revenue** dan **Customer Segments**.

## Products

1. Breadcrumb `Products > List`, judul **Products**, dan tombol utama biru **New product** di sisi kanan.
2. Tiga kartu ringkasan sejajar: Total products, Product inventory, dan Average price. Label abu-abu berukuran kecil, nilai besar berwarna terang.
3. Panel tabel dengan kontrol filter dan indikator jumlah filter aktif. Filter membuka panel **Filters** yang berisi query builder, **Add rule**, **Reset**, dan **Apply filters**.
4. Toolbar tabel menyediakan pencarian, jumlah hasil, dan **Column manager**.
5. Kolom tabel: pilihan baris, Image, Name, Brand, Visibility, Price, SKU, Quantity, dan Actions. Beberapa judul kolom dapat diurutkan; baris memiliki checkbox, thumbnail, status visibility berupa ikon centang atau silang berwarna, dan menu tindakan. Sel data mengarah ke halaman edit produk.
6. Bagian bawah menyediakan pilihan jumlah baris per halaman 5, 10, 25, atau 50 dan navigasi halaman. Data yang diamati berjumlah 58 produk; jumlah ini dapat berubah.

## Sistem visual yang dapat direplikasi

Nilai di bawah merupakan perkiraan dari tampilan, bukan token resmi yang telah diukur dari kode sumber.

| Elemen | Arah desain |
| --- | --- |
| Latar aplikasi | Hitam mendekati `#09090b` |
| Permukaan kartu | Abu-abu gelap mendekati `#18181b` |
| Permukaan input / header tabel | Abu-abu sedikit lebih terang, sekitar `#27272a` |
| Border dan pemisah | Abu-abu gelap tipis, sekitar `#303036` |
| Teks utama | Putih mendekati `#f4f4f5` |
| Teks sekunder | Abu-abu mendekati `#a1a1aa` |
| Aksen utama | Biru terang untuk tombol dan item aktif |
| Status | Hijau untuk kondisi positif, merah untuk kondisi negatif; gunakan teks atau ikon sebagai pendamping warna |
| Tipografi | Sans-serif modern; judul halaman sekitar 30 px, nilai KPI sekitar 30 px, teks antarmuka sekitar 14 px |
| Radius | Kartu sekitar 12 px; input dan tombol sekitar 8 px |
| Ikon | Outline sederhana, ukuran sekitar 20 px; ikon pendukung kecil pada metrik dan status |
| Spasi | Pola kelipatan sekitar 4 px, dengan padding kartu sekitar 24 px |

## Prinsip implementasi

- Pertahankan sidebar sebagai navigasi lintas modul dan berikan penanda aktif yang jelas.
- Letakkan filter sebelum metrik agar konteks angka mudah dipahami; pertahankan label yang terlihat pada setiap input.
- Gunakan kartu hanya untuk mengelompokkan informasi yang berkaitan. Batasi dekorasi dan prioritaskan keterbacaan angka.
- Pertahankan header tabel, pemisah baris, dan perataan numerik agar data mudah dipindai. Sediakan akses yang jelas untuk pencarian, filter, pengurutan, pengaturan kolom, dan pagination.
- Gunakan tautan atau tombol semantik, label aksesibel untuk ikon, fokus keyboard yang terlihat, dan teks pendamping untuk status; situs yang diamati juga menyediakan tautan **Skip to content**.
- Untuk layar kecil, rancang sidebar menjadi navigasi yang dapat dibuka, kartu menjadi beberapa baris, dan tabel dapat digeser horizontal. Ini rekomendasi implementasi, bukan hasil pengujian responsif situs sumber.
- Sediakan kondisi loading, kosong, dan error untuk kartu, grafik, dan tabel. Loading terlihat pada demo; kondisi kosong dan error belum diverifikasi.

## Batas pengamatan

Analisis ini mencakup dua halaman yang diminta dan panel filter produk. Tampilan mobile, tema terang, detail setiap menu tindakan, form pembuatan/edit, serta perilaku semua filter dan grafik belum diuji. Warna, ukuran, dan jarak merupakan estimasi visual, sehingga perlu dikalibrasi jika dibutuhkan kecocokan piksel yang presisi.

## Pola modal aplikasi

Semua modal aplikasi menggunakan struktur yang sama melalui `openDialog()`:

- **Header tetap:** judul dan tombol tutup selalu terlihat, dengan garis pemisah di bawah header.
- **Body dapat di-scroll:** hanya isi modal yang bergulir. Tinggi modal maksimal 85% viewport dinamis (`85dvh`, fallback `85vh`), sehingga header dan footer tetap berada di dalam layar.
- **Footer aksi tetap:** tombol tindakan utama seperti Simpan, Terbitkan, Setujui, Tolak, Edit, dan Cetak ditempatkan dalam `.dialog-actions`, lalu dipindahkan ke `.dialog-footer` oleh `openDialog()`. Footer berada di luar area scroll, memakai warna permukaan modal dan garis pemisah atas. Modal tanpa tindakan tidak menampilkan footer kosong.
- **Kontrol kontekstual:** tombol yang terkait langsung dengan isi, seperti Lihat dokumen, Pilih gambar, dan Hapus foto, tetap berada di body.
- **Form tetap terhubung:** saat tombol dipindahkan ke footer, atribut HTML `form` menghubungkannya ke ID form asal. Validasi native, submit melalui keyboard, serta nilai tombol submit (misalnya Draft atau Terbit) harus tetap berfungsi. Tombol aksi non-submit di dalam form wajib memakai `type="button"`.
- **Spasi:** header dan body memakai padding 24 px; footer 16 px vertikal dan 24 px horizontal. Pada layar hingga 500 px, padding menjadi 18 px untuk header/body dan 14 × 18 px untuk footer. Tombol footer dapat membungkus dan berbagi lebar pada layar kecil.
- **Aksesibilitas:** gunakan elemen `<dialog>`, judul melalui `aria-labelledby`, tombol tutup dengan nama aksesibel, dan perilaku Escape bawaan. Urutan DOM adalah header, body, footer agar urutan fokus mengikuti tampilan.

Pola ini berlaku pada detail anggota, edit anggota, KTA, pengusulan SK, unit organisasi, admin, artikel, agenda, serta pratinjau konten. Modal baru harus memakai helper dan kelas yang sama.

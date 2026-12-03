# Spesifikasi Lengkap UI/UX Proyek Mini Market (`fe-minimarket`) untuk Google Stitch → Figma

> Dokumen ini berisi **arsitektur lengkap 1:1** dari seluruh tampilan, navigasi sidebar, penamaan modul/menu, tabel, kartu KPI, modal dialog, hingga seluruh *field* formulir pada aplikasi **Mini Market** (`fe-minimarket`). Gunakan dokumen ini sebagai referensi utama saat membuat desain di **Google Stitch** lalu ekspor ke **Figma** agar setiap layar, label, dan kolom input sama persis dengan aplikasi asli.

---

## Panduan Penggunaan di Google Stitch

1. Buka **Google Stitch** dan pilih mode **Web / Desktop (1440×900)**.
2. Tempelkan **Bagian 1 (Design System & Shell Layout)** sebagai konteks global di awal sesi.
3. Salin spesifikasi per halaman/modul dari **Bagian 3 s/d Bagian 7** secara bertahap (misal: 1 modul atau 2–3 layar per *prompt*) agar Stitch merender setiap halaman Landing, Form, Detail, dan Modal dengan label Bahasa Indonesia yang persis sama.
4. Klik **Export to Figma** setelah selesai.

---

## 1. Design System & Shell Layout Global

### A. Tema Visual (**Pastel Cloud**)
- **Nama Brand**: `Mini Market`
- **Bahasa UI**: Bahasa Indonesia (kecuali istilah standar bisnis seperti `Purchase Order`, `Goods Receipt`, `ROP`, `Auto-PR`, `QRIS`, `TOP`, `HPP`, `SKU`, `UOM`).
- **Latar Utama (*Background*)**: `#F4FAF7` (Mint-white lembut)
- **Kartu & Panel (*Card*)**: `#FFFFFF`, border `1px solid #E2E8F0`, sudut membulat `14px` (`rounded-xl`), bayangan halus.
- **Warna Aksen Utama (*Primary Emerald*)**: `#059669` (Hover `#047857`)
- **Warna Semantik**:
  - Sukses / Aktif / Aman: latar `#D1FAE5` / `#ECFDF5`, teks `#059669` / `#047857`
  - Informasi / Sekunder: latar `#EFF6FF`, teks `#2563EB`
  - Peringatan / TOP / Mendekati ROP: latar `#FEF3C7` / `#FFFBEB`, teks `#B45309` / `#D97706`
  - Kritis / Hapus / Overdue / Resiko: latar `#FEE2E2` / `#FEF2F2`, teks `#DC2626`
  - Netral / Kode: pill `#F1F5F9`, teks `#334155`, monospace (`font-mono`) untuk kode, barcode, nomor dokumen, dan angka nominal.

### B. Struktur Shell Aplikasi (Kecuali Halaman Login & Mesin Kasir Fullscreen)
1. **Sidebar Kiri (lebar ~250px, collapsible)**:
   - **Header Sidebar**: Logo & nama `Mini Market`, badge role aktif (misal `SUPER ADMIN`), tombol switcher role (`⌄`).
   - **Pencarian Menu**: Input pill `Cari menu...` + ikon mikrofon (voice search).
   - **Tombol Refresh Menu**: `↻ Muat ulang menu`.
   - **Navigasi Utama**:
     - `Notifikasi` (dengan badge angka merah bila ada alert belum dibaca)
     - `Dashboard`
     - **Pengaturan** (`SETUP` — khusus Super Admin / pemilik izin):
       - `Menu` (`/setup/menu`)
       - `Master Role` (`/setup/m_role`)
       - `User Default` (`/setup/user_default`)
       - `Setting Dashboard` (`/setup/m_dashboard`)
     - **Purchasing** (`PURCHASING`):
       - *Master*: `Supplier`, `Katalog Harga Supplier`
       - *Pemesanan*: `Rekomendasi Belanja`, `Purchase Order`, `Tracking PO`
       - *Penerimaan Barang*: `Penerimaan Barang`, `Retur Pembelian`
       - *Tagihan*: `Verifikasi Nota Supplier`, `Hutang & Pembayaran`
       - *Laporan*: `Laporan Riwayat Pembelian`
     - **Inventory** (`INVENTORY`):
       - *Master*: `Daftar Barang Minimarket`, `Kategori & Rak`, `Satuan & Konversi`, `Batas Pemesanan (ROP)`
       - *Stok*: `Posisi Stok`, `Mutasi Stok`, `Barang Rusak`, `Kartu Stok`
       - *Opname*: `Hitung Fisik`, `Penyesuaian Stok`
     - **Transaksi (POS)** (`POS`):
       - `Buka Shift`
       - `Mesin Kasir` *(membuka mode fullscreen tanpa sidebar & header)*
       - `Tutup Shift`
       - `Laporan Penjualan Shift`
       - `Rekap Penjualan Harian`
   - **Footer Sidebar**: Kartu profil user aktif (Avatar, Nama, Role / Mini Market, tombol Logout).
2. **Header Atas (Sticky Top Bar)**:
   - Kiri: Tombol toggle sidebar + Tanggal & jam real-time WIB (contoh: `Senin, 30 November 2026 · Sore 16:15`) + Judul halaman aktif (`pageTitle`).
   - Kanan: Tombol ikon Asisten Chat (`Buka asisten`) + Tombol toggle mode gelap/terang (`Gunakan mode gelap` / `Gunakan mode terang`).

---

## 2. Modul 0: Autentikasi, Dashboard & Notifikasi

### 2.1 Login (`/login`)
- **Judul Kartu**: `Mini Market`
- **Subjudul**: `Masuk untuk mulai bekerja.`
- **Kontrol Header**: Tombol ikon tema gelap/terang di sudut kanan atas.
- **Form Login**:
  - `Username` (`text`, placeholder: `Masukkan username`)
  - `Password` (`password` dengan ikon toggle lihat/sembunyikan sandi, placeholder: `Masukkan password`)
  - Tombol Submit: `Masuk` (saat loading: `Memuat...`)
- **Footer**: `© 2025 Mini Market. Hak cipta dilindungi.`
- **Modal Peringatan (`Akses ditolak`)**: Muncul jika akun belum punya role — teks: `Akun ini belum memiliki peran yang diatur. Silakan hubungi administrator untuk mengatur peran terlebih dahulu.`, tombol `Mengerti`.

### 2.2 Dashboard (`/`)
- **Judul Dinamis** (sesuai konfigurasi atau role):
  - Admin/Global: `Dashboard Toko` — *"Ringkasan penjualan, pembelian, dan aktivitas toko."*
  - Kasir: `Dashboard Kasir` — *"Informasi shift dan struk yang Anda buat."*
  - Gudang: `Dashboard Gudang` — *"Ringkasan pembelian dan penerimaan barang."*
- **Kontrol Header Kanan** (untuk Manager/Admin):
  - Dropdown `Tampilan`: `Konfigurasi global` atau per role
  - Tombol `Muat ulang`
  - Tombol `Atur dashboard` (menuju `/setup/m_dashboard`)
- **Widget KPI (Grid 4 Kolom, menyesuaikan preset role)**:
  - Preset Admin: `Omzet 7 Hari`, `Transaksi 7 Hari`, `Rata-rata Keranjang`, `Shift OPEN`
  - Preset Kasir: `Shift Saya` (`Berjalan` / `Belum dibuka`)
  - Preset Gudang: `PO Menunggu`, `Penerimaan 7 Hari`, `Retur Pembelian`
  - Katalog KPI Tambahan: `Invoice Belum Lunas`, `Nilai Utang Pembelian`
- **Widget Grafik & Tabel Aktivitas**:
  - Grafik (Bar/Line/Area/Doughnut/Pie) + Widget Tabel berlabel badge `Terbaru` dengan kolom: `Nomor / Waktu`, `Keterangan`, `Nominal`, `Status` (badge status: `Berjalan`, `Ditutup`, `Selesai`, `Dibatalkan`, `Dipesan`, `Sebagian diterima`, `Diterima`, `Diverifikasi`, `Diterbitkan`, `Belum lunas`, `Jatuh tempo`, `Lunas`, `Disetujui`, `Ditolak`).

### 2.3 Notifikasi (`/notifikasi`)
- **Judul**: `Notifikasi Stok` + badge jumlah belum dibaca
- **Header Accordion**: `Alert Stok` + total badge + subjudul `Stok minimum/ROP dan expired (bila tersedia)` + ringkasan `{n} kritis`, `{n} warning` + tombol refresh ikon.
- **Filter Bar**: `Filter alert` (*"Dismiss hanya sementara (24 jam) dan tidak mengubah status permanen"*) dengan tombol toggle: `Semua`, `Kritis`, `Warning`, `Expired`.
- **Daftar Kartu Alert**: Badge `EXPIRED` / `kritis` / `warning`, ikon silang `Dismiss sementara` / `Pulihkan alert`, tombol `Tampilkan {N} alert lainnya` / `Sembunyikan`.

---

## 3. Modul 1: Pengaturan (`SETUP`)

### 3.1 Master Menu (`/setup/menu`)
- **Landing (`MenuLanding.vue`)**:
  - Judul: `Master Menu` | Subjudul: `Kelola menu aplikasi`
  - Tab Modul: `Semua`, ditambah tab dinamis per modul (`SETUP`, `PURCHASING`, `INVENTORY`, `POS`, dll) dengan badge hitungan.
  - Filter & Aksi: Filter status (`All`, `Aktif`, `Nonaktif`), input `Search menu...`, tombol refresh, tombol `Create New`.
  - Kolom Tabel: `Nama Menu`, `Modul`, `Submodul`, `Path`, `Sequence`, `Status` (`Aktif` / `Nonaktif`), Aksi (`View`, `Edit`, `Copy`, `Delete`).
  - Modal Hapus: `Hapus Menu` (`Hapus`, `Batal`).
- **Form (`MenuForm.vue` — Create / Edit / Copy / Detail)**:
  - Judul: `Tambah Menu Baru` / `Edit Menu` / `Salin Menu` / `Detail Menu`
  - Kartu Panduan: `📋 Panduan Kode Urutan Menu (Sequence)`
  - Kartu `Informasi Menu` — Field:
    1. `Nama Menu` `*` (`text`, placeholder: `Contoh: Dashboard`)
    2. `Modul` `*` (`text`, placeholder: `Contoh: Main`)
    3. `Sub Modul (Opsional)` (`text`, placeholder: `Contoh: Overview`)
    4. `Path` `*` (`text`, placeholder: `Contoh: /dashboard`)
    5. `Icon` (searchable icon picker, placeholder: `Cari icon...`)
    6. `Urutan (Sequence)` (number decimal, placeholder: `Contoh: 1.1`)
    7. `Deskripsi` (`textarea`, placeholder: `Deskripsi menu (opsional)`)
    8. `Status Aktif` (`switch`: `Aktif` / `Tidak Aktif`)
  - Tombol Form: `Batal` (atau `Kembali` di mode view), `Simpan` / `Perbarui`.

### 3.2 Master Role (`/setup/m_role`)
- **Landing (`RoleLanding.vue`)**:
  - Judul: `Master Role` | Subjudul: `Kelola Role aplikasi`
  - Filter & Aksi: Filter status (`All`, `Aktif`, `Nonaktif`), input `Search...`, tombol refresh, tombol `Create New`.
  - Kolom Tabel: `Kode`, `Nama Role`, `Catatan`, `Status` (`Aktif` / `Nonaktif`), Aksi (`View`, `Edit`, `Copy`, `Delete`).
  - Modal Hapus: `Hapus Role` (`Hapus`, `Batal`).
- **Form (`RoleForm.vue`)**:
  - Judul: `Tambah Role Baru` / `Edit Role` / `Salin Role` / `Detail Role`
  - Kartu `Informasi Role` — Field:
    1. `Kode Role (Opsional)` (`text` readonly, placeholder: `Kode akan digenerate otomatis`)
    2. `Nama Role` `*` (`text`, placeholder: `Contoh: Administrator`)
    3. `Catatan (Opsional)` (`textarea`, placeholder: `Catatan atau deskripsi role`)
    4. `Status Aktif` (`switch`: `Aktif` / `Tidak Aktif`)
  - Tab `Menu & Permissions` → Kartu `Menu Permissions`:
    - Tombol `Pilih Menu` → membuka **Modal `Pilih Menu`** (search `Ketik untuk mencari data...`, kolom: `Modul`, `Submodul`, `Nama`, `Path`, tombol: `Pilih Semua`, `Batal`, `Tambahkan ({N})`).
    - Tabel Matriks Izin: `No`, `Nama Menu`, `Path`, `Read` (checkbox), `Create` (checkbox), `Update` (checkbox), `Delete` (checkbox), `Print` (checkbox), `Aksi` (hapus baris).
  - Tombol Form: `Batal` / `Kembali`, `Simpan` / `Perbarui`.

### 3.3 User Default (`/setup/user_default`)
- **Landing (`UserDefaultLanding.vue`)**:
  - Judul: `Master UserDefault` | Subjudul: `Kelola UserDefault aplikasi`
  - Filter & Aksi: Filter status (`All`, `Aktif`, `Nonaktif`), input `Search...`, tombol refresh, tombol `Create New`.
  - Kolom Tabel: `Nama`, `Username`, `Karyawan`, `Catatan`, `Status`, Aksi (`View`, `Edit`, `Copy`, `Delete`, `Reset Password`).
  - Modal: `Hapus UserDefault`, Konfirmasi `Reset Password User`, dan Hasil `Password Baru` (menampilkan `Username`, `Password Sementara`, tombol `Copy Password`, `Selesai`).
- **Form (`UserDefaultForm.vue`)**:
  - Judul: `Tambah UserDefault Baru` / `Edit UserDefault` / `Salin UserDefault` / `Detail UserDefault`
  - Kartu `Informasi User` — Field:
    1. `Karyawan (Opsional)` (popup selector, placeholder: `Pilih karyawan` → modal `Pilih Data`: `NIK`, `Nama`, `Company`, `Email`)
    2. `Nama` (`text`, placeholder: `Masukkan nama lengkap`)
    3. `Username` `*` (`text`, placeholder: `Masukkan username`)
    4. `Password` `*` (`password`, placeholder: `Masukkan password`, sembunyi saat View)
    5. `Konfirmasi Password` `*` (`password`, placeholder: `Ulangi password`, sembunyi saat View)
    6. `Catatan (Opsional)` (`textarea`, placeholder: `Masukkan catatan jika diperlukan`)
    7. `Status Aktif` (`switch`: `Aktif` / `Tidak Aktif`)
  - Kartu `Detail Role`:
    - Tombol `Pilih Role` → membuka **Modal `Pilih Role`** (kolom: `Nama Role`, `Company`, `Catatan`).
    - Tabel Detail Role: `No`, `Role`, `Primary` (checkbox), `Active` (checkbox), `Aksi`.
  - Tombol Form: `Batal` / `Kembali`, `Simpan` / `Perbarui`.

### 3.4 Setting Dashboard per Role (`/setup/m_dashboard`)
- **Halaman (`DashboardSetup.vue`)**:
  - Judul: `Setting Dashboard per Role`
  - Subjudul: `Sesuaikan komponen ringkasan, jenis grafik, dan data yang tampil pada dashboard untuk masing-masing role.`
  - Tombol Header: `Reset Default`, `Tambah Widget`, `Simpan Konfigurasi`
  - Pengaturan Atas: `Pilih Role Pengguna` (`select`), `Nama Dashboard` (`text`, placeholder: `Contoh: Dashboard Toko`), `Aktifkan untuk Role Ini` (`checkbox`).
  - Tab: `Kelola Widget ({N})`, `Pratinjau Live` (dengan tombol `Refresh Data`).
  - **Modal `Tambah Widget Baru` / `Edit Widget Dashboard`**:
    1. `Judul Widget` `*` (`text`, placeholder: `Contoh: Tren Penjualan Harian`)
    2. `Keterangan / Subtitle (Opsional)` (`text`, placeholder: `Contoh: Omzet 7 hari terakhir (WIB)`)
    3. `Pilih Sumber Data / Metrik` (button selector: `Ringkasan KPI`, `Penjualan & Shift`, `Pembelian & Penerimaan`, `Aktivitas`)
    4. `Pilih Jenis Visualisasi / Grafik` (`Bar Chart`, `Line Chart`, `Doughnut Chart`, `Pie Chart`, `Area Chart`, `Kartu KPI`, `Tabel Data`)
    5. `Ukuran Lebar Widget` (`select`: `1/4 Layar (3 Kolom)`, `1/3 Layar (4 Kolom)`, `1/2 Layar (6 Kolom)`, `2/3 Layar (8 Kolom)`, `Layar Penuh (12 Kolom)`)
    6. `Warna Tema` (pilihan swatch: `blue`, `emerald`, `purple`, `amber`, `rose`)
    - Tombol Modal: `Batal`, `Tambahkan ke Dashboard` / `Perbarui Widget`.

---

## 4. Modul 2: Purchasing (`PURCHASING`)

### 4.1 Data Pemasok / Supplier (`/purchasing/master/suppliers`)
- **Landing (`SupplierLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (1.1)` | Judul: `Supplier` | Subjudul: `Data pemasok/distributor beserta kontak sales dan termin pembayaran (TOP).`
  - Tombol Header: `Refresh`, `Tambah Supplier`
  - 4 KPI Cards: `Total Supplier`, `Supplier Aktif`, `Rata-rata TOP` (`hari`), `Non-aktif`
  - Pencarian: `Cari kode, nama, kontak sales, atau nomor WA...`, tombol `Cari`, `Reset`
  - Kolom Tabel: `Kode & Nama Supplier`, `Kontak Sales`, `Telepon / WA`, `TOP` (pill `{n} hari`), `Alamat`, `Status` (`Aktif` / `Non-aktif`), `Aksi` (`Detail supplier`, `Edit supplier`, `Hapus supplier`).
  - Modal Hapus: `Hapus Supplier` (`Batal`, `Ya, Hapus Supplier`).
- **Form (`SupplierForm.vue`)**:
  - Badge: `Modul 3 : Purchasing (1.1)` | Judul: `Tambah Supplier` / `Edit Supplier` / `Detail Supplier` | Tombol `Kembali`
  - Kartu `Identitas Supplier` — Field:
    1. `Kode Supplier` `*` (`text` readonly, placeholder: `Auto (SUP-001)`, helper: `Kode otomatis digenerate sistem`)
    2. `Nama Supplier` `*` (`text`, placeholder: `Contoh: PT Sumber Rejeki Makmur`)
    3. `Kontak Sales` (`text`, placeholder: `Nama sales distributor`)
    4. `Termin Pembayaran (TOP)` (`number`, min `0`, suffix `hari`)
    5. `No. Telepon` (`text`, placeholder: `021-xxxxxxx`)
    6. `No. WhatsApp` (`text`, placeholder: `628xxxxxxxxxx`)
    7. `Alamat` (`textarea rows="2"`, placeholder: `Alamat lengkap gudang/distributor`)
    8. `Catatan` (`textarea rows="2"`, placeholder: `Keterangan tambahan...`)
    9. Checkbox: `Supplier aktif dan dapat dipilih pada PO baru`
  - Sidebar Kanan: Kartu `Ringkasan` (`Total PO`, `Total Retur`, `Barang di Katalog`) & Kartu `Harga Katalog`
  - Tombol Form: `Batal`, `Simpan Supplier` / `Simpan Perubahan`.

### 4.2 Katalog Harga Supplier (`/purchasing/master/supplier-catalogs`)
- **Landing (`SupplierCatalogView.vue`)**:
  - Badge: `Modul 3 : Purchasing (1.2)` | Judul: `Katalog Harga Supplier` | Subjudul: `Bandingkan harga beli (HPP) per pemasok. Harga termurah otomatis ditandai sebagai rekomendasi.`
  - Tombol Header: `Refresh`, `Tambah Harga`
  - 4 KPI Cards: `Total Baris Harga`, `Barang Tercakup`, `Supplier Tercakup`, `Rekomendasi Termurah`
  - Filter: Input `Cari nama barang atau barcode...`, Select `Semua supplier`, tombol `Cari`, `Reset`
  - Kolom Tabel: `Barang`, `Supplier`, `Harga Beli / Pcs`, `Satuan Beli`, `Rekomendasi` (badge `Termurah`), `Aksi` (`Lihat detail harga`, `Ubah harga`, `Hapus harga`).
  - Modal Hapus: `Hapus Harga Supplier` (`Batal`, `Ya, Hapus Harga`).
- **Form (`SupplierCatalogForm.vue`)**:
  - Badge: `Modul 3 : Purchasing (1.2)` | Judul: `Tambah Harga Supplier` / `Edit Harga Supplier` / `Detail Harga Supplier` | Tombol `Kembali`
  - Kartu `Parameter Harga Beli (HPP)` — Field:
    1. `Supplier / Distributor` `*` (`select`: `Pilih supplier distributor` saat create; card info `Terpilih` saat edit/view)
    2. `Barang / Produk Minimarket` `*` (`select`: `Pilih barang...` saat create; card info `Terpilih` saat edit/view)
    3. `Harga Beli / Pcs (Rp)` `*` (`number`, min `1`, prefix `Rp`, placeholder `0`)
  - Sidebar Kanan: Kartu `Ringkasan Katalog` (`Distributor`, `Termin (TOP)`, `Produk`, `Barcode`, `Satuan Beli`, `Harga Kulakan per Pcs:`) & `Catatan Pengadaan:`
  - Tombol Form: `Batal`, `Simpan Harga` / `Simpan Perubahan`.

### 4.3 Rekomendasi Belanja / Auto-PR (`/purchasing/order/auto-pr`)
- **Landing (`AutoPrLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (2.1)` | Judul: `Rekomendasi Belanja` | Subjudul: `Daftar usulan pembelian otomatis dari perhitungan ROP. Pilih baris lalu konversi menjadi Purchase Order.`
  - Tombol Header: `Refresh`, `Konversi ke PO ({N})`
  - 4 KPI Cards: `Siap Dipesan`, `Stok Kritis`, `Dipilih`, `Estimasi Biaya`
  - Filter: Input `Cari nomor PR, nama barang, atau barcode...`, tombol `Reset`
  - Kolom Tabel: Checkbox, `No. PR & Barang`, `Stok / ROP`, `Saran Beli`, `Supplier Rekomendasi`, `Estimasi Biaya`.
  - Status Badges: `Perlu Restock` (`RESTOCK`), `Mendekati ROP` (`WARNING`), `Sudah ada PO · {no_po}`.
- **Modal `Konversi Rekomendasi ke Purchase Order`**:
  - Banner info: `{N} baris dipilih`, `Estimasi nilai: Rp ...`
  - Field: `Estimasi Tanggal Tiba` (`date`, opsional), `Catatan PO` (`textarea rows="2"`, placeholder: `Contoh: kirim pagi sebelum jam 10`, opsional).
  - Tombol: `Batal`, `Buat Purchase Order`.

### 4.4 Purchase Order (`/purchasing/order/purchase-orders`)
- **Landing (`PurchaseOrderLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (2.2)` | Judul: `Purchase Order` | Subjudul: `Terbitkan pesanan pembelian ke supplier dan pantau status pemenuhannya.`
  - Tombol Header: `Refresh`, `Buat PO`
  - 4 KPI Cards: `Menunggu Kirim`, `Diterima Sebagian`, `Selesai`, `Nilai PO`
  - Filter: Input `Cari nomor PO atau nama supplier...`, Select Status (`Semua status`, `Menunggu Kirim`, `Diterima Sebagian`, `Selesai`, `Dibatalkan`), Select `Semua supplier`, tombol `Cari`.
  - Kolom Tabel: `No. PO & Tanggal`, `Supplier`, `Item`, `Total Nilai`, `Status`, `Aksi` (`Detail PO`, `Tracking PO`, `Cetak PO`, `Kirim ke supplier`).
  - Modal `Kirim Purchase Order`: Info `No. PO`, `Supplier`, `Nomor Tujuan`, field `Draft Pesan` (`textarea rows="10"`), tombol `Salin Pesan`, `Cetak PO`, `Buka WhatsApp`.
- **Form (`PurchaseOrderForm.vue`)**:
  - Badge: `Modul 3 : Purchasing (2.2)` | Judul: `Buat Purchase Order` | Tombol `Kembali`
  - Kartu 1 `Tujuan Pemesanan`:
    1. `Supplier` `*` (`select`: `Pilih supplier distributor`)
    2. `Estimasi Tanggal Tiba` (`date`)
    3. `Catatan PO` (`textarea rows="2"`, placeholder: `Instruksi pengiriman, jam bongkar, dsb.`)
  - Kartu 2 `Rincian Barang`:
    - Pemilih barang dari **katalog supplier terpilih**: Input cari barang + Select `Tambah barang dari katalog...` (atau tombol `Tambah ke Katalog` jika kosong).
    - Field per baris item: `Qty Beli` (`number`, min `1`), `Konversi` (read-only), `Harga / Pcs` (read-only + badge `katalog`), `Subtotal` (read-only), tombol `Hapus baris`.
  - Sidebar `Ringkasan PO`: `Jumlah baris`, `Total Qty`, `Supplier`, `Total Nilai`, tombol submit `Terbitkan PO`.
- **Detail (`PurchaseOrderDetail.vue`)**:
  - Judul `{no_po}` | Aksi: `Kembali`, `Cetak`, `Kirim`, `Terima Barang`
  - 4 Summary Cards: `Status PO`, `Supplier`, `Tanggal PO`, `Total Nilai`
  - Tabel `Rincian Barang Dipesan`: `Barang`, `Qty Pesan`, `Qty (Pcs)`, `Harga / Pcs`, `Subtotal`, `Diterima`. Sub-bagian: `Riwayat Penerimaan Barang`, `Retur Pembelian`, `Tagihan`, `Catatan PO`.

### 4.5 Tracking PO (`/purchasing/order/tracking`)
- **Halaman (`PoTrackingView.vue`)**:
  - Badge: `Modul 3 : Purchasing (2.3)` | Judul: `Tracking PO` | Tombol `Refresh`
  - Filter Card: `Pilih Purchase Order` (`select`: `-- Pilih PO --`), tombol `Muat Tracking`
  - 4 KPI Cards: `Status PO`, `Supplier`, `Qty Diterima Baik` (`Pcs`), `Sisa Belum Datang` (`Pcs`)
  - Tabel `Progres per Barang`: `Barang`, `Dipesan`, `Diterima`, `Ditolak`, `Sisa`, `Pemenuhan` (progress bar `%`). Tombol bawah: `Buka Detail PO`.

### 4.6 Penerimaan Barang / Goods Receipt (`/purchasing/receiving/goods-receipts`)
- **Landing (`GoodsReceiptLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (3.1)` | Judul: `Penerimaan Barang` | Tombol `Refresh`, `Terima Barang`
  - 4 KPI Cards: `Total Penerimaan`, `Qty Bagus Masuk` (`Pcs`), `Qty Ditolak` (`Pcs`), `Supplier Terlibat`
  - Filter: Input `Cari nomor GR, surat jalan, PO, atau supplier...`, Select `Semua supplier`, tombol `Cari`, `Reset`
  - Kolom Tabel: `No. GR & Tanggal`, `PO / Supplier`, `Surat Jalan`, `Barang`, `Qty Bagus`, `Ditolak`, `Aksi` (`Detail penerimaan`, `Buka PO`).
- **Form (`GoodsReceiptForm.vue`)**:
  - Badge: `Modul 3 : Purchasing (3.1)` | Judul: `Terima Barang` | Tombol `Kembali`
  - Kartu 1 `Dokumen Pengiriman`:
    1. `No. Penerimaan (No. GR)` `*` (`text` readonly, placeholder: `Auto (GR-001)`, helper: `Nomor otomatis sistem`)
    2. `Purchase Order` `*` (`select`: `Pilih PO`)
    3. `No. Surat Jalan` `*` (`text` readonly, helper: `Nomor otomatis sesuai supplier PO`)
    4. `Catatan Penerimaan` (`textarea rows="2"`, placeholder: `Kondisi truk, jam bongkar, keterangan selisih, dsb.`)
  - Kartu 2 `Rincian Barang Datang`:
    - Per baris item: badge `Sisa {N} Pcs`, input `Qty Datang` (`number`, min `0`), input `Qty Ditolak (Pcs)` (`number`, min `0`), read-only `Qty Bagus (Pcs)`, read-only `Nilai`. *(Qty ditolak otomatis membuat Retur Pembelian).*
  - Sidebar `Ringkasan Penerimaan`: `PO`, `Supplier`, `Baris diisi`, `Total Bagus`, `Total Ditolak`, `Potongan Retur`, `Nilai Diterima`, tombol `Simpan Penerimaan`.
- **Detail (`GoodsReceiptDetail.vue`)**:
  - Aksi: `Kembali`, `Buka PO`, `Retur Barang`
  - Tabel `Rincian Barang Diterima`: `Barang`, `Qty Datang`, `Bagus (Pcs)`, `Ditolak (Pcs)`, `Harga / Pcs`, `Subtotal`.

### 4.7 Retur Pembelian (`/purchasing/receiving/purchase-returns`)
- **Landing (`PurchaseReturnLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (3.2)` | Judul: `Retur Pembelian` | Tombol `Refresh`
  - 4 KPI Cards: `Total Retur`, `Total Potongan`, `Qty Diretur` (`Pcs`), `Supplier Terlibat`
  - Filter: Select Status (`Semua status`, `Terbit`, `Dipotong ke Invoice`, `Dibatalkan`), Select `Semua supplier`, tombol `Terapkan`, `Reset`
  - Kolom Tabel: `No. Retur & Tanggal`, `PO / Supplier`, `Barang`, `Qty Retur`, `Potongan`, `Status` (`Terbit`, `Dipotong ke Invoice`, `Dibatalkan`).
- **Form (`PurchaseReturnForm.vue`)**:
  - Badge: `Modul 3 : Purchasing (3.2)` | Judul: `Buat Retur Pembelian` | Tombol `Kembali`
  - Field: `Purchase Order` `*` (`select`), `Barang` `*` (`select`), `Qty Retur (Pcs)` `*` (`number`, min `1`), `Alasan Retur` (`select`: `Barang Rusak`, `Expired`, `Salah Kirim`, `Kemasan Penyok`, `Lainnya`), `Catatan` (`textarea rows="2"`), Checkbox konfirmasi potong stok rak.
  - Sidebar `Ringkasan Retur`: `PO`, `Supplier`, `Qty Retur`, `Status Invoice`, `Potongan`, tombol `Proses Retur`.

### 4.8 Verifikasi Nota Supplier (`/purchasing/invoicing/invoices`)
- **Landing (`PurchaseInvoiceLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (4.1)` | Judul: `Verifikasi Nota Supplier` | Tombol `Refresh`
  - 4 KPI Cards: `Menunggu Verifikasi`, `Sudah Diverifikasi`, `Potongan Retur`, `Total Bersih Tagihan`
  - Pencarian: Input `Cari nomor PO, nomor nota, atau supplier...`, tombol `Reset`
  - Tabel 1 (`PO Siap Diverifikasi`): `No. PO & Tanggal`, `Supplier`, `Penerimaan`, `Nilai PO`, `Status`, `Aksi` (tombol `Verifikasi Nota`)
  - Tabel 2 (`Nota Terverifikasi`): `No. Nota`, `PO / Supplier`, `Jatuh Tempo`, `Kotor`, `Potongan`, `Bersih`, `Status` (`🟢 Lunas`, `🟠 Sebagian`, `🔴 Overdue`, `🟡 Belum Bayar`), `Aksi` (`Buka PO`).
- **Verifikasi 3-Way Matching (`PurchaseInvoiceVerify.vue`)**:
  - Tombol Header: `Kembali`, `Muat Ulang`, `Buka PO`
  - 4 Summary Cards: `Total Pesanan Awal`, `Bukti Masuk Bagus`, `Potongan Retur`, `Total Bersih Dikunci`
  - Tabel `3-Way Matching`: `Barang`, `Pesanan`, `Terima Bagus`, `Ditolak`, `Retur`, `Bersih Dibayar`
  - Form `Kunci Nilai Tagihan`:
    1. `No. Nota Supplier (opsional)` (`text`, maxlength `50`, placeholder: `Contoh: SUP/2026/001 — kosongkan untuk otomatis`)
    2. `Catatan Verifikasi` (`text`, placeholder: `Contoh: sesuai surat jalan, retur sudah dicek`)
    - Tombol: `Kunci Tagihan`

### 4.9 Hutang & Pembayaran (`/purchasing/invoicing/payables`)
- **Landing (`PayablesLanding.vue`)**:
  - Badge: `Modul 3 : Purchasing (4.2)` | Judul: `Hutang & Pembayaran` | Tombol `Refresh`
  - 4 KPI Cards: `Sisa Hutang`, `Terlambat`, `Jatuh Tempo Dekat`, `Sudah Dibayar`
  - Filter: Input `Cari nomor nota atau supplier...`, Select `Semua alarm` (`Terlambat / Overdue`, `Jatuh tempo hari ini`, `Segera jatuh tempo (≤ 3 hari)`, `Aman`), tombol `Reset`
  - Kolom Tabel: `No. Nota / Supplier`, `Jatuh Tempo`, `Tagihan`, `Terbayar`, `Sisa`, `Alarm` (`Terlambat`, `Hari Ini`, `Segera`, `Aman`), `Status`, `Aksi` (tombol `Bayar`, `Lunas`).
- **Modal `Catat Pembayaran Supplier`**:
  1. `Nominal Bayar` (`number`, min `1`, step `100`, tombol `Isi sisa penuh`)
  2. `Metode Bayar` (`select`: `Transfer Bank`, `Giro`, `Kas / Tunai`)
  3. `No. Referensi` (`text`, placeholder: `No. transfer / cek (opsional)`)
  4. `Catatan` (`text`, placeholder: `Contoh: pembayaran termin 1`)
  - Tombol: `Simpan Pembayaran`
- **Modal `Tandai Tagihan Lunas`**: Konfirmasi pelunasan penuh, tombol `Tandai Lunas`.

### 4.10 Laporan Riwayat Pembelian (`/purchasing/reports/purchase-history`)
- **Halaman (`PurchaseHistoryReport.vue`)**:
  - Badge: `Modul 3 : Purchasing (5.1)` | Judul: `Laporan Riwayat Pembelian` | Tombol `Refresh`, `Cetak`
  - Filter Card: `Dari Tanggal` (`date`), `Sampai Tanggal` (`date`), `Supplier` (`select`: `Semua supplier`), tombol `Terapkan`, `Reset`, Preset cepat: `Bulan Ini`, `30 Hari Terakhir`, `Hari Ini`, `Semua Periode`.
  - 6 KPI Cards: `Total Nota`, `Belanja Kotor`, `Potongan Retur`, `Tagihan Bersih`, `Modal Terbayar`, `Sisa Hutang`
  - Tabel `Rincian Riwayat Pembelian`: `No. Nota / PO`, `Supplier`, `Tanggal`, `Belanja Kotor`, `Potongan`, `Tagihan Bersih`, `Terbayar`, `Sisa`, `Status`.

---

## 5. Modul 3: Inventory (`INVENTORY`)

### 5.1 Daftar Barang Minimarket (`/inventory/master/items`)
- **Landing (`MinimarketItemsView.vue`)**:
  - Badge: `Modul 2 : Inventory (1.1)` | Judul: `Daftar Barang Minimarket` | Tombol `Refresh`, `Tambah Barang Baru`
  - 4 KPI Cards: `Total Produk (SKU)`, `Stok di Rak Pajangan` (`Pcs`), `Stok di Gudang Belakang` (`Pcs`), `Total Nilai Persediaan`
  - Filter: Input `Cari berdasarkan nama barang atau scan barcode...`, Select `Semua Kategori & Zona Rak`, tombol `Reset Filter`
  - Kolom Tabel: `Barcode & Nama Barang`, `Kategori & Lokasi Rak`, `Satuan Konversi`, `Harga Modal (HPP)`, `Harga Jual`, `Posisi Stok (Pcs)` (pill `Rak: {n}` / `Gudang: {n}`), `Status` (`Aktif` / `Non-aktif`), `Aksi` (`Salin Barcode`, `Lihat Detail Barang`, `Edit Barang`, `Hapus Barang`).
  - Modal Hapus: `Hapus Barang Minimarket` (`Batal`, `Ya, Hapus Barang`).
- **Form (`MinimarketItemForm.vue`)**:
  - Badge: `Modul 2 : Inventory (1.1)` | Judul: `Tambah Barang Baru` / `Edit Data Barang Minimarket` / `Detail Barang Minimarket` | Tombol `Kembali`, `Edit Barang`
  - Field Form:
    1. `Barcode / SKU` `*` (`text`, placeholder: `Scan barcode (contoh: 899...)`, tombol `Acak` / `Salin`)
    2. `Nama Produk` `*` (`text`, placeholder: `Contoh: Susu Ultra Milk 250ml Plain`)
    3. `Kategori & Rak Penempatan` `*` (`select`: `Pilih Kategori/Rak`)
    4. `Satuan Beli & Konversi (UOM)` `*` (`select`: `Pilih Satuan UOM`)
    5. `Harga Modal / HPP (Rp)` `*` (`number`, prefix `Rp`)
    6. `Harga Jual Eceran Kasir (Rp)` `*` (`number`, prefix `Rp`)
    7. `Lead Time (Hari)` (`number`, min `1`, helper: `Waktu kirim distributor`)
    8. `Safety Stock (Pcs)` (`number`, min `0`, helper: `Batas cadangan darurat`)
    9. `Max Kapasitas / Batas Pesan (Pcs)` (`number`, min `1`, helper: `Batas maksimum tampung`)
    10. `Catatan Produk` (`textarea rows="2"`)
    11. Checkbox: `Produk aktif dan dapat ditransaksikan pada kasir POS serta katalog inventaris`
  - Sidebar Kanan: Kartu `Saldo Stok Fisik` (`Rak Pajangan`, `Gudang Belakang`, `Total Saldo Stok:`, `Estimasi Nilai Modal:`), `Monitoring ROP & Kulakan`, `Informasi Sistem`.
  - Tombol Form: `Batal`, `Daftarkan Barang` / `Simpan Perubahan`.

### 5.2 Kategori & Rak (`/inventory/master/category-racks`)
- **Landing (`CategoryRackView.vue`)**:
  - Badge: `Modul 2 : Inventory (1.2)` | Judul: `Kategori & Rak` | Tombol `Refresh`, `Tambah Kategori / Rak`
  - 4 KPI Cards: `Zona Rak Pajangan`, `Blok Gudang`, `Zona Aktif`, `Zona Non-aktif`
  - Filter & Tab: Input `Cari kode, nama, atau lokasi zona...`, tombol `Cari`, `Reset`, Tab: `Semua Zona`, `Rak Pajangan`, `Gudang`
  - Kolom Tabel: `Kode & Nama Zona`, `Tipe Zona` (`RAK PAJANGAN` / `GUDANG`), `Lokasi / Blok`, `Catatan`, `Status`, `Aksi` (`Lihat Detail Zona`, `Edit zona`, `Hapus zona`).
- **Form (`CategoryRackForm.vue`)**:
  - Field: `Kode Zona` `*` (`text` readonly, auto-generated `RAK-001`/`GDG-001`), `Nama Zona` `*` (`text`, placeholder: `Contoh: Rak Minuman / Gudang Kering`), `Tipe Zona` `*` (`select`: `RAK - Pajangan Toko`, `GUDANG - Penyimpanan Belakang`), `Lokasi / Blok` (`text`, placeholder: `Contoh: Lorong 1 / Blok B2`), `Catatan` (`textarea rows="2"`), Checkbox `Zona aktif dan bisa dipakai penempatan barang`.
  - Tombol: `Batal`, `Simpan Zona` / `Simpan Perubahan`.

### 5.3 Satuan & Konversi / UOM (`/inventory/master/uoms`)
- **Landing (`UomView.vue`)**:
  - Badge: `Modul 2 : Inventory (1.3)` | Judul: `Satuan & Konversi` | Tombol `Refresh`, `Tambah Satuan`
  - 4 KPI Cards: `Total Satuan (UOM)`, `Rasio Terbesar`, `Rata-rata Konversi`, `Satuan Non-aktif`
  - Filter: Input `Cari kode, nama satuan, atau satuan beli...`, Select `Semua Status`, tombol `Cari`, `Reset`
  - Kolom Tabel: `Kode & Nama Satuan`, `Satuan Beli`, `Rasio Konversi`, `Catatan`, `Status`, `Aksi`.
- **Form (`UomForm.vue`)**:
  - Field: `Kode UOM` `*` (`text` readonly, auto-generated), `Nama Satuan` `*` (`text`, placeholder: `Contoh: Dus 24 Pcs`), `Satuan Dasar` `*` (`text`, placeholder: `Pcs`), `Satuan Beli` `*` (`text`, placeholder: `Contoh: Dus / Kardus / Lusin / Pack`), `Rasio (Pcs)` `*` (`number`, min `1`), `Catatan` (`textarea rows="2"`), Checkbox `Satuan aktif dan bisa dipakai barang baru`.
  - Tombol: `Batal`, `Simpan Satuan` / `Simpan Perubahan`.

### 5.4 Batas Pemesanan Barang / ROP (`/inventory/rop`)
- **Landing (`RopView.vue`)**:
  - Badge: `Modul 2 : Inventory (1.4)` | Judul: `Batas Pemesanan Barang (ROP)` | Tombol `Refresh`, `Atur ROP Barang`
  - 4 KPI Cards: `Item Terpantau`, `Perlu Restock`, `Auto-PR Aktif`, `Estimasi Kebutuhan` (`Pcs`)
  - Filter: Input `Cari nama barang atau barcode...`, Select `Semua Status Stok` (`Perlu Restock`, `Mendekati ROP`, `Aman`), tombol `Cari`, `Reset`
  - Kolom Tabel: `Barang`, `Stok (Gudang / Rak)`, `Lead Time`, `Safety Stock`, `Avg / Hari`, `ROP`, `Max`, `Auto-PR` (`Aktif`/`Mati`), `Status` (`Perlu Restock`, `Mendekati ROP`, `Aman`).
- **Modal `Atur ROP Barang` / `Edit Pengaturan ROP`**:
  1. `Barang` `*` (`select`: `Pilih barang...`, saat tambah baru)
  2. `Lead Time (Hari)` `*` (`number`, min `1`)
  3. `Safety Stock (Pcs)` `*` (`number`, min `0`)
  4. `Kapasitas Max (Pcs)` `*` (`number`, min `1`)
  5. Checkbox: `Buat Purchase Request otomatis saat stok menyentuh ROP`
  - Tombol: `Batal`, `Simpan Pengaturan` / `Simpan Perubahan`.

### 5.5 Posisi Stok Real-Time (`/inventory/stok/positions`)
- **Halaman (`StockPositionView.vue`)**:
  - Badge: `Modul 2 : Inventory (2.1)` | Judul: `Posisi Stok Real-Time` | Tombol `Refresh`, `Export CSV`
  - 4 KPI Cards: `SKU Terpantau`, `Total Stok Gudang` (`Pcs`), `Total Stok Rak` (`Pcs`), `Perlu Restock` (`SKU`)
  - Filter: Input `Cari nama barang atau barcode...`, Select Lokasi (`Semua Lokasi`, `Gudang`, `Rak Pajangan`), Select `Semua Kategori & Zona`, tombol `Terapkan`, `Reset`
  - Kolom Tabel: `Barang`, `Kategori & Zona`, `Gudang`, `Rak`, `Total`, `ROP`, `Status` (`Tanpa ROP`, `Perlu Restock`, `Mendekati ROP`, `Aman`), `Aksi` (`Kartu`).

### 5.6 Mutasi Gudang → Rak (`/inventory/stok/mutations`)
- **Halaman (`StockMutationView.vue`)**:
  - Badge: `Modul 2 : Inventory (2.2)` | Judul: `Mutasi Gudang → Rak` | Tombol `Refresh`, `Posisi Stok`
  - Kartu `Daftar Barang Mutasi` + tombol `Tambah Barang`
  - Tabel Baris Mutasi: `Barang`, `Stok Gudang`, `Qty Mutasi` (`number`, min `1`), `Sisa Gudang`, `Aksi` (`Hapus baris`)
  - Field `Keterangan Mutasi` (`textarea rows="3"`, placeholder: `Contoh: Restock rak minuman shift pagi`)
  - Tombol: `Kosongkan`, `Eksekusi Mutasi`
  - Sidebar `Ringkasan Mutasi`: `SKU dipilih`, `Total Pcs`, `Gudang`, `Rak`, `Kartu stok`, plus `Stok Gudang Teratas`.
- **Modal `Pilih Barang untuk Dimutasi`**: Input cari `Cari nama / barcode barang...`, Input scan `Scan barcode (8+ digit) lalu Enter...`, Checkbox `Tampilkan stok gudang kosong`, tombol baris `Tambah` / `Ditambahkan`, tombol `Tutup`.

### 5.7 Barang Rusak / Hilang (`/inventory/stok/damaged`)
- **Landing (`DamagedStockView.vue`)**:
  - Badge: `Modul 2 : Inventory (2.3)` | Judul: `Barang Rusak / Hilang` | Tombol `Refresh`, `Export CSV`, `Laporkan Temuan`
  - 4 KPI Cards: `Total Laporan`, `Total Qty` (`Pcs`), `Kerugian Internal` (`Pcs`), `Retur Pemasok` (`Pcs`)
  - Filter: Input `Cari nama barang / barcode / no. laporan...`, Select Kategori (`Kerugian Internal`, `Retur Pemasok`), Select Status (`Ditulis-off`, `Diretur ke Pemasok`, `Tercatat`), Select Lokasi (`Rak Pajangan`, `Gudang`), `Dari Tanggal` (`date`), `Sampai Tanggal` (`date`), tombol `Terapkan`, `Reset`
  - Kolom Tabel: `No. Laporan`, `Barang`, `Lokasi`, `Qty`, `Kategori`, `Alasan` (`Rusak Kemasan`, `Cacat Pabrik`, `Hilang`), `Status`, `Pelapor`.
- **Modal `Laporkan Barang Rusak / Hilang`**:
  1. `Barang` `*` (Input search + `select`: `Pilih barang...`)
  2. `Lokasi` `*` (`select`: `Rak Pajangan`, `Gudang`)
  3. `Qty (Pcs)` `*` (`number`, min `1`)
  4. `Kategori` `*` (`select`: `Kerugian Internal`, `Retur Pemasok`)
  5. `Alasan` `*` (`select`: `Rusak Kemasan`, `Cacat Pabrik`, `Hilang`)
  6. `Catatan` (`text`, placeholder: `Detail temuan (opsional)`)
  7. Select PO terkait *(muncul jika Kategori = `Retur Pemasok`)*
  - Tombol: `Batal`, `Simpan & Potong Stok`.

### 5.8 Kartu Stok Kronologis (`/inventory/stok/cards`)
- **Halaman (`StockCardView.vue`)**:
  - Badge: `Modul 2 : Inventory (2.4)` | Judul: `Kartu Stok Kronologis` | Tombol `Refresh`, `Export CSV`
  - 4 KPI Cards: `Total Mutasi`, `Masuk (halaman ini)`, `Keluar (halaman ini)`, `Saldo Teratas Hasil`
  - Filter: `Barang` `*` (search + `select`), `Lokasi` (`Semua Lokasi`, `Gudang`, `Rak Pajangan`), `Dari Tanggal` (`date`), `Sampai Tanggal` (`date`), `Baris per halaman` (`25`/`50`/`100`/`200`), tombol `Reset`, `Tampilkan Kartu Stok`.
  - Kolom Tabel: `Tanggal`, `No. Dokumen`, `Jenis Mutasi`, `Lokasi`, `Masuk`, `Keluar`, `Saldo`, `Keterangan`, `User`.

### 5.9 Hitung Fisik / Stock Opname (`/inventory/opname/fisik`)
- **Landing (`OpnameLanding.vue`)**:
  - Badge: `Modul 2 : Inventory (3.1)` | Judul: `Hitung Fisik / Stock Opname` | Tombol `Refresh`, `Buat Opname`
  - 4 KPI Cards: `Draft Berjalan`, `Menunggu Penyesuaian`, `Selesai`, `Baris Selisih`
  - Filter: `Pencarian` (`Cari no. opname / barcode / nama barang...`), `Status` (`Draft`, `Menunggu Penyesuaian`, `Selesai`), `Lokasi` (`Rak Pajangan`, `Gudang`), tombol `Terapkan`, `Reset`
  - Kolom Tabel: `No. Opname`, `Lokasi`, `Barang`, `Baris Selisih`, `Status`, `Dibuat Oleh`, `Aksi` (`Isi Hitung` / `Sesuaikan` / `Lihat`, `Cetak formulir`, `Hapus draft`).
  - **Modal `Buat Lembar Hitung Fisik`**: `Lokasi` (`Rak Pajangan (RAK)`, `Gudang Belakang (GUDANG)`), `Kategori / Rak (opsional)`, `Catatan (opsional)`, tombol `Batal`, `Buat Draft`.
- **Formulir Hitung Fisik (`OpnameCount.vue`, `/inventory/opname/fisik/:id`)**:
  - 4 KPI Cards: `Total Baris`, `Baris Selisih`, `Total Qty Fisik` (`Pcs`), `Total Selisih` (`Pcs`)
  - Toolbar: Input `Scan barcode atau cari nama barang...`, tombol `Samakan dengan Sistem`, `Bersihkan`, `Cetak`, `Simpan & Ajukan`.
  - Tabel Input Inline: `Barang`, `Rak / Kategori`, `Stok Sistem`, `Qty Fisik` (`number`, min `0`), `Selisih`, `Catatan` (`text`, placeholder `Opsional`).
  - Modal Konfirmasi: `Ajukan Hasil Hitung Fisik` (`Periksa Lagi`, `Ajukan`).

### 5.10 Penyesuaian Stok (`/inventory/opname/adjustment`)
- **Halaman (`AdjustmentLanding.vue`)**:
  - Badge: `Modul 2 : Inventory (3.2)` | Judul: `Penyesuaian Stok` | Tombol `Refresh`
  - Panel Kiri: `Menunggu Penyesuaian` (daftar dokumen `SUBMITTED`)
  - Panel Kanan: Detail dokumen terpilih (tabel `Barang`, `Sistem`, `Fisik`, `Selisih`), tombol `Lihat Dokumen`, `Terapkan Penyesuaian`.
  - Tabel Bawah `Riwayat Penyesuaian`: `No. Penyesuaian`, `Opname`, `Barang`, `Oleh`, `Aksi` (`{n} baris`, `Kartu Stok`).
  - **Modal `Terapkan Penyesuaian Stok`**: Field `Catatan (opsional)` (`text`, placeholder: `Mis. opname mingguan rak depan`), tombol `Batal`, `Terapkan`.

---

## 6. Modul 4: Transaksi POS (`POS`)

### 6.1 Buka Shift Kasir (`/pos/shift/buka`)
- **Halaman (`OpenShiftView.vue`)**:
  - Badge: `Modul 4 : Transaksi (2.1)` | Judul: `Buka Shift Kasir` | Subjudul: `Mulai sesi kasir dengan mencatat modal awal uang di laci.`
  - Kartu `Formulir buka shift` — Field:
    - Read-only: `Kasir`
    1. `Modal awal laci` (`number`, min `0`, prefix `Rp`, placeholder `0` + tombol cepat: `Rp 100.000`, `Rp 200.000`, `Rp 300.000`, `Rp 500.000`)
    2. `Catatan (opsional)` (`textarea rows="3"`, placeholder: `Contoh: serah terima laci dari shift pagi`)
  - Tombol: `Buka Shift Sekarang`, `Batal`. *(Jika shift sudah aktif, tampil kartu info shift + tombol `Masuk Mesin Kasir`, `Tutup Shift`)*.

### 6.2 Mesin Kasir Fullscreen (`/pos/kasir`)
- **Layout**: **Fullscreen** (tanpa sidebar & header global).
- **Top Bar**: `Modul 4 · Transaksi` / `Mesin Kasir`, badge `Shift {Nama Kasir}` (atau `Shift belum dibuka`), tombol `Riwayat`, `Keluar`.
- **Kolom Kiri (Katalog & Scan)**:
  - Input `Scan barcode` (placeholder: `Scan atau ketik barcode lalu Enter`) + tombol `Tambah`
  - Input cari `Cari nama barang atau barcode...`
  - Seksi `Katalog Rak` (badge `RAK`): Grid kartu produk menampilkan nama barang, harga jual emerald, dan badge stok (`Stok tipis · {n}` / `Tersedia · {n}`).
- **Kolom Kanan (`Keranjang`)**:
  - Header: `Keranjang` + badge jumlah item + tombol `Kosongkan`
  - Daftar item keranjang dengan stepper `-` / `+` dan tombol hapus item.
  - Ringkasan: `Subtotal`, `Total`, `Kembalian`
  - Metode Bayar: Tombol `Tunai` (`Uang fisik laci`), `QRIS` (`Scan aplikasi`)
  - Field `Uang diterima` (`number`, min `0`, placeholder `0`) + tombol cepat nominal rupiah / `Uang pas`
  - Tombol Utama: `Bayar & Cetak Struk`
  - Footer link: `Tutup shift`
- **Modal 1 (`Riwayat Transaksi`)**: Input `Cari no. struk atau nama barang`, daftar struk dengan tombol `Detail`, `Cetak ulang`, `Muat lebih banyak`, `Tutup`.
- **Modal 2 (`Transaksi Berhasil`)**: Ringkasan `Metode`, `Total`, `Dibayar`, `Kembalian`, tombol `Cetak Struk`, `Transaksi Baru`.

### 6.3 Tutup Shift & Rekonsiliasi Kas (`/pos/shift/tutup`)
- **Halaman (`CloseShiftView.vue`)**:
  - Badge: `Modul 4 : Transaksi (2.2)` | Judul: `Tutup Shift & Rekonsiliasi Kas` | Subjudul: `Hitung uang fisik laci tanpa melihat ekspektasi sistem lebih dulu.` | Badge `{no_shift}`
  - Info Read-only: `Nomor shift`, `Dibuka`, `Modal awal`, `Kasir`
  - **Form (`Formulir tutup shift` - Blind Closing)**:
    1. `Uang fisik laci` (`number`, min `0`, prefix `Rp`, placeholder `0`)
    2. `Catatan (opsional)` (`textarea rows="3"`, placeholder: `Contoh: selisih karena uang receh habis`)
    - Tombol: `Tutup Shift & Hitung Selisih`, `Kembali ke Kasir`
  - **Hasil Rekonsiliasi (setelah tutup)**: 4 KPI Cards (`Modal awal`, `Ekspektasi kas laci`, `Uang fisik`, `Selisih`), badge status (`SEIMBANG` / `LEBIH KAS` / `KURANG KAS`), tombol `Lihat Laporan Shift`, `Buka Shift Baru`.

### 6.4 Laporan Penjualan Shift Terkini (`/pos/reports/shift`)
- **Halaman (`ShiftReportView.vue`)**:
  - Badge: `Modul 4 : Transaksi (3.1)` | Judul: `Laporan Penjualan Shift Terkini` | Tombol `Muat ulang`, `Cetak`
  - 4 KPI Cards: `Total omzet`, `Jumlah transaksi`, `Penjualan tunai`, `Selisih kas`
  - Bagian Rincian: `Omzet per metode bayar` (`Tunai`, `QRIS`, `EDC`, `Transfer`) & `Rekonsiliasi kas laci` (`Modal awal`, `Penjualan tunai`, `Ekspektasi laci`, `Uang fisik`, `Selisih kas`).

### 6.5 Rekap Penjualan Harian Toko (`/pos/reports/harian`)
- **Halaman (`DailySalesView.vue`)**:
  - Badge: `Modul 4 : Transaksi (3.2)` | Judul: `Rekap Penjualan Harian Toko`
  - Kontrol: Tombol periode (`1 hari`, `7 hari`, `30 hari`), `Muat ulang`, `CSV`, `Evaluasi ROP + Auto-PR`
  - 4 KPI Cards: `Total omzet`, `Jumlah transaksi`, `Perlu restock`, `Auto-PR baru`
  - Tabel `Evaluasi stok & ROP`: `Barang`, `Terjual`, `Harian`, `Stok`, `ROP`, `Status` (`Perlu restock` / `Aman`).

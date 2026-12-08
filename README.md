
# Peta Akses Fasilitas Publik Kota Medan

**Proyek Tahap 1 dan Tahap 2 – Pengembangan SIG Web (Sub-CPMK 7 dan 8)**

---

## Identitas Mahasiswa

| Keterangan | Informasi |
|---|---|
| Nama | Ingrid Theresia Sitanggang |
| NIM | 241712080 |
| Kelas | KOM B |
| Dosen Pengampu | Dr. Syahriol Sitorus, M.IT |

**Repository GitHub:** [sigweb-fasilitas-publik-medan](https://github.com/Ingridtheresia/sigweb-fasilitas-publik-medan)

---

## Hasil Tahap 2: Evaluasi Kualitas Data

Posisi titik Tahap 1 tidak memenuhi toleransi, lalu dikoreksi pada Tahap 2.

| Metrik | Tahap 1 | Ambang |
|---|---|---|
| RMSE 2D | 1.797 m | – |
| CE90 | 2.727 m | ≤ 72 m |
| Overall accuracy | 91,67% | ≥ 85% |
| Kappa | 0,892 | ≥ 0,80 |
| Skor audit | 58,6, menjadi 83,1 setelah koreksi | – |

- Halaman evaluasi interaktif: [`evaluasi.html`](evaluasi.html)
- Laporan uji lengkap: [`LAPORAN_UJI.md`](LAPORAN_UJI.md)

---

## 1. Rumusan Masalah Spasial

Persebaran fasilitas publik di Kota Medan belum mudah diakses dan divisualisasikan dalam satu peta digital. Kondisi ini dapat menyulitkan masyarakat maupun pemerintah dalam memperoleh informasi mengenai lokasi dan akses terhadap fasilitas pelayanan dasar.

Oleh karena itu, diperlukan Sistem Informasi Geografis (SIG) berbasis web yang mampu menampilkan persebaran fasilitas publik secara interaktif dan informatif.

## 2. Tujuan

Mengembangkan peta digital interaktif yang menampilkan persebaran fasilitas publik di Kota Medan, meliputi fasilitas kesehatan, pendidikan, ruang publik, transportasi, serta wisata dan budaya.

Sistem ini diharapkan dapat membantu masyarakat memperoleh informasi lokasi fasilitas publik serta mendukung pemahaman mengenai akses terhadap layanan dasar.

**Keterkaitan dengan Sustainable Development Goals (SDGs):**

- **SDG 9 – Industry, Innovation and Infrastructure:** Mendukung pemanfaatan teknologi digital dalam penyediaan informasi infrastruktur publik.
- **SDG 11 – Sustainable Cities and Communities:** Mendukung pengembangan kota yang lebih inklusif, aman, dan berkelanjutan.

## 3. Fitur dan Fungsionalitas

### 3.1 Peta Interaktif

- Menggunakan Leaflet versi 1.9.4.
- Menyediakan tiga pilihan basemap:
  - Esri Street Map.
  - OpenStreetMap.
  - Esri Satellite Imagery.

### 3.2 Data Spasial

- Menampilkan 38 titik lokasi fasilitas publik di Kota Medan dan sekitarnya: 11 kesehatan, 7 pendidikan, 7 ruang publik, 6 transportasi, dan 7 wisata dan budaya.
- 12 titik berasal dari Tahap 1 (dikoreksi pada Tahap 2); 26 titik ditambahkan dengan koordinat dari Wikidata dan alamat dari Wikidata, Wikipedia, atau Cagar Budaya Medan.
- Data disimpan dalam format GeoJSON pada file `data/fasilitas.geojson`.
- Setiap fasilitas memiliki atribut nama, kategori, keterangan, alamat, kabupaten/kota, sumber koordinat, dan tanggal akses.
- Marker menggunakan warna dan simbol berbeda berdasarkan kategori fasilitas.
- Popup menampilkan informasi nama fasilitas, kategori, keterangan, keterkaitan SDGs, alamat, koordinat, dan sumbernya.

### 3.3 Pengelolaan Layer

Tersedia kontrol layer yang terdiri atas:

- Layer fasilitas kesehatan.
- Layer fasilitas pendidikan.
- Layer ruang publik.
- Layer transportasi.
- Layer wisata dan budaya.
- Layer tematik zona layanan kesehatan dengan radius 2 km.

### 3.4 Fitur Interaksi

- **Lokasi Saya:** Menampilkan posisi pengguna melalui fitur geolocation serta mencari fasilitas kesehatan terdekat.
- **Ukur Jarak:** Mengukur jarak garis lurus antara titik lokasi pada peta.
- **Bersihkan:** Menghapus hasil pengukuran atau penanda interaksi.
- **Kembali ke Medan:** Mengembalikan tampilan peta ke area Kota Medan.
- **Cek Akses:** Klik titik mana pun (atau gunakan lokasi saya) untuk melihat fasilitas terdekat per kategori, jaraknya, dan skor jumlah kategori yang terjangkau dalam 3 km.
- **Daftar dan Pencarian:** Daftar fasilitas yang dapat dicari dan difilter per kategori; klik untuk menuju lokasi.
- **Ringkasan dan Temuan:** Statistik dan temuan otomatis dari data, termasuk fasilitas yang berjarak lebih dari 5 km dari rumah sakit terdata.

### 3.5 Antarmuka dan Aksesibilitas

- Desain responsif hingga lebar layar 375 piksel.
- Memiliki legenda peta dan atribusi sumber basemap.
- Marker dapat diakses menggunakan navigasi keyboard.
- Informasi status interaksi menggunakan atribut `aria-live`.
- Memperhatikan kontras warna untuk meningkatkan keterbacaan.

## 4. Struktur Direktori Proyek

```text
sigweb-fasilitas-publik-medan/
├── index.html                      Peta interaktif
├── evaluasi.html                   Evaluasi kualitas data (Tahap 2)
├── LAPORAN_UJI.md                  Laporan uji kualitas
├── README.md                       Dokumentasi proyek
├── js/
│   └── metrik.js                   Rumus RMSE, CE90, OA, PA, UA, dan Kappa
└── data/
    ├── fasilitas.geojson           Data terkoreksi yang dipakai peta
    ├── fasilitas_tahap1.geojson    Data Tahap 1 yang diuji
    └── uji.js                      Koordinat uji, acuan, dan sumbernya
```

## 5. Cara Menjalankan Aplikasi

Aplikasi membutuhkan koneksi internet karena Leaflet dan basemap menggunakan sumber daya eksternal.

### Metode 1 – Membuka Secara Langsung

1. Ekstrak file ZIP proyek.
2. Buka folder hasil ekstraksi.
3. Klik dua kali file `index.html`.
4. Peta akan terbuka melalui browser.

**Catatan:**

- Browser dapat membatasi pemuatan file GeoJSON dari direktori lokal.
- Jika hal tersebut terjadi, aplikasi menggunakan data cadangan dengan isi yang sama.
- Basemap OpenStreetMap mungkin mengalami pembatasan akses (403), sehingga Esri Street Map digunakan sebagai basemap utama.

### Metode 2 – Menggunakan Live Server

Metode ini direkomendasikan untuk menjalankan aplikasi dengan pemuatan GeoJSON secara langsung.

1. Buka folder proyek menggunakan Visual Studio Code.
2. Pastikan ekstensi **Live Server** sudah terpasang.
3. Klik kanan file `index.html`.
4. Pilih **Open with Live Server**.
5. Aplikasi akan terbuka melalui browser menggunakan server lokal.

## 6. Publikasi Menggunakan GitHub Pages

Aplikasi dapat dipublikasikan secara online menggunakan GitHub Pages dengan langkah berikut:

1. Buat repositori baru di GitHub.
2. Unggah seluruh file proyek dengan struktur direktori yang sesuai.
3. Pastikan file `index.html`, `README.md`, dan folder `data/` berada pada direktori utama repositori.
4. Buka menu **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih:
   - Source: Deploy from a branch.
   - Branch: `main`.
   - Folder: `/ (root)`.
6. Klik **Save**.
7. Tunggu hingga proses deployment selesai.
8. Buka URL GitHub Pages yang diberikan untuk mengakses aplikasi secara online.

## 7. Sumber Data dan Catatan

**Sumber basemap:**

- Esri.
- OpenStreetMap Contributors.

**Sumber data fasilitas:**

Koordinat Tahap 1 disusun secara manual. Pada Tahap 2, koordinat diganti dengan acuan daring yang diakses 8 Desember 2026, dan 26 titik baru ditambahkan dari Wikidata. Sumber setiap titik tercatat di `data/fasilitas.geojson`.

**Catatan keterbatasan data dan analisis:**

- Koordinat acuan belum diverifikasi dengan survei GPS. Dua sumber untuk objek yang sama bisa berbeda sampai 87 m.
- Baru 11 rumah sakit yang terdata dan puskesmas belum dimasukkan, sehingga fitur fasilitas kesehatan terdekat belum mencakup semua layanan kesehatan di Medan.
- Evaluasi kualitas Tahap 2 (`evaluasi.html`, `data/uji.js`) hanya mencakup 12 titik Tahap 1; 26 titik tambahan belum diuji dengan sumber kedua.
- Jika koordinat diubah, perbarui `data/fasilitas.geojson`, `data/uji.js`, dan data cadangan di `index.html` sekaligus.
- Pengukuran jarak pada fitur fasilitas terdekat dan ukur jarak menggunakan metode jarak garis lurus (*straight-line distance*), bukan jarak berdasarkan jaringan jalan atau rute perjalanan.
- Zona layanan kesehatan 2 km merupakan visualisasi radius jarak, bukan representasi waktu tempuh atau cakupan pelayanan aktual.

## 8. Pengujian Aplikasi Tahap 1

Pengujian dilakukan untuk memastikan aplikasi dapat berjalan dan digunakan dengan baik.

| Aspek Pengujian | Hasil |
|---|---|
| Browser Google Chrome | Berjalan dengan baik |
| Browser Mozilla Firefox | Berjalan dengan baik |
| Konsol browser | Tidak ditemukan error |
| Tampilan responsif 375 px | Berjalan dengan baik |
| Interaksi marker dan popup | Dapat digunakan |
| Kontrol layer | Dapat digunakan |
| Fitur geolocation | Menggunakan izin lokasi browser |
| Pengukuran jarak | Dapat digunakan |

Pengujian responsivitas dilakukan menggunakan fitur Device Mode pada Developer Tools dengan lebar layar 375 piksel.

---

**Proyek Tahap 1 dan Tahap 2 – Pengembangan Sistem Informasi Geografis Berbasis Web (SIG Web)**

**Ingrid Theresia Sitanggang | 241712080 | KOM B**

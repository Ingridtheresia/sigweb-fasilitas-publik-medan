# Laporan Uji Kualitas Data dan Hasil Analisis

**Proyek Tahap 2, Pengembangan SIG Web (Sub-CPMK 8)**
Ingrid Theresia Sitanggang, 241712080, KOM B
Dosen pengampu: Dr. Syahriol Sitorus, M.IT

## 1. Kesimpulan

Posisi titik Tahap 1 **tidak memenuhi toleransi**. CE90 sebesar 2.727 m, sedangkan toleransinya 72 m, dan hanya 2 dari 12 titik yang lolos. Semua koordinat sudah dikoreksi. Skor audit naik dari 58,6 (Cukup) menjadi 83,1 (Baik), sehingga data boleh dianalisis dengan mencatat keterbatasannya.

| Metrik | Tahap 1 | Ambang | Hasil |
|---|---|---|---|
| RMSE 2D | 1.797 m | – | – |
| CE90 | 2.727 m | ≤ 72 m | Tidak lolos |
| Overall accuracy | 91,67% (11/12) | ≥ 85% | Lolos |
| Kappa | 0,892 | ≥ 0,80 | Lolos |
| Atribut wajib terisi | 42,9% (3/7) | ≥ 95% | Tidak lolos |
| Objek ganda | 0 | 0 | Lolos |

## 2. Desain uji

**Data uji.** Seluruh 12 titik di `data/fasilitas_tahap1.geojson`. Semua titik diuji, jadi tidak ada penarikan sampel.

**Data acuan.** Koordinat dari sumber daring yang diakses 8 Desember 2026, antara lain Referensi Data Kemendikdasmen, Cagar Budaya Medan, Wikipedia, dan Wikidata. Tautan tiap titik ada di halaman evaluasi dan `data/uji.js`. Acuan ini bukan hasil survei GPS geodetik.

**Toleransi posisi.** Rumus materi adalah 0,5 mm × penyebut skala. Peta dibuka pada zoom 12, yang setara dengan skala sekitar 1:144.000. Toleransinya 0,5 mm × 144.164 = 72 m.

**Atribut wajib.** Nama, kategori, keterangan, alamat, kabupaten/kota, sumber koordinat, dan tanggal akses.

**Selisih koordinat.** dx dan dy adalah acuan dikurangi titik uji, diubah ke meter dengan jari-jari bumi 6.371.000 m.

## 3. Akurasi posisi

| Fasilitas | dx (m) | dy (m) | Error (m) |
|---|---:|---:|---:|
| UIN Sumatera Utara | 5.244 | 1.069 | 5.351 |
| RSUD Dr. Pirngadi Medan | 187 | 2.006 | 2.015 |
| Taman Ahmad Yani | -184 | -1.692 | 1.702 |
| Universitas Negeri Medan | 289 | -1.209 | 1.243 |
| Stasiun Kereta Api Medan | -761 | -336 | 832 |
| Lapangan Merdeka | 612 | -112 | 622 |
| RS Santa Elisabeth Medan | 605 | -14 | 606 |
| RSUP H. Adam Malik | -151 | 191 | 243 |
| Terminal Amplas | 233 | 65 | 242 |
| Universitas Sumatera Utara | 33 | 189 | 192 |
| Istana Maimun | -2 | 22 | 22 |
| Bandara Kualanamu | -2 | 2 | 3 |

| Metrik | Semua titik (n = 12) | Tanpa UIN (n = 11) |
|---|---:|---:|
| Rata-rata dx | 509 m | 78 m |
| Rata-rata dy | 15 m | -81 m |
| RMSE x | 1.556 m | 375 m |
| RMSE y | 899 m | 882 m |
| RMSE 2D | 1.797 m | 958 m |
| CE90 | 2.727 m | 1.454 m |
| Median error | 614 m | 606 m |

Perhitungan untuk semua titik: RMSE 2D = √(1.555,8² + 898,7²) = 1.796,7 m. CE90 = 1,5175 × 1.796,7 = 2.726,5 m.

**Pola error.** UIN Sumatera Utara adalah titik ekstrem karena Tahap 1 tidak menyebut kampus yang dimaksud. Tanpa titik itu, rata-rata dx dan dy hanya 21% dan 9% dari RMSE sumbunya. Error tidak didominasi bias sistematis, sehingga menggeser semua titik dengan jarak yang sama tidak akan membantu. Penyebab yang paling mungkin adalah koordinat yang diisi secara perkiraan, seperti yang dicatat di README Tahap 1.

## 4. Akurasi klasifikasi

Baris adalah kelas acuan dan kolom adalah kategori Tahap 1. Kelas acuan ditetapkan dari jenis objek pada sumber acuan.

| Acuan | Kesehatan | Pendidikan | Ruang Publik | Transportasi | Wisata dan Budaya | PA |
|---|---:|---:|---:|---:|---:|---:|
| Kesehatan | **3** | 0 | 0 | 0 | 0 | 100% |
| Pendidikan | 0 | **3** | 0 | 0 | 0 | 100% |
| Ruang Publik | 0 | 0 | **2** | 0 | 0 | 100% |
| Transportasi | 0 | 0 | 0 | **3** | 0 | 100% |
| Wisata dan Budaya | 0 | 0 | 1 | 0 | **0** | 0% |
| UA | 100% | 100% | 66,7% | 100% | – | |

- Po = 11/12 = 0,9167
- Pe = (3×3 + 3×3 + 2×3 + 3×3 + 1×0) / 12² = 33/144 = 0,2292
- Kappa = (0,9167 − 0,2292) / (1 − 0,2292) = 0,892, termasuk *almost perfect* pada skala Landis & Koch

Satu kesalahan ditemukan. Istana Maimun dimasukkan ke Ruang Publik, padahal objeknya istana dan situs sejarah. Selang kepercayaan 95% untuk OA adalah 64,6% sampai 98,5%. Selang ini lebar karena sampelnya hanya 12.

## 5. Kelengkapan, konsistensi, dan dimensi lain

- **Kelengkapan atribut:** Tahap 1 hanya memiliki 3 dari 7 atribut wajib.
- **Kelengkapan objek:** hanya 3 rumah sakit yang terdata, sedangkan [daftar rumah sakit di Kota Medan](https://id.wikipedia.org/wiki/Daftar_rumah_sakit_di_Kota_Medan) memuat 84.
- **Konsistensi:** isi GeoJSON sama dengan data cadangan di `index.html`. Universitas Negeri Medan dan Bandara Kualanamu berada di Kabupaten Deli Serdang, padahal judul peta menyebut Kota Medan.
- **Validitas:** GeoJSON valid, kategori sesuai domain, dan koordinat berada dalam rentang wilayah.
- **Presisi:** 16 dari 24 nilai koordinat memiliki minimal 4 desimal. Ini hanya pendekatan karena tidak ada pengukuran berulang.
- **Ketepatan waktu:** Tahap 1 tidak mencatat tanggal, sehingga kemutakhirannya tidak dapat dinilai.
- **Keunikan:** tidak ada objek ganda.
- **Topologi:** uji sliver, gap, dan overlap tidak berlaku karena semua data berupa titik.

## 6. Dampak pada hasil analisis

Peta Tahap 1 memiliki fitur fasilitas kesehatan terdekat. Dengan koordinat yang benar, rumah sakit terdekat berubah pada **4 dari 9** fasilitas nonkesehatan.

| Fasilitas | Terdekat, Tahap 1 | Terdekat, setelah koreksi |
|---|---|---|
| Lapangan Merdeka | RS Santa Elisabeth (1.781 m) | RSUD Pirngadi (1.378 m) |
| Istana Maimun | RSUD Pirngadi (637 m) | RS Santa Elisabeth (802 m) |
| Taman Ahmad Yani | RSUD Pirngadi (1.600 m) | RS Santa Elisabeth (123 m) |
| Terminal Amplas | RSUD Pirngadi (5.618 m) | RS Santa Elisabeth (6.097 m) |

Status di dalam atau di luar zona 2 km tidak berubah pada kesembilan fasilitas. Jarak dihitung garis lurus ke tiga rumah sakit yang terdata, jadi rumah sakit lain mungkin lebih dekat.

## 7. Tindakan perbaikan

1. Koordinat ke-12 titik diganti dengan koordinat acuan.
2. UIN Sumatera Utara diperjelas menjadi Kampus II.
3. Istana Maimun dipindahkan ke kategori baru, Wisata dan Budaya.
4. Alamat, kabupaten/kota, sumber, dan tanggal akses ditambahkan pada setiap titik.
5. Judul peta diubah menjadi "Kota Medan dan Sekitarnya".
6. Pesan fasilitas terdekat kini menyebut jumlah rumah sakit yang terdata.

**Cek silang.** Menguji ulang dengan acuan yang sama pasti menghasilkan error nol. Karena itu koordinat baru dibandingkan dengan sumber kedua, yang tersedia untuk 7 titik. RMSE 2D-nya 44 m dan CE90-nya 67 m, sedikit di bawah toleransi 72 m. Enam titik lolos, sedangkan Stasiun Medan berselisih 87 m.

## 8. Audit tujuh dimensi

Bobot mengikuti materi. Aturan skor ditetapkan sendiri.

| Dimensi | Bobot | Tahap 1 | Koreksi | Aturan skor |
|---|---:|---:|---:|---|
| Akurasi | 25% | 54,2 | 70,8 | Rata-rata titik dalam toleransi (2/12 menjadi 6/12) dan OA |
| Kelengkapan | 20% | 23,2 | 51,8 | Rata-rata atribut wajib terisi dan rumah sakit terdata (3/84) |
| Konsistensi | 15% | 91,7 | 100,0 | Rata-rata kesamaan data cadangan dan kesesuaian kota |
| Validitas | 15% | 100,0 | 100,0 | Format, domain kategori, dan rentang koordinat |
| Presisi | 10% | 66,7 | 100,0 | Nilai koordinat dengan minimal 4 desimal |
| Ketepatan waktu | 10% | 0,0 | 100,0 | Titik yang memiliki tanggal akses |
| Keunikan | 5% | 100,0 | 100,0 | Tidak ada objek ganda |
| **Skor terbobot** | **100%** | **58,6** | **83,1** | Cukup menjadi Baik |

Skor akurasi setelah koreksi hanya menghitung titik yang lolos cek silang. OA tidak dinaikkan karena belum ada uji klasifikasi ulang yang independen.

## 9. Keterbatasan

- Acuan bukan hasil survei GPS geodetik. Dua sumber untuk objek yang sama bisa berbeda sampai 87 m, jadi ketelitian di bawah jarak itu belum terbukti.
- Titik uji hanya 12, di bawah anjuran materi (50 titik posisi dan 100 poligon klasifikasi).
- Koordinat Bandara Kualanamu dan Istana Maimun hampir sama dengan acuannya, sehingga keduanya mungkin berasal dari sumber yang sama.
- CE90 mengasumsikan error normal sirkular. Data Tahap 1 tidak memenuhi asumsi itu karena ada titik ekstrem.
- Lima titik belum memiliki sumber kedua.

## 10. Rekomendasi

1. Ukur ulang ke-12 titik dengan GPS di pintu masuk utama, lalu hitung ulang metriknya.
2. Lengkapi data rumah sakit sebelum fitur fasilitas terdekat dipakai untuk mengambil keputusan.
3. Wajibkan sumber dan tanggal pada setiap titik baru.

## 11. Kaitan dengan SDG

- **SDG 4:** lokasi kampus yang tepat diperlukan untuk menilai akses pendidikan. Pada Tahap 1, ketiga titik kampus meleset 192 m sampai 5,4 km.
- **SDG 9 dan SDG 11:** perencanaan layanan kota membutuhkan data lokasi yang dapat ditelusuri sumbernya.

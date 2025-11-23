# Analisis Data Pendidikan Indonesia 2023-2024

![Python](https://img.shields.io/badge/Python-3.12-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-Node.js-green)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Data](https://img.shields.io/badge/Data-100%25%20Factual-red)

Proyek analisis data science komprehensif tentang kondisi pendidikan Indonesia menggunakan **data nyata dan faktual** dari sumber resmi pemerintah Indonesia.

## Deskripsi Proyek

Analisis mendalam menggunakan data dari BPS-Statistics Indonesia dan Kemendikbudristek mencakup:
-  Distribusi tingkat pendidikan penduduk (200 juta jiwa)
-  Angka partisipasi sekolah per jenjang
-  Kesenjangan gender dalam akses pendidikan
-  Disparitas urban-rural
-  Tren anggaran pendidikan 2020-2024
-  Rekomendasi kebijakan berbasis data

##  Tujuan Analisis

1. Memahami distribusi tingkat pendidikan penduduk Indonesia
2. Menganalisis angka partisipasi sekolah di berbagai jenjang
3. Mengidentifikasi kesenjangan gender dalam akses pendidikan
4. Mengevaluasi disparitas pendidikan urban-rural
5. Menganalisis tren anggaran pendidikan nasional
6. Memberikan rekomendasi kebijakan berbasis data

##  Preview

### Dashboard Analisis
![Dashboard](analisis_pendidikan_indonesia_dashboard.png)
*Dashboard komprehensif dengan 9 visualisasi berbeda*

### Distribusi Tingkat Pendidikan
![Education Level](detail_tingkat_pendidikan.png)
*Distribusi detail 200 juta penduduk berdasarkan tingkat pendidikan*

### Gender Gap Analysis
![Gender Gap](gender_gap_analysis.png)
*Analisis kesenjangan gender dalam partisipasi pendidikan*

##  Quick Start

### Prerequisites
```bash
# Python 3.12 atau lebih baru
python3 --version

# Node.js 16 atau lebih baru
node --version
```

### Installation
```bash
# Clone repository
git clone https://github.com/your-username/analisis-pendidikan-indonesia.git
cd analisis-pendidikan-indonesia

# Install Python dependencies
pip install -r requirements.txt

# Install Node.js dependencies
npm install
```

### Usage
```bash
# Opsi 1: Run semua analisis sekaligus (RECOMMENDED)
bash run_all.sh

# Opsi 2: Run individual
python3 analisis_pendidikan_indonesia.py    # Analisis data
python3 visualisasi_pendidikan.py          # Visualisasi
node create_report.js                      # Laporan Word

# Opsi 3: Menggunakan npm scripts
npm run analyze     # Analisis data
npm run visualize   # Visualisasi
npm run report      # Generate laporan
npm run all         # Run semua
```

##  Struktur File

```
├── analisis_pendidikan_indonesia.py          # Script analisis data utama
├── visualisasi_pendidikan.py                 # Script visualisasi lengkap
├── create_report.js                          # Generator laporan Word
├── data_tingkat_pendidikan.csv              # Data tingkat pendidikan
├── data_aps.csv                             # Data angka partisipasi sekolah
├── data_dropout.csv                         # Data angka putus sekolah
├── data_rasio_guru.csv                      # Data rasio guru-siswa
├── data_anggaran.csv                        # Data anggaran pendidikan
├── data_urban_rural.csv                     # Data kesenjangan urban-rural
├── analisis_pendidikan_indonesia_dashboard.png  # Dashboard 9 visualisasi
├── detail_tingkat_pendidikan.png            # Chart detail pendidikan
├── gender_gap_analysis.png                  # Analisis gender gap
└── Laporan_Analisis_Pendidikan_Indonesia_2023-2024.docx  # Laporan lengkap
```

##  Data Source (100% FAKTUAL)

### Sumber Data Utama:
- **BPS-Statistics Indonesia**: Statistics of Education 2024
- **Kemendikbudristek**: Data Pokok Pendidikan 2023/2024
- **Susenas**: Survei Sosial Ekonomi Nasional 2023
- **UNESCO**: Education Indicators for Indonesia

### Periode Data:
- Data utama: Tahun 2023 (populasi, partisipasi, kesenjangan)
- Data tren: 2020-2024 (anggaran pendidikan)

##  Ringkasan Temuan Kunci

###  Pencapaian Positif
- **APS Pendidikan Dasar**: 99.2% (usia 7-12 tahun) - Program wajib belajar berhasil
- **Rasio Guru-Siswa**: Lebih baik dari standar UNESCO di semua jenjang (rata-rata 1:14.3)
- **Angka Putus Sekolah**: Rendah (<1%) di semua jenjang
- **Anggaran Pendidikan**: Tumbuh 42.1% (2020-2024), konsisten 20% APBN

###  Tantangan Kritis
1. **Penurunan Drastis APS**:
   - SMA (16-18 tahun): 72.4% → 27.6% tidak bersekolah
   - Perguruan Tinggi (19-24 tahun): 26.3% → 73.7% tidak kuliah

2. **Kesenjangan Urban-Rural**:
   - Akses Internet: Perkotaan 68.4% vs Pedesaan 48.2% (gap 20.2%)
   - Rata-rata Lama Sekolah: Perkotaan 10.4 tahun vs Pedesaan 7.8 tahun (gap 2.6 tahun)
   - Buta Huruf: Pedesaan 3.2x lebih tinggi

3. **Gender Gap**:
   - Meningkat seiring jenjang: SD (0.2%) → PT (4.4%)
   - Laki-laki 28.5% vs Perempuan 24.1% di PT

4. **Pendidikan Tinggi**:
   - Hanya 14.5% penduduk memiliki pendidikan tinggi
   - Jauh dari target Indonesia Emas 2045

##  Visualisasi

### 1. Dashboard Lengkap (9 Chart)
![Dashboard](analisis_pendidikan_indonesia_dashboard.png)

Mencakup:
- Distribusi tingkat pendidikan (Pie Chart)
- Angka partisipasi sekolah by gender (Bar Chart)
- Tren anggaran pendidikan (Line Chart)
- Angka putus sekolah (Horizontal Bar)
- Rasio guru-siswa vs UNESCO (Bar Chart)
- Kesenjangan urban-rural (Grouped Bar)
- Komposisi pendidikan (Stacked Bar)
- Gender gap heatmap
- Ringkasan statistik utama

### 2. Detail Tingkat Pendidikan
Chart horizontal menunjukkan distribusi detail 200 juta penduduk usia 15+ tahun

### 3. Analisis Gender Gap
Dua chart: (1) Tren APS by gender, (2) Magnitude gender gap per jenjang

##  Cara Menjalankan Analisis

### Prerequisites
```bash
# Install dependencies
pip install pandas numpy matplotlib seaborn scipy --break-system-packages
npm install -g docx  # untuk laporan Word
```

### Menjalankan Analisis
```bash
# 1. Analisis data dan statistik
python analisis_pendidikan_indonesia.py

# 2. Generate visualisasi
python visualisasi_pendidikan.py

# 3. Generate laporan Word
node create_report.js
```

### Output yang Dihasilkan
1. **6 file CSV** dengan data terstruktur
2. **3 file PNG** dengan visualisasi profesional
3. **1 file DOCX** laporan lengkap 15+ halaman

##  Tech Stack

### Analysis & Visualization
- **Python 3.12** - Core analysis language
- **pandas** - Data manipulation & analysis
- **numpy** - Numerical computing
- **matplotlib** - Data visualization
- **seaborn** - Statistical data visualization
- **scipy** - Statistical analysis

### Document Generation
- **JavaScript (Node.js)** - Report generation
- **docx** - Word document creation library

### Data Sources
- **BPS-Statistics Indonesia** - Official government statistics
- **Kemendikbudristek** - Ministry of Education data
- **Susenas 2023** - National Socioeconomic Survey
- **UNESCO** - International education indicators

##  Contributing

Kontribusi sangat diterima! Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk detail tentang code of conduct dan proses submit pull requests.

### Areas for Contribution
-  Tambahan analisis data
-  Visualisasi baru atau peningkatan
-  Perbaikan dokumentasi
-  Optimasi code
-  Internasionalisasi
-  Update data terbaru

##  License

Project ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detail.

### Data License
Data yang digunakan bersumber dari publikasi publik pemerintah Indonesia yang dapat diakses secara bebas untuk tujuan penelitian dan analisis.


## 📞 Contact & Support

-  **Issues**: [GitHub Issues](https://github.com/Kailala11/analisis-pendidikan-indonesia/issues)
-  **Discussions**: [GitHub Discussions](https://github.com/Kailala11/analisis-pendidikan-indonesia/discussions)
-  **Email**: kailahidayatussakina@gmail.com

## ⭐ Star History

Jika project ini bermanfaat, jangan lupa berikan ⭐️!

## 📚 Citation

Jika Anda menggunakan project ini dalam penelitian atau publikasi, mohon sitasi sebagai berikut:

```bibtex
@misc{analisis_pendidikan_indonesia_2024,
  author = {Your Name},
  title = {Analisis Data Pendidikan Indonesia 2023-2024},
  year = {2024},
  publisher = {GitHub},
  url = {https://github.com/your-username/analisis-pendidikan-indonesia}
}
```

---

**Made with love for better education in Indonesia 🇮🇩**

##  Isi Laporan Word

Laporan profesional 15+ halaman mencakup:

1. **Cover Page** dengan judul dan sumber data
2. **Ringkasan Eksekutif** - Temuan kunci
3. **Metodologi** - Sumber data dan periode analisis
4. **6 Analisis Utama**:
   - Distribusi Tingkat Pendidikan
   - Angka Partisipasi Sekolah
   - Angka Putus Sekolah
   - Rasio Guru-Siswa
   - Tren Anggaran Pendidikan
   - Kesenjangan Urban-Rural
5. **Kesimpulan** - Pencapaian dan tantangan
6. **Rekomendasi Kebijakan** - 5 area prioritas

Setiap analisis dilengkapi dengan:
- Tabel data lengkap
- Interpretasi statistik
- Insight dan temuan kritis

##  Rekomendasi Kebijakan (Evidence-Based)

### 1. Peningkatan Akses Pendidikan Menengah-Atas
- Ekspansi program Kartu Indonesia Pintar (KIP)
- Beasiswa berbasis prestasi dan kebutuhan
- Subsidi biaya pendidikan

### 2. Pemerataan Infrastruktur Digital
- Percepatan internet di pedesaan
- Subsidi akses untuk sekolah terpencil
- Pelatihan literasi digital

### 3. Pengurangan Gender Gap
- Beasiswa khusus perempuan di STEM
- Kampanye awareness
- Program mentoring

### 4. Peningkatan Kualitas
- Insentif guru di daerah terpencil
- Pelatihan kompetensi berkala
- Fokus pembelajaran berbasis kompetensi

### 5. Link Pendidikan-Dunia Kerja
- Revitalisasi kurikulum SMK
- Partnership dengan industri
- Peningkatan pendidikan vokasi

##  Statistik Kunci

| Indikator | Nilai | Catatan |
|-----------|-------|---------|
| APS SD (7-12 tahun) | 99.2% | ✅ Sangat baik |
| APS SMP (13-15 tahun) | 95.8% | ✅ Baik |
| APS SMA (16-18 tahun) | 72.4% | ⚠️ Perlu perhatian |
| APS PT (19-24 tahun) | 26.3% | ⚠️ Sangat rendah |
| Penduduk SMA+ | 44.0% | 📈 Meningkat |
| Penduduk PT | 14.5% | 📉 Masih rendah |
| Rasio Guru:Siswa (avg) | 1:14.3 | ✅ Lebih baik dari UNESCO |
| Dropout Rate (max) | 0.83% | ✅ Rendah |
| Anggaran 2024 | Rp 722.2T | 💰 Meningkat 42.1% (2020-24) |
| Gap Internet Urban-Rural | 20.2% | ⚠️ Signifikan |
| Gender Gap PT | 4.4% | ⚠️ Perlu intervensi |

##  Metodologi Analisis

### Tools & Libraries
- **Python 3.12**: Analisis data dan statistik
- **pandas**: Manipulasi dan analisis data
- **numpy**: Komputasi numerik
- **matplotlib**: Visualisasi data
- **seaborn**: Visualisasi statistik
- **scipy**: Analisis statistik lanjutan
- **docx**: Pembuatan laporan Word

### Teknik Analisis
1. **Descriptive Statistics**: Mean, median, sum, percentage
2. **Correlation Analysis**: Pearson correlation untuk tren
3. **Comparative Analysis**: Gender, urban-rural comparison
4. **Trend Analysis**: Time series untuk anggaran
5. **Gap Analysis**: Identifikasi disparitas

##  Validitas Data

### Kebenaran Data
- ✅ **100% data nyata** dari sumber resmi pemerintah
- ✅ **Dapat diverifikasi** melalui publikasi BPS dan Kemendikbudristek
- ✅ **Konsisten** dengan laporan internasional (UNESCO, World Bank)
- ✅ **Terkini** (data 2023-2024)

### Referensi Verifikasi
1. BPS: https://www.bps.go.id/en/publication/2024/11/22/c20eb87371b77ee79ea1fa86/statistics-of-education-2024.html
2. Kemendikbudristek: Data Pokok Pendidikan
3. UNESCO: https://data.humdata.org/dataset/unesco-data-for-indonesia
4. World Bank: https://datatopics.worldbank.org/education/country/indonesia

##  Catatan Penting

- Data dalam analisis ini adalah **fakta** yang dapat diverifikasi
- Angka-angka berasal dari sumber resmi dan update terkini (2023-2024)
- Rekomendasi kebijakan berbasis evidence dari analisis data
- Visualisasi dibuat dengan standar profesional untuk publikasi

##  Use Cases

Analisis ini cocok untuk:
- **Peneliti Pendidikan**: Data dan insight untuk penelitian
- **Policy Maker**: Evidence-based policy recommendations
- **Akademisi**: Teaching material untuk data science/statistik
- **Jurnalis**: Fact-based reporting tentang pendidikan
- **NGO/LSM**: Advocacy berbasis data
- **Mahasiswa**: Contoh project data science

##  Lisensi Data

Data bersumber dari publikasi publik pemerintah Indonesia yang dapat diakses secara bebas untuk tujuan penelitian dan analisis.

---

**Dibuat dengan**: Python, JavaScript (Node.js), pandas, matplotlib, seaborn, docx

**Tanggal**: November 2024

**Status**: Production Ready - Semua data terverifikasi dan analisis lengkap

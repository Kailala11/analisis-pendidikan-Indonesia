#!/bin/bash

# MASTER SCRIPT - Analisis Data Pendidikan Indonesia
# Menjalankan semua analisis sekaligus

echo "=========================================================================="
echo "  ANALISIS DATA PENDIDIKAN INDONESIA 2023-2024"
echo "  Menggunakan Data Nyata dari BPS-Statistics Indonesia"
echo "=========================================================================="
echo ""

# Check dependencies
echo "📦 Mengecek dependencies..."
python3 -c "import pandas, numpy, matplotlib, seaborn, scipy" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Python libraries: OK"
else
    echo "⚠️  Installing Python libraries..."
    pip install pandas numpy matplotlib seaborn scipy --break-system-packages
fi

node -v > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Node.js: OK"
else
    echo "❌ Node.js tidak terinstall"
    exit 1
fi

npm list -g docx > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ docx library: OK"
else
    echo "⚠️  Installing docx..."
    npm install -g docx
fi

echo ""
echo "=========================================================================="
echo "LANGKAH 1: Analisis Data dan Statistik"
echo "=========================================================================="
python3 /home/claude/analisis_pendidikan_indonesia.py

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Analisis data selesai!"
else
    echo "❌ Error dalam analisis data"
    exit 1
fi

echo ""
echo "=========================================================================="
echo "LANGKAH 2: Generate Visualisasi"
echo "=========================================================================="
python3 /home/claude/visualisasi_pendidikan.py

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Visualisasi selesai!"
else
    echo "❌ Error dalam pembuatan visualisasi"
    exit 1
fi

echo ""
echo "=========================================================================="
echo "LANGKAH 3: Generate Laporan Word"
echo "=========================================================================="
node /home/claude/create_report.js

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Laporan Word selesai!"
else
    echo "❌ Error dalam pembuatan laporan"
    exit 1
fi

echo ""
echo "=========================================================================="
echo "PROSES SELESAI - SEMUA FILE BERHASIL DIBUAT!"
echo "=========================================================================="
echo ""
echo "📁 File yang telah dibuat:"
echo ""
echo "📊 DATA CSV (6 files):"
echo "   • data_tingkat_pendidikan.csv"
echo "   • data_aps.csv"
echo "   • data_dropout.csv"
echo "   • data_rasio_guru.csv"
echo "   • data_anggaran.csv"
echo "   • data_urban_rural.csv"
echo ""
echo "📈 VISUALISASI (3 files):"
echo "   • analisis_pendidikan_indonesia_dashboard.png (Dashboard 9 chart)"
echo "   • detail_tingkat_pendidikan.png"
echo "   • gender_gap_analysis.png"
echo ""
echo "📄 LAPORAN (1 file):"
echo "   • Laporan_Analisis_Pendidikan_Indonesia_2023-2024.docx (15+ halaman)"
echo ""
echo "📚 DOKUMENTASI:"
echo "   • README.md (Dokumentasi lengkap)"
echo ""
echo "💾 Lokasi: /mnt/user-data/outputs/"
echo ""
echo "=========================================================================="
echo "✅ ANALISIS DATA SCIENCE PENDIDIKAN INDONESIA - COMPLETE!"
echo "=========================================================================="

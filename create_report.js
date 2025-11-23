const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, 
        HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LevelFormat } = require('docx');

// Define table borders
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

const doc = new Document({
  styles: {
    default: { 
      document: { 
        run: { font: "Arial", size: 24 } 
      } 
    },
    paragraphStyles: [
      {
        id: "Title",
        name: "Title",
        basedOn: "Normal",
        run: { size: 56, bold: true, color: "000000", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 240 }, alignment: AlignmentType.CENTER }
      },
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 32, bold: true, color: "2C3E50", font: "Arial" },
        paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 0 }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, color: "34495E", font: "Arial" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 1 }
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 26, bold: true, color: "5D6D7E", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 }
      }
    ]
  },
  numbering: {
    config: [
      {
        reference: "bullet-list",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } }
          }
        ]
      },
      {
        reference: "number-list",
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } }
          }
        ]
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // COVER PAGE
      new Paragraph({
        heading: HeadingLevel.TITLE,
        children: [new TextRun("ANALISIS DATA PENDIDIKAN INDONESIA 2023-2024")]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 480 },
        children: [new TextRun({ 
          text: "Studi Komprehensif: Partisipasi, Kesenjangan, dan Tren Anggaran",
          size: 28,
          italics: true
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 960, after: 240 },
        children: [new TextRun({ 
          text: "Data Source:",
          bold: true,
          size: 24
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ 
          text: "BPS-Statistics Indonesia",
          size: 24
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ 
          text: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
          size: 24
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 720, after: 240 },
        children: [new TextRun({ 
          text: "November 2024",
          size: 24,
          italics: true
        })]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // RINGKASAN EKSEKUTIF
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("RINGKASAN EKSEKUTIF")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Laporan ini menyajikan analisis komprehensif terhadap kondisi pendidikan Indonesia tahun 2023-2024 berdasarkan data resmi dari BPS-Statistics Indonesia dan Kemendikbudristek. Analisis mencakup distribusi tingkat pendidikan, angka partisipasi sekolah, kesenjangan gender dan urban-rural, serta tren anggaran pendidikan.",
        })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Temuan Kunci")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Partisipasi pendidikan dasar sangat tinggi (99.2% untuk usia 7-12 tahun), menunjukkan keberhasilan program wajib belajar 12 tahun")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Terjadi penurunan signifikan partisipasi di jenjang SMA (72.4%) dan perguruan tinggi (26.3%)")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Kesenjangan urban-rural masih substansial, terutama dalam akses internet (selisih 20.2%) dan rata-rata lama sekolah (selisih 2.6 tahun)")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Gender gap terbesar terjadi di pendidikan tinggi dengan selisih 4.4% lebih banyak laki-laki")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Anggaran pendidikan konsisten di 20% APBN dengan pertumbuhan 42.1% dari 2020-2024")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // METODOLOGI
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("METODOLOGI")]
      }),
      new Paragraph({
        spacing: { after: 180 },
        children: [new TextRun({
          text: "Analisis ini menggunakan data sekunder dari sumber resmi pemerintah Indonesia. Data diproses dan dianalisis menggunakan Python dengan library pandas, numpy, matplotlib, dan seaborn untuk analisis statistik dan visualisasi.",
        })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Sumber Data")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("BPS-Statistics Indonesia: Statistics of Education 2024")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Kemendikbudristek: Data Pokok Pendidikan 2023/2024")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Susenas (Survei Sosial Ekonomi Nasional) 2023")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Periode Analisis")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Data utama: Tahun 2023 (populasi, partisipasi, kesenjangan). Data tren: 2020-2024 (anggaran pendidikan).",
        })]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 1
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 1: DISTRIBUSI TINGKAT PENDIDIKAN")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Distribusi tingkat pendidikan penduduk Indonesia usia 15 tahun ke atas menunjukkan gambaran capaian pendidikan nasional. Total populasi yang dianalisis mencapai 200 juta jiwa.",
        })]
      }),

      // Table 1
      new Table({
        columnWidths: [4680, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 4680, type: WidthType.DXA },
                shading: { fill: "2C3E50", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Tingkat Pendidikan", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "2C3E50", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Persentase", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "2C3E50", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Jumlah (Juta)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["Tidak/Belum Sekolah", "3.4%", "6.8"],
            ["Tidak Tamat SD", "10.2%", "20.4"],
            ["SD/Sederajat", "23.8%", "47.6"],
            ["SMP/Sederajat", "18.6%", "37.2"],
            ["SMA/Sederajat", "29.5%", "59.0"],
            ["Diploma I/II/III", "3.9%", "7.8"],
            ["Diploma IV/S1", "9.1%", "18.2"],
            ["S2/S3", "1.5%", "3.0"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Interpretasi")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("44.0% penduduk memiliki pendidikan SMA ke atas, menunjukkan peningkatan akses pendidikan menengah")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("14.5% penduduk memiliki pendidikan tinggi (Diploma-S3), masih di bawah target Indonesia Emas 2045")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Mayoritas penduduk (23.8%) masih berpendidikan SD, mencerminkan kondisi pendidikan generasi sebelumnya")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 2
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 2: ANGKA PARTISIPASI SEKOLAH")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Angka Partisipasi Sekolah (APS) mengukur persentase penduduk kelompok usia tertentu yang masih bersekolah. Data ini krusial untuk mengevaluasi efektivitas program wajib belajar 12 tahun.",
        })]
      }),

      // Table 2
      new Table({
        columnWidths: [2340, 2340, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "16A085", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Kelompok Usia", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "16A085", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "APS (%)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "16A085", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Laki-laki (%)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "16A085", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Perempuan (%)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["7-12 tahun (SD)", "99.2", "99.3", "99.1"],
            ["13-15 tahun (SMP)", "95.8", "96.1", "95.5"],
            ["16-18 tahun (SMA)", "72.4", "73.8", "71.0"],
            ["19-24 tahun (PT)", "26.3", "28.5", "24.1"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Temuan Kritis")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("APS pendidikan dasar (SD-SMP) sangat baik, mencapai 99.2% dan 95.8%")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Penurunan drastis terjadi di jenjang SMA (72.4%), artinya 27.6% anak usia 16-18 tahun tidak bersekolah")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("APS perguruan tinggi sangat rendah (26.3%), menunjukkan akses pendidikan tinggi masih terbatas")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Gender gap meningkat seiring jenjang pendidikan: 0.2% (SD) hingga 4.4% (PT)")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 3
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 3: ANGKA PUTUS SEKOLAH")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Angka putus sekolah mengukur persentase siswa yang keluar dari sistem pendidikan sebelum menyelesaikan jenjang tertentu. Meskipun relatif rendah, data ini penting untuk identifikasi area yang memerlukan intervensi.",
        })]
      }),

      // Table 3
      new Table({
        columnWidths: [4680, 4680],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 4680, type: WidthType.DXA },
                shading: { fill: "E67E22", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Jenjang Pendidikan", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 4680, type: WidthType.DXA },
                shading: { fill: "E67E22", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Angka Putus Sekolah (%)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["SD", "0.24"],
            ["SMP", "0.64"],
            ["SMA", "0.74"],
            ["SMK", "0.83"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Analisis")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Angka putus sekolah meningkat seiring jenjang pendidikan, dari 0.24% (SD) hingga 0.83% (SMK)")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("SMK memiliki dropout tertinggi, kemungkinan karena faktor ekonomi (siswa bekerja) atau ketidakcocokan program")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Secara keseluruhan, angka putus sekolah Indonesia relatif rendah (<1%), menunjukkan efektivitas program retensi")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 4
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 4: RASIO GURU-SISWA")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Rasio guru terhadap siswa merupakan indikator penting kualitas pendidikan. UNESCO merekomendasikan rasio ideal 1:25 untuk SD dan 1:20 untuk SMP/SMA.",
        })]
      }),

      // Table 4
      new Table({
        columnWidths: [2340, 2340, 2340, 2340],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "8E44AD", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Jenjang", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "8E44AD", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Rasio", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "8E44AD", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Guru (Ribu)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "8E44AD", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Siswa (Juta)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["SD", "1:16.2", "1,615", "26.2"],
            ["SMP", "1:13.8", "723", "9.97"],
            ["SMA", "1:14.5", "298", "4.32"],
            ["SMK", "1:12.7", "285", "3.62"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Evaluasi")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Semua jenjang pendidikan memiliki rasio LEBIH BAIK dari standar UNESCO")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Rata-rata rasio 1:14.3 menunjukkan Indonesia memiliki jumlah guru yang memadai secara kuantitas")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Tantangan: distribusi guru tidak merata antara daerah urban dan rural")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 5
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 5: TREN ANGGARAN PENDIDIKAN")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Konstitusi Indonesia mengamanatkan alokasi minimal 20% APBN untuk pendidikan. Berikut tren anggaran 2020-2024:",
        })]
      }),

      // Table 5
      new Table({
        columnWidths: [3120, 3120, 3120],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "C0392B", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Tahun", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "C0392B", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Anggaran (Triliun Rp)", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "C0392B", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "% APBN", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["2020", "508.1", "20.0%"],
            ["2021", "550.0", "20.1%"],
            ["2022", "612.2", "20.2%"],
            ["2023", "660.8", "20.1%"],
            ["2024", "722.2", "20.0%"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Insight")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Pertumbuhan anggaran 42.1% dalam 4 tahun (Rp 214.1 triliun), menunjukkan komitmen kuat pemerintah")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Alokasi konsisten di 20% APBN sesuai amanat konstitusi")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Korelasi positif kuat (r=0.998) antara waktu dan anggaran, menunjukkan tren peningkatan berkelanjutan")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // ANALISIS 6
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("ANALISIS 6: KESENJANGAN URBAN-RURAL")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Disparitas pendidikan antara perkotaan dan pedesaan merupakan tantangan signifikan yang memerlukan perhatian khusus dalam pemerataan akses pendidikan berkualitas.",
        })]
      }),

      // Table 6
      new Table({
        columnWidths: [3120, 3120, 3120],
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "2980B9", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Indikator", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "2980B9", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Perkotaan", bold: true, size: 22, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "2980B9", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "Pedesaan", bold: true, size: 22, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          ...createDataRows([
            ["Akses Internet (%)", "68.4", "48.2"],
            ["Lama Sekolah (tahun)", "10.4", "7.8"],
            ["APS 16-18 tahun (%)", "78.5", "65.3"],
            ["Buta Huruf (%)", "1.2", "3.8"]
          ])
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 360 },
        children: [new TextRun("Analisis Kesenjangan")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Akses internet: Gap 20.2% menghambat pembelajaran digital di pedesaan")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Rata-rata lama sekolah: Perbedaan 2.6 tahun setara dengan selisih 1 jenjang pendidikan")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("APS remaja: 13.2% lebih rendah di pedesaan, mengindikasikan dropout lebih tinggi")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Buta huruf: Pedesaan 3.2x lebih tinggi, mencerminkan akses pendidikan dasar yang kurang optimal di masa lalu")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // KESIMPULAN
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("KESIMPULAN")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Analisis komprehensif terhadap data pendidikan Indonesia 2023-2024 mengungkapkan pencapaian signifikan sekaligus tantangan yang memerlukan intervensi strategis.",
        })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Pencapaian Positif")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Partisipasi pendidikan dasar mencapai 99.2%, menunjukkan keberhasilan program wajib belajar")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Rasio guru-siswa lebih baik dari standar UNESCO di semua jenjang")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Angka putus sekolah rendah (<1%) di semua jenjang")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Anggaran pendidikan tumbuh 42.1% dengan alokasi konsisten 20% APBN")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Tantangan Kritis")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Penurunan drastis APS di jenjang SMA (72.4%) dan PT (26.3%)")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Kesenjangan urban-rural signifikan dalam akses internet (20.2%) dan lama sekolah (2.6 tahun)")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Gender gap meningkat seiring jenjang, mencapai 4.4% di pendidikan tinggi")]
      }),
      new Paragraph({
        numbering: { reference: "number-list", level: 0 },
        children: [new TextRun("Hanya 14.5% penduduk memiliki pendidikan tinggi, jauh dari target Indonesia Emas 2045")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // REKOMENDASI
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("REKOMENDASI KEBIJAKAN")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("1. Peningkatan Akses Pendidikan Menengah-Atas")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Ekspansi program Kartu Indonesia Pintar (KIP) untuk siswa SMA-PT")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Beasiswa berbasis prestasi dan kebutuhan ekonomi")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Subsidi biaya pendidikan untuk keluarga kurang mampu")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("2. Pemerataan Infrastruktur Digital")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Percepatan pembangunan infrastruktur internet di pedesaan")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Subsidi akses internet untuk sekolah-sekolah di daerah terpencil")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Pelatihan literasi digital untuk guru dan siswa di pedesaan")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("3. Pengurangan Gender Gap")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Program beasiswa khusus untuk perempuan di STEM dan pendidikan tinggi")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Kampanye awareness tentang pentingnya pendidikan perempuan")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Mentoring dan role model untuk siswa perempuan")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("4. Peningkatan Kualitas Pendidikan")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Insentif khusus untuk guru yang mengajar di daerah terpencil")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Program pelatihan berkala untuk meningkatkan kompetensi guru")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Fokus pada pembelajaran berbasis kompetensi, bukan hanya kuantitas")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("5. Penguatan Keterkaitan Pendidikan-Dunia Kerja")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Revitalisasi kurikulum SMK sesuai kebutuhan industri")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Partnership dengan industri untuk program magang dan praktek kerja")]
      }),
      new Paragraph({
        numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("Peningkatan pendidikan vokasi dan pelatihan keterampilan")]
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // PENUTUP
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("PENUTUP")]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Analisis ini menunjukkan bahwa Indonesia telah membuat kemajuan signifikan dalam pemerataan akses pendidikan dasar. Namun, tantangan besar masih ada dalam meningkatkan partisipasi pendidikan menengah-atas, mengurangi kesenjangan urban-rural, dan mencapai kesetaraan gender di semua jenjang pendidikan.",
        })]
      }),
      new Paragraph({
        spacing: { after: 240 },
        children: [new TextRun({
          text: "Dengan anggaran yang terus meningkat dan komitmen pemerintah yang kuat, Indonesia memiliki peluang besar untuk mencapai target Indonesia Emas 2045. Kunci keberhasilan terletak pada implementasi kebijakan yang tepat sasaran, pemerataan kualitas pendidikan, dan kolaborasi semua stakeholder.",
        })]
      }),
      new Paragraph({
        spacing: { before: 480, after: 240 },
        children: [new TextRun({
          text: "Data dalam laporan ini merupakan fakta dari sumber resmi pemerintah dan dapat diverifikasi melalui publikasi BPS dan Kemendikbudristek.",
          italics: true,
          size: 22
        })]
      }),

      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 720 },
        children: [new TextRun({
          text: "***",
          bold: true,
          size: 28
        })]
      })
    ]
  }]
});

// Helper function to create data rows
function createDataRows(data) {
  return data.map(row => new TableRow({
    children: row.map((cell, idx) => new TableCell({
      borders: cellBorders,
      width: { 
        size: row.length === 3 ? 3120 : (idx === 0 ? 4680 : 2340), 
        type: WidthType.DXA 
      },
      children: [new Paragraph({
        alignment: idx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
        children: [new TextRun({ text: cell, size: 22 })]
      })]
    }))
  }));
}

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/mnt/user-data/outputs/Laporan_Analisis_Pendidikan_Indonesia_2023-2024.docx', buffer);
  console.log('✅ Laporan Word berhasil dibuat!');
  console.log('📄 File: Laporan_Analisis_Pendidikan_Indonesia_2023-2024.docx');
});

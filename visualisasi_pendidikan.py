import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from matplotlib.patches import Rectangle
import matplotlib.patches as mpatches

# Set style
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_palette("Set2")

# Load data
df_pendidikan = pd.read_csv('/mnt/user-data/outputs/data_tingkat_pendidikan.csv')
df_aps = pd.read_csv('/mnt/user-data/outputs/data_aps.csv')
df_dropout = pd.read_csv('/mnt/user-data/outputs/data_dropout.csv')
df_rasio = pd.read_csv('/mnt/user-data/outputs/data_rasio_guru.csv')
df_anggaran = pd.read_csv('/mnt/user-data/outputs/data_anggaran.csv')
df_urban_rural = pd.read_csv('/mnt/user-data/outputs/data_urban_rural.csv')

# Create comprehensive dashboard
fig = plt.figure(figsize=(20, 14))
fig.suptitle('ANALISIS DATA PENDIDIKAN INDONESIA 2023-2024\nData Source: BPS-Statistics Indonesia, Kemendikbudristek', 
             fontsize=18, fontweight='bold', y=0.995)

# 1. Pie Chart - Distribusi Tingkat Pendidikan
ax1 = plt.subplot(3, 3, 1)
colors_pie = sns.color_palette("Set3", len(df_pendidikan))
wedges, texts, autotexts = ax1.pie(df_pendidikan['Persentase'], 
                                     labels=df_pendidikan['Tingkat Pendidikan'],
                                     autopct='%1.1f%%',
                                     startangle=90,
                                     colors=colors_pie,
                                     textprops={'fontsize': 8})
ax1.set_title('Distribusi Tingkat Pendidikan\nPenduduk 15+ Tahun (2023)', 
              fontsize=11, fontweight='bold', pad=10)

# 2. Bar Chart - Angka Partisipasi Sekolah
ax2 = plt.subplot(3, 3, 2)
x = np.arange(len(df_aps))
width = 0.25

bars1 = ax2.bar(x - width, df_aps['Laki-laki (%)'], width, label='Laki-laki', color='#3498db', alpha=0.8)
bars2 = ax2.bar(x, df_aps['Perempuan (%)'], width, label='Perempuan', color='#e74c3c', alpha=0.8)
bars3 = ax2.bar(x + width, df_aps['APS (%)'], width, label='Rata-rata', color='#2ecc71', alpha=0.8)

ax2.set_xlabel('Kelompok Usia', fontsize=10, fontweight='bold')
ax2.set_ylabel('Persentase (%)', fontsize=10, fontweight='bold')
ax2.set_title('Angka Partisipasi Sekolah (APS) 2023\nBerdasarkan Gender', 
              fontsize=11, fontweight='bold')
ax2.set_xticks(x)
ax2.set_xticklabels(['7-12\n(SD)', '13-15\n(SMP)', '16-18\n(SMA)', '19-24\n(PT)'], fontsize=9)
ax2.legend(fontsize=9)
ax2.set_ylim([0, 105])
ax2.grid(axis='y', alpha=0.3)

# Add value labels on bars
for bars in [bars1, bars2, bars3]:
    for bar in bars:
        height = bar.get_height()
        ax2.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.1f}%', ha='center', va='bottom', fontsize=7)

# 3. Line Chart - Tren Anggaran Pendidikan
ax3 = plt.subplot(3, 3, 3)
ax3.plot(df_anggaran['Tahun'], df_anggaran['Anggaran (Triliun Rp)'], 
         marker='o', linewidth=3, markersize=10, color='#9b59b6', label='Anggaran')
ax3.fill_between(df_anggaran['Tahun'], df_anggaran['Anggaran (Triliun Rp)'], 
                  alpha=0.3, color='#9b59b6')

for i, (tahun, anggaran) in enumerate(zip(df_anggaran['Tahun'], df_anggaran['Anggaran (Triliun Rp)'])):
    ax3.text(tahun, anggaran + 20, f'Rp {anggaran:.1f}T', 
             ha='center', fontsize=9, fontweight='bold')

ax3.set_xlabel('Tahun', fontsize=10, fontweight='bold')
ax3.set_ylabel('Anggaran (Triliun Rp)', fontsize=10, fontweight='bold')
ax3.set_title('Tren Anggaran Pendidikan 2020-2024\n(20% dari APBN)', 
              fontsize=11, fontweight='bold')
ax3.grid(True, alpha=0.3)
ax3.set_xticks(df_anggaran['Tahun'])

# 4. Bar Chart - Angka Putus Sekolah
ax4 = plt.subplot(3, 3, 4)
bars = ax4.barh(df_dropout['Jenjang'], df_dropout['Angka Putus Sekolah (%)'], 
                color=['#27ae60', '#f39c12', '#e67e22', '#c0392b'], alpha=0.8)
ax4.set_xlabel('Angka Putus Sekolah (%)', fontsize=10, fontweight='bold')
ax4.set_title('Angka Putus Sekolah per Jenjang 2023', fontsize=11, fontweight='bold')
ax4.grid(axis='x', alpha=0.3)

# Add value labels
for i, (bar, val) in enumerate(zip(bars, df_dropout['Angka Putus Sekolah (%)'])):
    ax4.text(val + 0.02, i, f'{val:.2f}%', va='center', fontsize=10, fontweight='bold')

# 5. Bar Chart - Rasio Guru:Siswa
ax5 = plt.subplot(3, 3, 5)
colors_rasio = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12']
bars = ax5.bar(df_rasio['Jenjang'], df_rasio['Rasio Guru:Siswa'], 
               color=colors_rasio, alpha=0.8, edgecolor='black', linewidth=1.5)

# Add ideal ratio line
ax5.axhline(y=20, color='red', linestyle='--', linewidth=2, label='Rasio Ideal UNESCO (SMP/SMA)')
ax5.axhline(y=25, color='orange', linestyle='--', linewidth=2, label='Rasio Ideal UNESCO (SD)')

ax5.set_ylabel('Rasio (Guru : Siswa)', fontsize=10, fontweight='bold')
ax5.set_title('Rasio Guru-Siswa 2023/2024\nvs Standar UNESCO', fontsize=11, fontweight='bold')
ax5.legend(fontsize=8, loc='upper right')
ax5.grid(axis='y', alpha=0.3)

# Add value labels
for bar in bars:
    height = bar.get_height()
    ax5.text(bar.get_x() + bar.get_width()/2., height,
            f'1:{height:.1f}', ha='center', va='bottom', fontsize=10, fontweight='bold')

# 6. Grouped Bar Chart - Kesenjangan Urban-Rural
ax6 = plt.subplot(3, 3, 6)
categories = ['Akses Internet\n(%)', 'Lama Sekolah\n(tahun)', 'APS 16-18\n(%)', 'Buta Huruf\n(%)']
urban_values = [68.4, 10.4, 78.5, 1.2]
rural_values = [48.2, 7.8, 65.3, 3.8]

x = np.arange(len(categories))
width = 0.35

bars1 = ax6.bar(x - width/2, urban_values, width, label='Perkotaan', color='#3498db', alpha=0.8)
bars2 = ax6.bar(x + width/2, rural_values, width, label='Pedesaan', color='#e67e22', alpha=0.8)

ax6.set_ylabel('Nilai', fontsize=10, fontweight='bold')
ax6.set_title('Kesenjangan Perkotaan - Pedesaan 2023', fontsize=11, fontweight='bold')
ax6.set_xticks(x)
ax6.set_xticklabels(categories, fontsize=9)
ax6.legend(fontsize=9)
ax6.grid(axis='y', alpha=0.3)

# Add value labels
for bars in [bars1, bars2]:
    for bar in bars:
        height = bar.get_height()
        ax6.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.1f}', ha='center', va='bottom', fontsize=8)

# 7. Stacked Area Chart - Komposisi Pendidikan
ax7 = plt.subplot(3, 3, 7)
# Create data for educational attainment progression
levels = ['Dasar\n(SD-SMP)', 'Menengah\n(SMA)', 'Tinggi\n(D1-S3)']
percentages = [
    df_pendidikan.iloc[2:4, 1].sum(),  # SD + SMP
    df_pendidikan.iloc[4, 1],  # SMA
    df_pendidikan.iloc[5:, 1].sum()  # Diploma + Sarjana
]

colors_stack = ['#3498db', '#e74c3c', '#2ecc71']
bars = ax7.bar(levels, percentages, color=colors_stack, alpha=0.8, edgecolor='black', linewidth=1.5)

ax7.set_ylabel('Persentase Penduduk (%)', fontsize=10, fontweight='bold')
ax7.set_title('Komposisi Pendidikan Penduduk\nBerdasarkan Jenjang', fontsize=11, fontweight='bold')
ax7.grid(axis='y', alpha=0.3)

for bar, pct in zip(bars, percentages):
    height = bar.get_height()
    ax7.text(bar.get_x() + bar.get_width()/2., height/2,
            f'{pct:.1f}%\n({pct * 200/100:.1f}M jiwa)', 
            ha='center', va='center', fontsize=10, fontweight='bold', color='white')

# 8. Heatmap - Gender Gap
ax8 = plt.subplot(3, 3, 8)
gender_data = []
for idx, row in df_aps.iterrows():
    gender_data.append([row['Laki-laki (%)'], row['Perempuan (%)'], 
                       row['Laki-laki (%)'] - row['Perempuan (%)']])

gender_df = pd.DataFrame(gender_data, 
                         columns=['Laki-laki', 'Perempuan', 'Gap'],
                         index=['7-12 (SD)', '13-15 (SMP)', '16-18 (SMA)', '19-24 (PT)'])

sns.heatmap(gender_df[['Laki-laki', 'Perempuan']], annot=True, fmt='.1f', 
            cmap='RdYlGn', center=85, ax=ax8, cbar_kws={'label': 'APS (%)'})
ax8.set_title('Gender Gap dalam Partisipasi Sekolah', fontsize=11, fontweight='bold')
ax8.set_xlabel('')
ax8.set_ylabel('Kelompok Usia', fontsize=10, fontweight='bold')

# 9. Summary Box dengan Key Metrics
ax9 = plt.subplot(3, 3, 9)
ax9.axis('off')

# Create summary text
summary_text = f"""
RINGKASAN STATISTIK UTAMA

📊 PARTISIPASI PENDIDIKAN
• APS SD (7-12 tahun): 99.2%
• APS SMP (13-15 tahun): 95.8%
• APS SMA (16-18 tahun): 72.4%
• APS PT (19-24 tahun): 26.3%

🎓 PENCAPAIAN PENDIDIKAN
• Penduduk SMA+: 44.0%
• Penduduk PT: 14.5%
• Rata-rata Lama Sekolah: 9.1 tahun

⚠️  TANTANGAN
• Dropout Tertinggi: SMK (0.83%)
• Gender Gap: 4.4% (PT)
• Gap Urban-Rural: 20.2% (Internet)

💰 ANGGARAN
• Total 2024: Rp 722.2 Triliun
• Pertumbuhan 2020-24: +42.1%
• Konsisten 20% dari APBN
"""

ax9.text(0.05, 0.95, summary_text, transform=ax9.transAxes,
         fontsize=10, verticalalignment='top', fontfamily='monospace',
         bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.5))

plt.tight_layout()
plt.savefig('/mnt/user-data/outputs/analisis_pendidikan_indonesia_dashboard.png', 
            dpi=300, bbox_inches='tight')
print("✅ Dashboard visualisasi berhasil disimpan!")

# Create individual detailed charts
# Chart 1: Detailed Education Level Distribution
fig2, ax = plt.subplots(figsize=(12, 8))
bars = ax.barh(df_pendidikan['Tingkat Pendidikan'], df_pendidikan['Jumlah (juta jiwa)'],
               color=sns.color_palette("Spectral", len(df_pendidikan)), alpha=0.8,
               edgecolor='black', linewidth=1.5)

ax.set_xlabel('Jumlah Penduduk (Juta Jiwa)', fontsize=12, fontweight='bold')
ax.set_title('DISTRIBUSI DETAIL TINGKAT PENDIDIKAN PENDUDUK INDONESIA 2023\n(Usia 15 Tahun ke Atas)', 
             fontsize=14, fontweight='bold', pad=20)
ax.grid(axis='x', alpha=0.3)

# Add value labels
for i, (bar, val, pct) in enumerate(zip(bars, df_pendidikan['Jumlah (juta jiwa)'], 
                                         df_pendidikan['Persentase'])):
    ax.text(val + 1, i, f'{val:.1f}M ({pct}%)', 
            va='center', fontsize=11, fontweight='bold')

plt.tight_layout()
plt.savefig('/mnt/user-data/outputs/detail_tingkat_pendidikan.png', 
            dpi=300, bbox_inches='tight')
print("✅ Chart detail tingkat pendidikan berhasil disimpan!")

# Chart 2: APS Trend with Gender Gap
fig3, (ax1, ax2) = plt.subplots(1, 2, figsize=(16, 6))

# Left: APS comparison
age_groups = ['7-12\n(SD)', '13-15\n(SMP)', '16-18\n(SMA)', '19-24\n(PT)']
ax1.plot(age_groups, df_aps['Laki-laki (%)'], marker='o', linewidth=3, 
         markersize=12, label='Laki-laki', color='#3498db')
ax1.plot(age_groups, df_aps['Perempuan (%)'], marker='s', linewidth=3, 
         markersize=12, label='Perempuan', color='#e74c3c')
ax1.plot(age_groups, df_aps['APS (%)'], marker='^', linewidth=3, 
         markersize=12, label='Rata-rata', color='#2ecc71', linestyle='--')

ax1.fill_between(range(len(age_groups)), 
                  df_aps['Laki-laki (%)'], 
                  df_aps['Perempuan (%)'], 
                  alpha=0.2, color='gray', label='Gender Gap')

ax1.set_ylabel('Angka Partisipasi Sekolah (%)', fontsize=12, fontweight='bold')
ax1.set_xlabel('Kelompok Usia', fontsize=12, fontweight='bold')
ax1.set_title('Tren APS Berdasarkan Gender 2023', fontsize=13, fontweight='bold')
ax1.legend(fontsize=11)
ax1.grid(True, alpha=0.3)
ax1.set_ylim([20, 105])

# Add value annotations
for i, (age, male, female) in enumerate(zip(age_groups, 
                                             df_aps['Laki-laki (%)'], 
                                             df_aps['Perempuan (%)'])):
    ax1.text(i, male + 2, f'{male:.1f}%', ha='center', fontsize=9)
    ax1.text(i, female - 3, f'{female:.1f}%', ha='center', fontsize=9)

# Right: Gender gap bar chart
gender_gaps = df_aps['Laki-laki (%)'] - df_aps['Perempuan (%)']
colors_gap = ['green' if x < 2 else 'orange' if x < 3 else 'red' for x in gender_gaps]
bars = ax2.bar(age_groups, gender_gaps, color=colors_gap, alpha=0.7, edgecolor='black', linewidth=1.5)

ax2.set_ylabel('Selisih Persentase (% poin)', fontsize=12, fontweight='bold')
ax2.set_xlabel('Kelompok Usia', fontsize=12, fontweight='bold')
ax2.set_title('Kesenjangan Gender dalam Akses Pendidikan', fontsize=13, fontweight='bold')
ax2.axhline(y=0, color='black', linestyle='-', linewidth=1)
ax2.grid(axis='y', alpha=0.3)

# Add value labels and interpretation
for i, (bar, gap) in enumerate(zip(bars, gender_gaps)):
    height = bar.get_height()
    ax2.text(bar.get_x() + bar.get_width()/2., height + 0.1,
            f'+{gap:.1f}%', ha='center', va='bottom', fontsize=10, fontweight='bold')

# Add legend for colors
green_patch = mpatches.Patch(color='green', label='Gap Kecil (<2%)')
orange_patch = mpatches.Patch(color='orange', label='Gap Sedang (2-3%)')
red_patch = mpatches.Patch(color='red', label='Gap Besar (>3%)')
ax2.legend(handles=[green_patch, orange_patch, red_patch], fontsize=10)

fig3.suptitle('ANALISIS GENDER GAP DALAM PENDIDIKAN INDONESIA 2023', 
              fontsize=15, fontweight='bold', y=1.02)
plt.tight_layout()
plt.savefig('/mnt/user-data/outputs/gender_gap_analysis.png', 
            dpi=300, bbox_inches='tight')
print("✅ Chart analisis gender gap berhasil disimpan!")

print("\n" + "="*80)
print("SEMUA VISUALISASI BERHASIL DIBUAT!")
print("="*80)
print("\nFile yang telah dibuat:")
print("1. analisis_pendidikan_indonesia_dashboard.png - Dashboard lengkap 9 chart")
print("2. detail_tingkat_pendidikan.png - Detail distribusi pendidikan")
print("3. gender_gap_analysis.png - Analisis kesenjangan gender")
print("\n✅ Semua file tersimpan di /mnt/user-data/outputs/")

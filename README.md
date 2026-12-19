# Analisis Efisiensi Binary Search (Iteratif vs Rekursif)

Web dashboard interaktif untuk Tugas Besar **Analisis Kompleksitas Algoritma (AKA)** yang membandingkan performa waktu eksekusi (**running time**) dan jumlah langkah antara algoritma **Binary Search Iteratif** dan **Binary Search Rekursif**.

🔗 **Live Demo:** [https://ykfz1.github.io/Tubes-AKA-BinarySearch/](https://ykfz1.github.io/Tubes-AKA-BinarySearch/)

---

## 📸 Preview Dashboard
![Preview Dashboard](preview.png)

*(Ambil screenshot halaman web terbaru, simpan dengan nama `preview.png` di folder utama repo ini agar gambar tampil otomatis.)*

---

## ✨ Fitur Utama
- **Dataset Bawaan & Upload CSV BPS**: Menggunakan data bawaan 35 Kab/Kota Jawa Tengah serta mendukung upload file CSV BPS asli (otomatis mendeteksi kolom total & mengurutkan *ascending*).
- **Benchmark Multi-Skenario**: Pengujian pada berbagai ukuran masukan (`n`) mulai dari `10` hingga `100.000` untuk skenario *Best Case*, *Average Case*, dan *Worst Case*.
- **Grafik & Tabel Perbandingan**: Visualisasi *running time* (Chart.js) dan tabel perbandingan Iteratif vs Rekursif lengkap dengan **kesimpulan otomatis**.
- **Export Hasil**: Unduh grafik sebagai **PNG** dan tabel hasil benchmark sebagai **CSV**.
- **Visualisasi Langkah (Step-by-Step Trace)**: Menampilkan pergeseran pointer `low`, `mid`, dan `high` di setiap iterasi pencarian.
- **Modal Teori & Kompleksitas**: Ringkasan konsep *Divide & Conquer* dan tabel kompleksitas waktu/ruang $O(1)$ vs $O(\log n)$.
- **Modal Dataset Lengkap**: Melihat seluruh daftar wilayah yang sedang aktif dengan fitur pencarian *real-time*.
- **Efek Suara Interaktif (SFX Toggle)**: Efek audio halus berbasis Web Audio API yang dapat dinyalakan/dimatikan.

---

## 🚀 Cara Penggunaan
1. Buka [Live Demo](https://ykfz1.github.io/Tubes-AKA-BinarySearch/) atau jalankan file `index.html` secara lokal di browser.
2. Gunakan dataset bawaan BPS atau unggah file `.csv` milik sendiri pada **Panel 1**.
3. Tentukan ukuran masukan (`n`), algoritma, dan skenario pencarian (*Best / Average / Worst Case*).
4. Klik **▶ Jalankan Benchmark Grafik** untuk melihat hasil grafik, tabel, kesimpulan otomatis, dan **Step-by-Step Trace**.
5. Gunakan tombol **📊 Data**, **📖 Teori**, dan **ℹ️ Info Tim** di bagian header untuk eksplorasi tambahan.

---

## 👥 Tim Pengembang
- **Muhamad Mirza Agusta**
- **Habil**
- **Devia**

---

## 🛠️ Teknologi yang Digunakan
- HTML5, CSS3 (Custom Neo-Brutalism / Mixpanel-inspired UI)
- JavaScript (Vanilla JS & Web Audio API)
- [Chart.js](https://www.chartjs.org/) untuk visualisasi grafik

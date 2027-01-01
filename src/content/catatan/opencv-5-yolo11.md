---
title: 'Ketika OpenCV 5 menghapus Caffe: migrasi ke YOLO11 ONNX'
summary: 'Model lama berhenti dimuat setelah OpenCV 5 menghapus importer Caffe. Migrasi ke YOLO11 di ONNX Runtime memberi alasan untuk menulis preprocessing, NMS, dan gerbang verifikasi sendiri.'
date: 2026-08-18
topic: 'Computer vision'
tags: ['Python', 'OpenCV', 'ONNX Runtime', 'YOLO11']
reading: 7
---

Proyek deteksi objek saya sebelumnya memuat model dengan `cv2.dnn.readNetFromCaffe()`. Setelah lingkungan diperbarui ke OpenCV 5, baris itu tidak lagi punya importer yang dituju: dukungan Caffe dihapus. Kode lama gagal, dan tidak ada jalan pintas untuk tetap memakai model yang sama.

Pilihannya dua: menurunkan versi OpenCV (menunda masalah) atau mengganti model dan runtime. Saya memilih yang kedua, dengan YOLO11n dalam format ONNX di atas ONNX Runtime.

## Model kecil, kelas banyak

`yolo11n.onnx` berukuran sekitar 10,9 MB dan mencakup 80 kelas COCO. Ukuran itu penting karena pipeline berjalan di CPU, tanpa GPU. Deteksi orang menjadi keluaran utama; kelas lain tetap tersedia untuk kebutuhan lain.

## Preprocessing yang ditulis sendiri

Model ONNX mengharapkan input 640×640 dengan rasio aspek yang dipertahankan (letterbox), bukan sekadar `resize`. Tiga langkahnya:

1. skala gambar agar sisi terpanjang menjadi 640;
2. tempelkan di kanvas 640×640 dengan padding abu-abu (114,114,114);
3. ubah ke NCHW, normalisasi ke 0–1, dan ubah format warna ke RGB.

```python
def letterbox(image, size=640, color=(114, 114, 114)):
    h, w = image.shape[:2]
    scale = size / max(h, w)
    nh, nw = round(h * scale), round(w * scale)

    resized = cv2.resize(image, (nw, nh), interpolation=cv2.INTER_LINEAR)
    canvas = np.full((size, size, 3), color, dtype=np.uint8)

    top = (size - nh) // 2
    left = (size - nw) // 2
    canvas[top:top + nh, left:left + nw] = resized

    return canvas, scale, left, top
```

NMS juga ditulis tangan: urutkan berdasarkan confidence, ambil kotak tertinggi, buang kotak lain yang IoU-nya melewati ambang 0,45, ulangi. Ini sekitar tiga puluh baris, tetapi membuat perilakunya jelas ketika harus dijelaskan atau diperbaiki.

## Gerbang verifikasi, bukan klaim

Bagian yang paling sering dilewati saat migrasi adalah membuktikan bahwa migrasi itu berhasil. Saya menambahkan `verify_detection.py` yang:

- memuat model dan gagal dengan pesan jelas kalau input/output tidak sesuai;
- mendeteksi objek pada gambar nyata dan memastikan ada minimal satu deteksi;
- menjalankan mode video tanpa jendela (`--headless`) supaya bisa dipakai di server;
- memindai kode dan gagal bila masih ada importer Caffe atau TensorFlow yang tersisa.

Dengan begitu, migrasi bukan sekadar "kode berjalan", tetapi "kode berjalan tanpa ketergantungan lama dan membuktikan deteksi pada data nyata".

## Optimasi yang diukur

Setelah mendeteksi orang, saya membandingkan waktu pencarian wajah di seluruh gambar dengan pencarian hanya di area orang (ROI). Berikut waktu per frame di CPU dalam milidetik (ms):

| Orang | Sebelum | Sesudah | Rasio |
| --- | --- | --- | --- |
| 1 | 464,8 ms | 257,4 ms | 1,8× |
| 10 | 2.186,5 ms | 1.009,7 ms | 2,2× |

Dengan 10 orang per frame, waktu turun dari 2.186,5 ms menjadi 1.009,7 ms. Percepatannya sekitar 2,2× pada skenario ini. Saya memakai pengukuran tersebut untuk menentukan jumlah frame yang diproses per detik dalam mode video.

## Laporan yang berani bilang gagal

Di atas deteksi orang ada pipeline wajah: YuNet, dua model ViT untuk usia dan gender, tracker IoU, median temporal, dan histeresis. Pipeline ini punya laporan per tahap, dan tidak semuanya lulus.

Salah satunya: `STAGE2_FULLFRAME_YUNET_REPORT.md` mencatat verdict **"STAGE 2 IS NOT ACCEPTED"**. Cakupan deteksi wajah mode full-frame adalah 71,4%, di bawah ambang 78,6% yang disepakati. Karena itu default CLI tetap memakai mode yang lebih terbatas. Audit internal mencatat skor 92/100 dengan catatan terbuka. Skor ini bukan ukuran akurasi model.

Menuliskan kegagalan di laporan terasa tidak nyaman, tetapi jauh lebih berguna dibandingkan meratifikasi default baru berdasarkan hasil yang belum lewat gerbang.

## Pelajaran untuk migrasi berikutnya

Migrasi dependensi besar hampir selalu terasa seperti tugas mekanis: ganti nama fungsi, jalankan ulang. Yang membuatnya berhasil di sini adalah tiga hal yang tidak mekanis — menulis preprocessing sendiri sehingga bisa dijelaskan, gerbang yang gagal dengan lantang, dan laporan yang berani menandai tahap yang belum memenuhi syarat.

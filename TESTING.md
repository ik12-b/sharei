# Manual Test Checklist (Hotspot)

## Setup
- Desktop Windows buat hotspot Wi-Fi.
- Android connect ke hotspot yang sama.
- Jalankan desktop app: `npm run dev` (atau installer build).
- Catat `URL` dan `PIN` yang tampil di desktop app.
- Di Android, buka URL (scan QR atau ketik).

## PIN/Auth
- Coba `Refresh` tanpa PIN: harus ditolak.
- Masukkan PIN yang salah, `Refresh`: harus ditolak.
- Masukkan PIN benar, `Refresh`: harus menampilkan list file (mungkin kosong).

## Upload (Android -> Desktop)
- Upload 1 file kecil (mis. foto): harus selesai, muncul di list.
- Upload beberapa file sekaligus: progress berjalan per file, semua selesai.
- Upload file besar (uji bertahap, mis. 1GB dulu): pastikan progress stabil.

## Resume Upload (tus)
- Mulai upload file agak besar.
- Matikan Wi-Fi Android sebentar lalu nyalakan lagi.
- Pastikan upload lanjut (resume) dan tidak restart dari 0 (tus behavior).

## Download (Desktop -> Android)
- Di Android: `Refresh` lalu klik `Download` pada file yang sudah selesai.
- Download harus mulai di browser/tab baru.

## Resume Download (Range)
- Mulai download file besar.
- Putuskan Wi-Fi, sambungkan lagi.
- Perilaku resume tergantung browser; minimal endpoint harus melayani `Range` (cek via download manager bila perlu).

## Upload Folder (Desktop -> Desktop server, via zip)
- Di desktop app, isi PIN (boleh isi PIN yang tampil, agar konsisten).
- Klik `Pick Folder (zip)` dan pilih folder kecil.
- Setelah selesai, `Refresh` dan pastikan ada file `.zip` baru.
- Download zip ke Android dan verifikasi isi zip benar.

## Regression/Edge
- Nama file dengan spasi & karakter khusus: upload + download ok.
- Upload file dengan nama sama 2x: harus muncul sebagai upload terpisah (karena tus id berbeda).


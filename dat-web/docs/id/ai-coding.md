# Vibe coding dengan AI

Kedua prompt berikut meminta AI menghubungkan layanan Spring Boot ke DAT CMS yang berjalan secara lokal. CMS menyimpan sertifikat dalam basis data SQLite lokal. Jika `DB_URI` tidak diatur, berkas yang digunakan adalah `./data/data.db`. Layanan Spring Boot mengambil sertifikat khusus verifikasi melalui API CMS untuk memverifikasi DAT pada permintaan yang masuk.

Untuk penggunaan di lingkungan produksi, Anda perlu memasang sendiri DAT CMS, mengatur basis data penyimpan sertifikat, dan mengonfigurasi token akses untuk setiap peran. Cara menjalankan server dan nilai konfigurasinya tersedia di [panduan konfigurasi DAT CMS](./svc/docker-saro-lab-dat-cms).

## Implementasi sederhana

Gunakan prompt ini untuk membuat struktur dasar dengan cepat.

```text
Saya menggunakan Kotlin dan Spring Boot.
Tambahkan autentikasi DAT ke Spring Security.

Pertama, baca https://dat.saro.me/llms.txt lalu periksa
spesifikasi DAT dan cara menggunakan pustaka resmi.

Verifikasi Bearer token pada header Authorization,
dan jika autentikasi berhasil, masukkan informasi pengguna ke SecurityContext.

Saya sudah menjalankan DAT CMS secara lokal dan menyimpan sertifikat di SQLite.
Layanan penerbit menandatangani DAT dengan ML-DSA-65.
Server Spring ini mengambil sertifikat khusus verifikasi melalui API CMS untuk memverifikasi DAT.

Cari terlebih dahulu alamat server CMS dan konfigurasi token di dalam proyek.
Jika tidak ditemukan, tanyakan kepada saya. Jangan membuat nilai sendiri.

Gunakan pustaka DAT resmi untuk Java/Kotlin dan terapkan
sesuai struktur proyek serta gaya kode yang sudah ada.
```

## Implementasi terperinci

Gunakan prompt ini untuk menentukan secara rinci cara autentikasi dan penanganan kesalahan.

```text
Proyek ini menggunakan Kotlin, Spring Boot, dan Spring Security.
Periksa konfigurasi keamanan saat ini, lalu tambahkan autentikasi DAT.
DAT CMS yang sedang berjalan secara lokal menyimpan sertifikat di SQLite.
Layanan penerbit menandatangani DAT dengan ML-DSA-65.

Pertama, baca https://dat.saro.me/llms.txt lalu periksa
spesifikasi DAT, metode sinkronisasi sertifikat, dan API pustaka resmi.

Ketentuan implementasinya sebagai berikut.

- Baca DAT dari header Authorization: Bearer.
- Jika DAT tidak ada, lanjutkan sebagai permintaan anonim.
- Jika DAT tidak valid atau kedaluwarsa, respons dengan 401.
- Jika verifikasi berhasil, masukkan ID dan hak akses pengguna ke SecurityContext.
- Baca dari plain hanya nilai yang boleh diketahui publik.
- Baca ID dan hak akses pengguna dari data secure yang sudah diverifikasi.
- Server ini hanya memverifikasi, jadi gunakan sertifikat verify-only dari DAT CMS.
- Ambil alamat CMS dan token melalui variabel lingkungan.
- Jika sinkronisasi sertifikat gagal saat startup, gagalkan juga startup aplikasi.
- Perbarui sertifikat secara otomatis selama berjalan dan tutup manajer saat berhenti.
- Bedakan penyebab kegagalan melalui kode kesalahan DAT, bukan pesan kesalahan.
- Jangan mencatat DAT asli, token CMS, atau data pribadi ke log.

Pertama, periksa konfigurasi Spring Security serta struktur pengguna dan hak akses dalam proyek.
Jika alamat CMS, variabel lingkungan token, atau format data secure tidak dapat diketahui, tanyakan sebelum melakukan implementasi.
Gunakan hanya API publik dari pustaka DAT resmi untuk Java/Kotlin.

Sebelum mengubah kode, jelaskan secara singkat alur autentikasi dan berkas yang akan diubah.
```

## Contoh mana yang sebaiknya dipilih?

- Jika Anda ingin mulai dengan kode yang dapat dijalankan, gunakan **Implementasi sederhana**.
- Untuk mengimplementasikan penanganan permintaan anonim, kegagalan verifikasi, dan pembaruan sertifikat, gunakan **Implementasi terperinci**.

Jika AI bertanya, berikan terlebih dahulu alamat CMS, nama variabel lingkungan yang memuat token, dan informasi pengguna yang akan disimpan dalam `secure`.

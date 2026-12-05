---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT adalah format token akses untuk autentikasi tanpa penyimpanan status sesi.",
    sessionUse: "Server memverifikasi token pada setiap permintaan tanpa menyimpan catatan sesi. Token dapat memuat data publik dan data terenkripsi sekaligus.",
    quantumTitle: "Dukungan tanda tangan pascakuantum",
    quantumNote: "DAT kini mendukung tanda tangan digital pascakuantum ML-DSA.",
    demoTitle: "Demo sertifikat",
    start: "Mengenal DAT",
    startNote: "Penjelasan berurutan tentang peran token, sertifikat, layanan penerbit, dan layanan pemverifikasi.",
    specification: "Spesifikasi token",
    structure: "Struktur DAT",
    wireNote: "DAT adalah string ASCII dengan bidang yang dipisahkan oleh titik (.). Setiap bidang muncul satu kali dalam urutan tetap, dan tanda tangan memastikan bahwa bidang sebelumnya dikirim persis seperti aslinya.",
    sdk: "Contoh kode menurut bahasa",
    flow: "Alur penggunaan",
    certificates: "Sertifikat menggabungkan metode penandatanganan dan enkripsi token, kunci, periode penerbitan, serta TTL. Dengan DAT CMS, layanan dapat menyinkronkan sertifikat lengkap atau sertifikat khusus verifikasi tanpa membagikan sertifikat secara manual ke setiap layanan.",
    flowNote: "Seperti pada JWT, klien menyertakan token dalam permintaan berikutnya. Layanan penerbit membuat DAT dengan sertifikat lengkap, sedangkan layanan pemverifikasi memeriksanya dengan sertifikat khusus verifikasi. DAT CMS bersifat opsional; lingkungan yang membagikan sertifikat secara langsung dapat hanya menggunakan manajer lokal pada klien.",
};

const fields = [
    {name: 'expire', type: 'uint64 (desimal)', note: 'Unix time saat DAT kedaluwarsa.'},
    {name: 'cid', type: 'uint64 (heksadesimal)', note: 'ID sertifikat yang digunakan untuk verifikasi.'},
    {name: 'plain', type: 'Base64Url', note: 'Byte publik yang tidak dienkripsi.'},
    {name: 'secure', type: 'Base64Url', note: 'Byte yang dilindungi dengan AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Tanda tangan yang memverifikasi seluruh bidang sebelumnya.'},
];

const features = [
    {title: 'Kedaluwarsa menjadi bagian spesifikasi', desc: 'Setiap DAT memiliki waktu kedaluwarsa. Masa berlaku token tidak perlu ditafsirkan secara terpisah oleh setiap aplikasi.'},
    {title: 'Memisahkan area publik dan terenkripsi', desc: 'Simpan nilai yang diperlukan untuk routing di plain, dan nilai yang tidak boleh terekspos di secure.'},
    {title: 'Memilih kunci melalui sertifikat', desc: 'cid pada token menunjuk sertifikat yang harus memverifikasinya. Token lama tetap dapat diverifikasi selama rotasi kunci.'},
    {title: 'Layanan tidak saling meminta informasi langsung', desc: 'Jika setiap layanan memiliki sertifikat yang sama, server penerbit dan server pemverifikasi dapat dioperasikan secara terpisah.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Pengguna', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Membuat dan menyimpan sertifikat', 'Mengirim sertifikat ke layanan']}"
    :service="{servers: [
        {label: 'Layanan penerbit', kind: 'issuer', icon: 'login', request: 'Permintaan autentikasi', response: 'Penerbitan DAT', sync: 'Sinkronisasi sertifikat yang dapat menerbitkan'},
        {label: 'Layanan pemverifikasi', kind: 'verifier', icon: 'apps', request: 'Permintaan dengan DAT', response: 'Respons setelah verifikasi', sync: 'Sinkronisasi sertifikat khusus verifikasi'},
    ]}"
/>

</template>
</JournalHome>

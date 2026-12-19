<?php

namespace Modules\Ide\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\Ide\Models\Ide;

class IdeDatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $userIds = User::query()->pluck('id')->all();

        $data = [
            ['Halte Pintar dengan Info Bus Real-time', 'Transportasi', 'Dago, Kota Bandung', 'Pasang layar informasi kedatangan bus dan angkot di halte utama agar warga tidak menunggu tanpa kepastian.', 'Diproses'],
            ['Bank Sampah Digital Tingkat RW', 'Lingkungan', 'Cicendo, Kota Bandung', 'Aplikasi sederhana untuk mencatat setoran sampah warga dan menukarnya dengan poin yang bisa dibelanjakan.', 'Diajukan'],
            ['Sensor Peringatan Dini Banjir Sungai', 'Teknologi', 'Dayeuhkolot, Kabupaten Bandung', 'Pasang sensor ketinggian air di titik rawan dan kirim notifikasi otomatis ke warga sekitar.', 'Diterima'],
            ['Kelas Literasi Digital untuk Lansia', 'Pendidikan', 'Coblong, Kota Bandung', 'Kelas rutin di balai warga untuk mengajarkan lansia memakai layanan publik digital dengan aman.', 'Realisasi Ide'],
            ['Posko Kesehatan Keliling Akhir Pekan', 'Kesehatan', 'Ujungberung, Kota Bandung', 'Mobil posko kesehatan yang berkeliling kelurahan setiap akhir pekan untuk pemeriksaan dasar gratis.', 'Selesai'],
            ['Pasar UMKM Online Kelurahan', 'Ekonomi', 'Antapani, Kota Bandung', 'Etalase digital bersama bagi pelaku UMKM kelurahan supaya produk lokal mudah ditemukan warga.', 'Diajukan'],
        ];

        foreach ($data as $i => [$judul, $kategori, $lokasi, $deskripsi, $status]) {
            Ide::create([
                'user_id' => $userIds[$i % count($userIds)],
                'judul' => $judul,
                'kategori' => $kategori,
                'lokasi' => $lokasi,
                'deskripsi' => $deskripsi,
                'status' => $status,
            ]);
        }
    }
}
<?php

namespace Modules\Dokumen\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Modules\Dokumen\Models\Dokumen;

class DokumenDatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $userIds = User::query()->pluck('id')->all();

        $data = [
            ['Kajian Halte Pintar Kota Bandung', 'Transportasi', 'Ringkasan kajian kebutuhan dan biaya pemasangan halte pintar di koridor utama.'],
            ['Proposal Bank Sampah Digital RW', 'Lingkungan', 'Rancangan alur setor sampah, poin warga, dan peran pengurus RW.'],
            ['Naskah Sensor Banjir Dayeuhkolot', 'Teknologi', 'Spesifikasi sensor, titik pemasangan, dan skema notifikasi peringatan dini.'],
            ['Modul Literasi Digital Lansia', 'Pendidikan', 'Materi kelas literasi digital sederhana untuk lansia di balai warga.'],
            ['Rencana Posko Kesehatan Keliling', 'Kesehatan', 'Jadwal rute, kebutuhan tenaga, dan layanan dasar posko kesehatan keliling.'],
        ];

        foreach ($data as $i => [$judul, $kategori, $ringkasan]) {
            $nomor = $i + 1;
            $path = "dokumen/berkas/contoh-{$nomor}.pdf";

            Storage::disk('public')->put($path, $this->pdfSederhana("Contoh Dokumen Ide {$nomor}"));

            Dokumen::create([
                'user_id' => $userIds[$i % count($userIds)],
                'judul' => $judul,
                'kategori' => $kategori,
                'ringkasan' => $ringkasan,
                'gambar' => null,
                'dokumen' => $path,
                'nama_dokumen' => "contoh-{$nomor}.pdf",
            ]);
        }
    }

    private function pdfSederhana(string $teks): string
    {
        $stream = "BT /F1 16 Tf 20 70 Td ({$teks}) Tj ET";

        return "%PDF-1.4\n"
            ."1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n"
            ."2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n"
            ."3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n"
            .'4 0 obj<</Length '.strlen($stream).">>stream\n{$stream}\nendstream endobj\n"
            ."5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\n"
            ."trailer<</Root 1 0 R/Size 6>>\n%%EOF";
    }
}
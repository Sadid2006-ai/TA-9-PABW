<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Modules\Dokumen\Models\Dokumen;
use Modules\Ide\Models\Ide;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        $totalIde = Ide::count();
        $totalDokumen = Dokumen::count();
        $ideSelesai = Ide::where('status', 'Selesai')->count();
        $ideDiproses = Ide::whereIn('status', ['Diproses', 'Diterima', 'Realisasi Ide'])->count();

        $ideTerbaru = Ide::with('user:id,name')
            ->latest()
            ->limit(5)
            ->get(['id', 'user_id', 'judul', 'kategori', 'lokasi', 'status', 'created_at']);

        $dokumenTerbaru = Dokumen::with('user:id,name')
            ->latest()
            ->limit(5)
            ->get(['id', 'user_id', 'judul', 'kategori', 'nama_dokumen', 'created_at']);

        return Inertia::render('dashboard', [
            'statistik' => [
                'totalIde' => $totalIde,
                'ideDiproses' => $ideDiproses,
                'ideSelesai' => $ideSelesai,
                'totalDokumen' => $totalDokumen,
            ],
            'ideTerbaru' => $ideTerbaru,
            'dokumenTerbaru' => $dokumenTerbaru,
        ]);
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

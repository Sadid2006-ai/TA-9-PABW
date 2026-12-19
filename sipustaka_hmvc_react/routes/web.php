<?php

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Modules\Buku\Models\Buku;
use Modules\Peminjaman\Models\Peminjaman;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function (Request $request) {
        $isAdmin = $request->user()?->role === 'admin';

        return Inertia::render('dashboard', [
            'stats' => [
                'totalBuku' => Buku::count(),
                'totalStok' => (int) Buku::sum('stok'),
                'peminjamanAktif' => Peminjaman::where('status', 'Dipinjam')->count(),
                'totalUser' => $isAdmin ? User::count() : null,
            ],
            'peminjamanTerbaru' => Peminjaman::query()
                ->latest('id')
                ->limit(5)
                ->get(['id', 'nama_peminjam', 'judul_buku', 'tanggal_pinjam', 'tanggal_kembali', 'status']),
        ]);
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

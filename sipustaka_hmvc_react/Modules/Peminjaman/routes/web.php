<?php

use Illuminate\Support\Facades\Route;
use Modules\Peminjaman\Http\Controllers\PeminjamanController;

// dapat diakses admin maupun user
Route::middleware('auth')->prefix('peminjaman')->group(function () {
    Route::get('/', [PeminjamanController::class, 'page'])->name('peminjaman.index');
    Route::get('list', [PeminjamanController::class, 'list'])->name('peminjaman.list');
    Route::post('/', [PeminjamanController::class, 'store'])->name('peminjaman.store');
    Route::get('{peminjaman}', [PeminjamanController::class, 'show'])->name('peminjaman.show');
    Route::put('{peminjaman}', [PeminjamanController::class, 'update'])->name('peminjaman.update');
    Route::delete('{peminjaman}', [PeminjamanController::class, 'destroy'])->name('peminjaman.destroy');
});
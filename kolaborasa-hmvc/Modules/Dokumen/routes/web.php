<?php

use Illuminate\Support\Facades\Route;
use Modules\Dokumen\Http\Controllers\DokumenController;

Route::middleware(['auth', 'verified'])->prefix('dokumen')->name('dokumen.')->group(function () {
    Route::middleware('role:admin,user')->group(function () {
        Route::get('/', [DokumenController::class, 'index'])->name('index');
        Route::get('/data', [DokumenController::class, 'data'])->name('data');
        Route::post('/', [DokumenController::class, 'store'])->name('store');
        Route::put('/{dokumen}', [DokumenController::class, 'update'])->name('update');
    });

    // Hapus dokumen hanya untuk admin
    Route::delete('/{dokumen}', [DokumenController::class, 'destroy'])
        ->middleware('role:admin')
        ->name('destroy');
});
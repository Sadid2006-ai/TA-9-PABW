<?php

use Illuminate\Support\Facades\Route;
use Modules\Ide\Http\Controllers\IdeController;

Route::middleware(['auth', 'verified'])->prefix('ide')->name('ide.')->group(function () {
    Route::middleware('role:admin,user')->group(function () {
        Route::get('/', [IdeController::class, 'index'])->name('index');
        Route::get('/create', [IdeController::class, 'create'])->name('create');
        Route::post('/', [IdeController::class, 'store'])->name('store');
        Route::get('/{ide}/edit', [IdeController::class, 'edit'])->name('edit');
        Route::put('/{ide}', [IdeController::class, 'update'])->name('update');
        Route::delete('/{ide}', [IdeController::class, 'destroy'])->name('destroy');
    });

    // Hanya admin (pemerintah) yang boleh menilai/mengubah status ide
    Route::patch('/{ide}/status', [IdeController::class, 'updateStatus'])
        ->middleware('role:admin')
        ->name('status');
});
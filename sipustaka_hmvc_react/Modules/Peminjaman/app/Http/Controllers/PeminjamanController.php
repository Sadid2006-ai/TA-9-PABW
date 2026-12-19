<?php

namespace Modules\Peminjaman\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Peminjaman\Http\Requests\PeminjamanRequest;
use Modules\Peminjaman\Models\Peminjaman;

class PeminjamanController extends Controller
{
    // Halaman Inertia; seluruh data diambil lewat fetch()
    public function page()
    {
        return Inertia::render('Peminjaman::Index');
    }

    public function list(): JsonResponse
    {
        return response()->json(['data' => Peminjaman::latest('id')->get()]);
    }

    public function show(Peminjaman $peminjaman): JsonResponse
    {
        return response()->json(['data' => $peminjaman]);
    }

    public function store(PeminjamanRequest $request): JsonResponse
    {
        $data = $request->safe()->except('bukti');

        if ($request->hasFile('bukti')) {
            $data['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }

        $item = Peminjaman::create($data);

        return response()->json([
            'message' => 'Data peminjaman berhasil ditambahkan.',
            'data' => $item,
        ], 201);
    }

    public function update(PeminjamanRequest $request, Peminjaman $peminjaman): JsonResponse
    {
        $data = $request->safe()->except('bukti');

        if ($request->hasFile('bukti')) {
            // ganti berkas: hapus yang lama dari storage
            if ($peminjaman->bukti_path) {
                Storage::disk('public')->delete($peminjaman->bukti_path);
            }
            $data['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }

        $peminjaman->update($data);

        return response()->json([
            'message' => 'Data peminjaman berhasil diubah.',
            'data' => $peminjaman->fresh(),
        ]);
    }

    public function destroy(Peminjaman $peminjaman): JsonResponse
    {
        if ($peminjaman->bukti_path) {
            Storage::disk('public')->delete($peminjaman->bukti_path);
        }

        $peminjaman->delete();

        return response()->json(['message' => 'Data peminjaman berhasil dihapus.']);
    }
}
<?php

namespace Modules\Dokumen\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Dokumen\Http\Requests\DokumenRequest;
use Modules\Dokumen\Models\Dokumen;

class DokumenController extends Controller
{
    /** Halaman React (kerangka). Datanya diambil lewat AJAX dari data(). */
    public function index(): Response
    {
        return Inertia::render('dokumen/index', ['kategori' => Dokumen::KATEGORI]);
    }

    public function data(): JsonResponse
    {
        $items = Dokumen::with('user:id,name')->latest()->get()->map(fn (Dokumen $d) => $this->ubah($d));

        return response()->json(['data' => $items]);
    }

    public function store(DokumenRequest $request): JsonResponse
    {
        $data = $request->validated();
        $berkas = $request->file('dokumen');

        $data['user_id'] = $request->user()->id;
        $data['nama_dokumen'] = $berkas->getClientOriginalName();
        $data['dokumen'] = $berkas->store('dokumen/berkas', 'public');

        if ($request->hasFile('gambar')) {
            $data['gambar'] = $request->file('gambar')->store('dokumen/gambar', 'public');
        } else {
            unset($data['gambar']);
        }

        $dokumen = Dokumen::create($data);

        return response()->json([
            'message' => 'Dokumen berhasil ditambahkan.',
            'data' => $this->ubah($dokumen->load('user:id,name')),
        ], 201);
    }

    public function update(DokumenRequest $request, Dokumen $dokumen): JsonResponse
    {
        $this->pastikanPemilik($request, $dokumen);

        $data = $request->validated();

        if ($request->hasFile('dokumen')) {
            Storage::disk('public')->delete($dokumen->dokumen);
            $berkas = $request->file('dokumen');
            $data['nama_dokumen'] = $berkas->getClientOriginalName();
            $data['dokumen'] = $berkas->store('dokumen/berkas', 'public');
        } else {
            unset($data['dokumen']);
        }

        if ($request->hasFile('gambar')) {
            if ($dokumen->gambar) {
                Storage::disk('public')->delete($dokumen->gambar);
            }
            $data['gambar'] = $request->file('gambar')->store('dokumen/gambar', 'public');
        } else {
            unset($data['gambar']);
        }

        $dokumen->update($data);

        return response()->json([
            'message' => 'Dokumen berhasil diperbarui.',
            'data' => $this->ubah($dokumen->load('user:id,name')),
        ]);
    }

    public function destroy(Dokumen $dokumen): JsonResponse
    {
        Storage::disk('public')->delete(array_filter([$dokumen->dokumen, $dokumen->gambar]));
        $dokumen->delete();

        return response()->json(['message' => 'Dokumen berhasil dihapus.']);
    }

    private function pastikanPemilik(Request $request, Dokumen $dokumen): void
    {
        $user = $request->user();

        abort_unless($user->isAdmin() || $dokumen->user_id === $user->id, 403, 'Anda hanya boleh mengubah dokumen milik sendiri.');
    }

    private function ubah(Dokumen $d): array
    {
        return [
            'id' => $d->id,
            'user_id' => $d->user_id,
            'judul' => $d->judul,
            'kategori' => $d->kategori,
            'ringkasan' => $d->ringkasan,
            'url_gambar' => $d->gambar ? '/storage/'.$d->gambar : null,
            'url_dokumen' => '/storage/'.$d->dokumen,
            'nama_dokumen' => $d->nama_dokumen,
            'pengunggah' => $d->user?->name,
            'dibuat' => $d->created_at?->format('d/m/Y'),
        ];
    }
}
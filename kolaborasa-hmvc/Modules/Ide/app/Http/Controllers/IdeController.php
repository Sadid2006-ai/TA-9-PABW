<?php

namespace Modules\Ide\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Ide\Http\Requests\IdeRequest;
use Modules\Ide\Models\Ide;

class IdeController extends Controller
{
    public function index(Request $request): Response
    {
        $q = $request->string('q')->toString();

        $ide = Ide::with('user:id,name')
            ->when($q !== '', function ($query) use ($q) {
                $query->where(function ($w) use ($q) {
                    $w->where('judul', 'like', "%{$q}%")->orWhere('lokasi', 'like', "%{$q}%");
                });
            })
            ->latest()
            ->paginate(6)
            ->withQueryString();

        return Inertia::render('ide/index', [
            'ide' => $ide,
            'filters' => ['q' => $q],
            'statusList' => Ide::STATUS,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('ide/create', ['kategori' => Ide::KATEGORI]);
    }

    public function store(IdeRequest $request): RedirectResponse
    {
        Ide::create([...$request->validated(), 'user_id' => $request->user()->id]);

        return redirect()->route('ide.index')->with('success', 'Ide berhasil ditambahkan.');
    }

    public function edit(Request $request, Ide $ide): Response
    {
        $this->pastikanPemilik($request, $ide);

        return Inertia::render('ide/edit', [
            'ide' => $ide,
            'kategori' => Ide::KATEGORI,
        ]);
    }

    public function update(IdeRequest $request, Ide $ide): RedirectResponse
    {
        $this->pastikanPemilik($request, $ide);
        $ide->update($request->validated());

        return redirect()->route('ide.index')->with('success', 'Ide berhasil diperbarui.');
    }

    public function destroy(Request $request, Ide $ide): RedirectResponse
    {
        $this->pastikanPemilik($request, $ide);
        $ide->delete();

        return redirect()->route('ide.index')->with('success', 'Ide berhasil dihapus.');
    }

    public function updateStatus(Request $request, Ide $ide): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(Ide::STATUS)],
        ]);

        $ide->update($data);

        return back()->with('success', "Status ide diubah menjadi {$data['status']}.");
    }

    private function pastikanPemilik(Request $request, Ide $ide): void
    {
        $user = $request->user();

        abort_unless($user->isAdmin() || $ide->user_id === $user->id, 403, 'Anda hanya boleh mengelola ide milik sendiri.');
    }
}
<?php

namespace Modules\UserManagement\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Modules\UserManagement\Http\Requests\UserRequest;

class UserManagementController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->query('search', ''));

        $users = User::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString()
            ->through(fn ($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'role' => $u->role,
            ]);

        return Inertia::render('UserManagement::Index', [
            'users' => $users,
            'filters' => ['search' => $search],
            'currentUserId' => $request->user()->id,
        ]);
    }

    public function create()
    {
        return Inertia::render('UserManagement::Create');
    }

    public function store(UserRequest $request)
    {
        User::forceCreate([
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'role' => $request->input('role'),
            'password' => Hash::make($request->input('password')),
            'email_verified_at' => now(),
        ]);

        return redirect('/users')->with('success', 'User berhasil ditambahkan.');
    }

    public function edit(Request $request, User $user)
    {
        return Inertia::render('UserManagement::Edit', [
            'user' => $user->only('id', 'name', 'email', 'role'),
            'isSelf' => $user->id === $request->user()->id,
        ]);
    }

    public function update(UserRequest $request, User $user)
    {
        $data = [
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'role' => $request->input('role'),
        ];

        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->input('password'));
        }

        $user->forceFill($data)->save();

        return redirect('/users')->with('success', 'User berhasil diubah.');
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'Anda tidak dapat menghapus akun Anda sendiri.');
        }

        $user->delete();

        return redirect('/users')->with('success', 'User berhasil dihapus.');
    }
}
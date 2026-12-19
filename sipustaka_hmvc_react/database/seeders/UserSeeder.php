<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $akun = [
            ['name' => 'Petugas Perpustakaan', 'email' => 'admin@sipustaka.test', 'role' => 'admin'],
            ['name' => 'Anggota Perpustakaan', 'email' => 'user@sipustaka.test', 'role' => 'user'],
        ];

        foreach ($akun as $a) {
            $user = User::where('email', $a['email'])->first() ?? new User();
            $user->forceFill([
                'name' => $a['name'],
                'email' => $a['email'],
                'role' => $a['role'],
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ])->save();
        }
    }
}
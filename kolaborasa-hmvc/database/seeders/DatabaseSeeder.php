<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Modules\Dokumen\Database\Seeders\DokumenDatabaseSeeder;
use Modules\Ide\Database\Seeders\IdeDatabaseSeeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->buatUser('Admin Pemerintah', 'admin@kolaborasa.test', 'admin');
        $this->buatUser('Warga Kolaborasa', 'user@kolaborasa.test', 'user');

        $this->call([
            IdeDatabaseSeeder::class,
            DokumenDatabaseSeeder::class,
        ]);
    }

    private function buatUser(string $nama, string $email, string $role): void
    {
        $user = new User();
        $user->forceFill([
            'name' => $nama,
            'email' => $email,
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
            'role' => $role,
        ])->save();
    }
}
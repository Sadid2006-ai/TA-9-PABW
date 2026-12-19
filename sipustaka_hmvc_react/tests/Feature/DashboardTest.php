<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $this->get('/dashboard')->assertRedirect('/login');
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create(['role' => 'user']);

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('role', 'user')
            ->has('stats', fn (Assert $stats) => $stats
                ->whereType('totalBuku', 'integer')
                ->whereType('totalStok', 'integer')
                ->whereType('peminjamanAktif', 'integer')
                ->where('totalUser', null)
            )
            ->has('peminjamanTerbaru')
        );
});

test('admin users see total user count on dashboard', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('role', 'admin')
            ->whereType('stats.totalUser', 'integer')
        );
});

<?php

namespace Modules\Dokumen\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Dokumen extends Model
{
    public const KATEGORI = [
        'Transportasi', 'Lingkungan', 'Pendidikan', 'Kesehatan',
        'Ekonomi', 'Keamanan', 'Teknologi', 'Lainnya',
    ];

    protected $table = 'dokumen';

    protected $fillable = ['user_id', 'judul', 'kategori', 'ringkasan', 'gambar', 'dokumen', 'nama_dokumen'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
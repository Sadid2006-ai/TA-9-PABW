<?php

namespace Modules\Ide\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ide extends Model
{
    public const KATEGORI = [
        'Transportasi', 'Lingkungan', 'Pendidikan', 'Kesehatan',
        'Ekonomi', 'Keamanan', 'Teknologi', 'Lainnya',
    ];

    public const STATUS = ['Diajukan', 'Diproses', 'Diterima', 'Realisasi Ide', 'Selesai'];

    protected $table = 'ide';

    protected $fillable = ['user_id', 'judul', 'kategori', 'lokasi', 'deskripsi', 'status'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
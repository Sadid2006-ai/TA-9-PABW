<?php

namespace Modules\Dokumen\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Dokumen\Models\Dokumen;

class DokumenRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $saatTambah = $this->isMethod('post');

        return [
            'judul' => ['required', 'string', 'max:150'],
            'kategori' => ['required', Rule::in(Dokumen::KATEGORI)],
            'ringkasan' => ['required', 'string', 'min:10', 'max:1000'],
            'gambar' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
            'dokumen' => [$saatTambah ? 'required' : 'nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'judul.required' => 'Judul wajib diisi.',
            'kategori.required' => 'Kategori wajib dipilih.',
            'kategori.in' => 'Kategori yang dipilih tidak valid.',
            'ringkasan.required' => 'Ringkasan wajib diisi.',
            'ringkasan.min' => 'Ringkasan minimal 10 karakter.',
            'gambar.image' => 'Gambar harus berupa file gambar.',
            'gambar.mimes' => 'Gambar harus berformat JPG atau PNG.',
            'gambar.max' => 'Ukuran gambar maksimal 2 MB.',
            'dokumen.required' => 'File dokumen wajib diunggah.',
            'dokumen.mimes' => 'Dokumen harus berformat PDF, DOC, atau DOCX.',
            'dokumen.max' => 'Ukuran dokumen maksimal 5 MB.',
        ];
    }
}
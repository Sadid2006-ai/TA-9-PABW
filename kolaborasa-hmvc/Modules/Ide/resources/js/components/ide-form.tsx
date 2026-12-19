import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type IdeData = { id: number; judul: string; kategori: string; lokasi: string; deskripsi: string };

export default function IdeForm({ ide, kategori }: { ide?: IdeData; kategori: string[] }) {
    const form = useForm({
        judul: ide?.judul ?? '',
        kategori: ide?.kategori ?? '',
        lokasi: ide?.lokasi ?? '',
        deskripsi: ide?.deskripsi ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (ide) {
            form.put(`/ide/${ide.id}`);
        } else {
            form.post('/ide');
        }
    };

    return (
        <form onSubmit={submit} className="kb-form-card">
            <div className="kb-field">
                <label className="kb-label">Judul Ide</label>
                <input className="kb-input" value={form.data.judul} onChange={(e) => form.setData('judul', e.target.value)} />
                {form.errors.judul && <span className="kb-error">{form.errors.judul}</span>}
            </div>

            <div className="kb-field">
                <label className="kb-label">Kategori</label>
                <select className="kb-select" value={form.data.kategori} onChange={(e) => form.setData('kategori', e.target.value)}>
                    <option value="">-- Pilih kategori --</option>
                    {kategori.map((k) => (
                        <option key={k} value={k}>
                            {k}
                        </option>
                    ))}
                </select>
                {form.errors.kategori && <span className="kb-error">{form.errors.kategori}</span>}
            </div>

            <div className="kb-field">
                <label className="kb-label">Lokasi</label>
                <input className="kb-input" value={form.data.lokasi} onChange={(e) => form.setData('lokasi', e.target.value)} placeholder="Contoh: Dago, Kota Bandung" />
                {form.errors.lokasi && <span className="kb-error">{form.errors.lokasi}</span>}
            </div>

            <div className="kb-field">
                <label className="kb-label">Deskripsi Ide</label>
                <textarea className="kb-textarea" value={form.data.deskripsi} onChange={(e) => form.setData('deskripsi', e.target.value)} />
                {form.errors.deskripsi && <span className="kb-error">{form.errors.deskripsi}</span>}
            </div>

            <div className="kb-actions">
                <button type="submit" className="kb-btn kb-btn-yellow" disabled={form.processing}>
                    {form.processing ? 'Menyimpan...' : ide ? 'Simpan Perubahan' : 'Simpan Ide'}
                </button>
                <Link href="/ide" className="kb-btn kb-btn-outline">
                    Batal
                </Link>
            </div>
        </form>
    );
}
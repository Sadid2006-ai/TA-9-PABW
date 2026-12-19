import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { btnOutline, btnPrimary, Field, inputClass } from '@/components/sipustaka-ui';

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
};

export default function BukuForm({ buku }: { buku?: Buku }) {
    const form = useForm({
        judul: buku?.judul ?? '',
        penulis: buku?.penulis ?? '',
        penerbit: buku?.penerbit ?? '',
        tahun_terbit: buku ? String(buku.tahun_terbit) : '',
        stok: buku ? String(buku.stok) : '0',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (buku) {
            form.put(`/buku/${buku.id}`);
        } else {
            form.post('/buku');
        }
    };

    return (
        <form onSubmit={submit} className="max-w-xl space-y-4">
            <Field label="Judul" error={form.errors.judul}>
                <input className={inputClass} value={form.data.judul}
                    onChange={(e) => form.setData('judul', e.target.value)} />
            </Field>
            <Field label="Penulis" error={form.errors.penulis}>
                <input className={inputClass} value={form.data.penulis}
                    onChange={(e) => form.setData('penulis', e.target.value)} />
            </Field>
            <Field label="Penerbit" error={form.errors.penerbit}>
                <input className={inputClass} value={form.data.penerbit}
                    onChange={(e) => form.setData('penerbit', e.target.value)} />
            </Field>
            <Field label="Tahun Terbit" error={form.errors.tahun_terbit}>
                <input type="number" className={inputClass} value={form.data.tahun_terbit}
                    onChange={(e) => form.setData('tahun_terbit', e.target.value)} />
            </Field>
            <Field label="Stok" error={form.errors.stok}>
                <input type="number" className={inputClass} value={form.data.stok}
                    onChange={(e) => form.setData('stok', e.target.value)} />
            </Field>

            <div className="flex gap-2">
                <button type="submit" className={btnPrimary} disabled={form.processing}>
                    {form.processing ? 'Menyimpan...' : 'Simpan'}
                </button>
                <Link href="/buku" className={btnOutline}>Batal</Link>
            </div>
        </form>
    );
}
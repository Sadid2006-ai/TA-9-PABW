import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Alert, btnDanger, btnOutline, btnPrimary, Field, inputClass } from '@/components/sipustaka-ui';

type Item = {
    id: number;
    nama_peminjam: string;
    judul_buku: string;
    tanggal_pinjam: string;
    tanggal_kembali: string;
    status: 'Dipinjam' | 'Dikembalikan';
    bukti_path: string | null;
    bukti_url: string | null;
};

const emptyForm = {
    nama_peminjam: '',
    judul_buku: '',
    tanggal_pinjam: '',
    tanggal_kembali: '',
    status: 'Dipinjam',
};
type FormState = typeof emptyForm;

function xsrfToken(): string {
    const m = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
}

async function api(url: string, options: RequestInit = {}) {
    const res = await fetch(url, {
        ...options,
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': xsrfToken(),
            ...(options.headers ?? {}),
        },
    });
    const body = await res.json().catch(() => ({}));
    return { res, body };
}

export default function Index() {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [file, setFile] = useState<File | null>(null);
    const [fileKey, setFileKey] = useState(0);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [currentBukti, setCurrentBukti] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const setField = (key: keyof FormState, value: string) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    const resetForm = () => {
        setForm(emptyForm);
        setFile(null);
        setFileKey((k) => k + 1);
        setEditingId(null);
        setCurrentBukti(null);
        setErrors({});
    };

    const loadData = async () => {
        setLoading(true);
        const { res, body } = await api('/peminjaman/list');
        if (res.ok) {
            setItems(body.data);
        } else {
            setMessage({ type: 'error', text: 'Gagal memuat data peminjaman.' });
        }
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setMessage(null);

        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        if (file) fd.append('bukti', file);

        let url = '/peminjaman';
        if (editingId) {
            fd.append('_method', 'PUT'); // multipart tidak terbaca pada PUT, jadi pakai method spoofing
            url = `/peminjaman/${editingId}`;
        }

        const { res, body } = await api(url, { method: 'POST', body: fd });

        if (res.status === 422) {
            const flat: Record<string, string> = {};
            Object.entries(body.errors ?? {}).forEach(([k, v]) => {
                flat[k] = (v as string[])[0];
            });
            setErrors(flat);
        } else if (res.ok) {
            setMessage({ type: 'success', text: body.message });
            resetForm();
            await loadData();
        } else {
            setMessage({ type: 'error', text: body.message ?? 'Terjadi kesalahan pada server.' });
        }
        setSaving(false);
    };

    const handleEdit = async (id: number) => {
        setMessage(null);
        setErrors({});
        const { res, body } = await api(`/peminjaman/${id}`);
        if (!res.ok) {
            setMessage({ type: 'error', text: 'Gagal mengambil data.' });
            return;
        }
        const d: Item = body.data;
        setForm({
            nama_peminjam: d.nama_peminjam,
            judul_buku: d.judul_buku,
            tanggal_pinjam: d.tanggal_pinjam,
            tanggal_kembali: d.tanggal_kembali,
            status: d.status,
        });
        setFile(null);
        setFileKey((k) => k + 1);
        setCurrentBukti(d.bukti_url);
        setEditingId(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Yakin ingin menghapus data peminjaman ini?')) return;
        const { res, body } = await api(`/peminjaman/${id}`, { method: 'DELETE' });
        if (res.ok) {
            setMessage({ type: 'success', text: body.message });
            if (editingId === id) resetForm();
            await loadData();
        } else {
            setMessage({ type: 'error', text: body.message ?? 'Gagal menghapus data.' });
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Peminjaman', href: '/peminjaman' }]}>
            <Head title="Peminjaman" />
            <div className="space-y-6 p-4">
                <h1 className="text-xl font-semibold">Peminjaman Buku</h1>

                {message && <Alert type={message.type} text={message.text} />}

                <form onSubmit={handleSubmit} className="grid max-w-3xl gap-4 rounded-md border p-4 md:grid-cols-2">
                    <h2 className="font-medium md:col-span-2">
                        {editingId ? 'Ubah Peminjaman' : 'Tambah Peminjaman'}
                    </h2>

                    <Field label="Nama Peminjam" error={errors.nama_peminjam}>
                        <input className={inputClass} value={form.nama_peminjam}
                            onChange={(e) => setField('nama_peminjam', e.target.value)} />
                    </Field>
                    <Field label="Judul Buku" error={errors.judul_buku}>
                        <input className={inputClass} value={form.judul_buku}
                            onChange={(e) => setField('judul_buku', e.target.value)} />
                    </Field>
                    <Field label="Tanggal Pinjam" error={errors.tanggal_pinjam}>
                        <input type="date" className={inputClass} value={form.tanggal_pinjam}
                            onChange={(e) => setField('tanggal_pinjam', e.target.value)} />
                    </Field>
                    <Field label="Tanggal Kembali" error={errors.tanggal_kembali}>
                        <input type="date" className={inputClass} value={form.tanggal_kembali}
                            onChange={(e) => setField('tanggal_kembali', e.target.value)} />
                    </Field>
                    <Field label="Status" error={errors.status}>
                        <select className={inputClass} value={form.status}
                            onChange={(e) => setField('status', e.target.value)}>
                            <option value="Dipinjam">Dipinjam</option>
                            <option value="Dikembalikan">Dikembalikan</option>
                        </select>
                    </Field>
                    <Field label="Bukti Peminjaman (jpg/png/pdf, maks 2 MB)" error={errors.bukti}>
                        <input
                            key={fileKey}
                            type="file"
                            accept=".jpg,.jpeg,.png,.pdf"
                            className={inputClass}
                            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                        {editingId && currentBukti && (
                            <p className="mt-1 text-sm">
                                Berkas saat ini:{' '}
                                <a href={currentBukti} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                    buka
                                </a>{' '}
                                (pilih berkas baru untuk menggantinya)
                            </p>
                        )}
                    </Field>

                    <div className="flex gap-2 md:col-span-2">
                        <button type="submit" disabled={saving} className={btnPrimary}>
                            {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan'}
                        </button>
                        {editingId && (
                            <button type="button" onClick={resetForm} className={btnOutline}>
                                Batal
                            </button>
                        )}
                    </div>
                </form>

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-3 py-2">Peminjam</th>
                                <th className="px-3 py-2">Buku</th>
                                <th className="px-3 py-2">Pinjam</th>
                                <th className="px-3 py-2">Kembali</th>
                                <th className="px-3 py-2">Status</th>
                                <th className="px-3 py-2">Bukti</th>
                                <th className="px-3 py-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr><td colSpan={7} className="px-3 py-6 text-center">Memuat data...</td></tr>
                            )}
                            {!loading && items.length === 0 && (
                                <tr><td colSpan={7} className="px-3 py-6 text-center text-muted-foreground">Belum ada data peminjaman.</td></tr>
                            )}
                            {items.map((it) => (
                                <tr key={it.id} className="border-t">
                                    <td className="px-3 py-2">{it.nama_peminjam}</td>
                                    <td className="px-3 py-2">{it.judul_buku}</td>
                                    <td className="px-3 py-2">{it.tanggal_pinjam}</td>
                                    <td className="px-3 py-2">{it.tanggal_kembali}</td>
                                    <td className="px-3 py-2">{it.status}</td>
                                    <td className="px-3 py-2">
                                        {it.bukti_url ? (
                                            <a href={it.bukti_url} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                                Lihat berkas
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td className="flex gap-2 px-3 py-2">
                                        <button onClick={() => handleEdit(it.id)} className={btnOutline}>Ubah</button>
                                        <button onClick={() => handleDelete(it.id)} className={btnDanger}>Hapus</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
import KolaborasaLayout from '@/layouts/kolaborasa-layout';
import { usePage } from '@inertiajs/react';
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';

type Dokumen = {
    id: number;
    user_id: number;
    judul: string;
    kategori: string;
    ringkasan: string;
    url_gambar: string | null;
    url_dokumen: string;
    nama_dokumen: string;
    pengunggah: string | null;
    dibuat: string | null;
};

type Errors = Record<string, string[]>;
type Notif = { tipe: 'ok' | 'err'; teks: string } | null;

const kosong = { judul: '', kategori: '', ringkasan: '' };

function xsrf(): string {
    const m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : '';
}

async function kirim(url: string, options: RequestInit = {}) {
    const res = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': xsrf(),
        },
    });
    const body = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, body };
}

export default function DokumenIndex({ kategori }: { kategori: string[] }) {
    const { auth } = usePage().props as unknown as { auth: { user: { id: number; role: string } } };
    const isAdmin = auth.user.role === 'admin';

    const [items, setItems] = useState<Dokumen[]>([]);
    const [loading, setLoading] = useState(true);
    const [notif, setNotif] = useState<Notif>(null);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Dokumen | null>(null);
    const [fields, setFields] = useState(kosong);
    const [gambar, setGambar] = useState<File | null>(null);
    const [berkas, setBerkas] = useState<File | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const [fileKey, setFileKey] = useState(0);

    const muat = useCallback(async () => {
        setLoading(true);
        const r = await kirim('/dokumen/data');
        if (r.ok) {
            setItems(r.body.data);
        } else {
            setNotif({ tipe: 'err', teks: 'Gagal memuat data dokumen.' });
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        muat();
    }, [muat]);

    const bukaForm = (item: Dokumen | null) => {
        setEditing(item);
        setFields(item ? { judul: item.judul, kategori: item.kategori, ringkasan: item.ringkasan } : kosong);
        setGambar(null);
        setBerkas(null);
        setErrors({});
        setFileKey((k) => k + 1);
        setOpen(true);
    };

    const tutupForm = () => setOpen(false);

    const ubahField = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFields((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const simpan = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});

        const fd = new FormData();
        fd.append('judul', fields.judul);
        fd.append('kategori', fields.kategori);
        fd.append('ringkasan', fields.ringkasan);
        if (gambar) fd.append('gambar', gambar);
        if (berkas) fd.append('dokumen', berkas);
        if (editing) fd.append('_method', 'PUT');

        const r = await kirim(editing ? `/dokumen/${editing.id}` : '/dokumen', { method: 'POST', body: fd });

        if (r.status === 422) {
            setErrors(r.body.errors ?? {});
        } else if (!r.ok) {
            setNotif({ tipe: 'err', teks: r.body.message ?? 'Terjadi kesalahan pada server.' });
        } else {
            setNotif({ tipe: 'ok', teks: r.body.message });
            tutupForm();
            muat();
        }

        setSaving(false);
    };

    const hapus = async (item: Dokumen) => {
        if (!confirm(`Hapus dokumen "${item.judul}"?`)) return;

        const r = await kirim(`/dokumen/${item.id}`, { method: 'DELETE' });
        if (r.ok) {
            setItems((prev) => prev.filter((i) => i.id !== item.id));
            setNotif({ tipe: 'ok', teks: r.body.message });
        } else {
            setNotif({ tipe: 'err', teks: r.body.message ?? 'Gagal menghapus dokumen.' });
        }
    };

    const galat = (nama: string) => errors[nama]?.[0] && <span className="kb-error">{errors[nama][0]}</span>;

    return (
        <KolaborasaLayout title="Dokumen Ide">
            <div className="kb-head">
                <div>
                    <h1>Dokumen Ide</h1>
                    <p>{items.length} dokumen · dikelola tanpa muat ulang halaman (AJAX)</p>
                </div>
                <button type="button" className="kb-btn kb-btn-yellow" onClick={() => bukaForm(null)}>
                    + Tambah Dokumen
                </button>
            </div>

            {notif && <div className={`kb-alert ${notif.tipe === 'ok' ? 'kb-alert-ok' : 'kb-alert-err'}`}>{notif.teks}</div>}
            {loading && <div className="kb-empty">Memuat data...</div>}
            {!loading && items.length === 0 && <div className="kb-empty">Belum ada dokumen.</div>}

            <div className="kb-grid">
                {items.map((item) => {
                    const bolehUbah = isAdmin || item.user_id === auth.user.id;

                    return (
                        <article key={item.id} className="kb-card">
                            {item.url_gambar ? (
                                <img src={item.url_gambar} alt={item.judul} className="kb-cover" />
                            ) : (
                                <div className="kb-cover kb-cover-empty">Tanpa gambar</div>
                            )}
                            <div className="kb-card-body">
                                <span className="kb-badge">{item.kategori}</span>
                                <h3>{item.judul}</h3>
                                <p>{item.ringkasan}</p>
                                <span className="kb-meta">
                                    {item.nama_dokumen} · {item.pengunggah ?? '-'} · {item.dibuat}
                                </span>
                                <div className="kb-actions">
                                    <a href={item.url_dokumen} target="_blank" rel="noreferrer" className="kb-btn kb-btn-yellow">
                                        Buka Dokumen
                                    </a>
                                    {bolehUbah && (
                                        <button type="button" className="kb-btn kb-btn-outline" onClick={() => bukaForm(item)}>
                                            Ubah
                                        </button>
                                    )}
                                    {isAdmin && (
                                        <button type="button" className="kb-btn kb-btn-danger" onClick={() => hapus(item)}>
                                            Hapus
                                        </button>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {open && (
                <div className="kb-modal-bg">
                    <form className="kb-modal" onSubmit={simpan}>
                        <h2>{editing ? 'Ubah Dokumen' : 'Tambah Dokumen'}</h2>

                        <div className="kb-field">
                            <label className="kb-label">Judul</label>
                            <input className="kb-input" name="judul" value={fields.judul} onChange={ubahField} />
                            {galat('judul')}
                        </div>

                        <div className="kb-field">
                            <label className="kb-label">Kategori</label>
                            <select className="kb-select" name="kategori" value={fields.kategori} onChange={ubahField}>
                                <option value="">-- Pilih kategori --</option>
                                {kategori.map((k) => (
                                    <option key={k} value={k}>
                                        {k}
                                    </option>
                                ))}
                            </select>
                            {galat('kategori')}
                        </div>

                        <div className="kb-field">
                            <label className="kb-label">Ringkasan</label>
                            <textarea className="kb-textarea" name="ringkasan" value={fields.ringkasan} onChange={ubahField} />
                            {galat('ringkasan')}
                        </div>

                        <div className="kb-field">
                            <label className="kb-label">Gambar sampul (opsional)</label>
                            <input key={`g${fileKey}`} className="kb-file" type="file" accept=".jpg,.jpeg,.png" onChange={(e) => setGambar(e.target.files?.[0] ?? null)} />
                            <span className="kb-hint">JPG/PNG, maksimal 2 MB.{editing && ' Kosongkan bila tidak ingin mengganti.'}</span>
                            {galat('gambar')}
                        </div>

                        <div className="kb-field">
                            <label className="kb-label">File dokumen {editing ? '' : '(wajib)'}</label>
                            <input key={`d${fileKey}`} className="kb-file" type="file" accept=".pdf,.doc,.docx" onChange={(e) => setBerkas(e.target.files?.[0] ?? null)} />
                            <span className="kb-hint">
                                PDF/DOC/DOCX, maksimal 5 MB.{editing && ` Saat ini: ${editing.nama_dokumen}. Kosongkan bila tidak ingin mengganti.`}
                            </span>
                            {galat('dokumen')}
                        </div>

                        <div className="kb-actions">
                            <button type="submit" className="kb-btn kb-btn-yellow" disabled={saving}>
                                {saving ? 'Menyimpan...' : 'Simpan'}
                            </button>
                            <button type="button" className="kb-btn kb-btn-outline" onClick={tutupForm}>
                                Batal
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </KolaborasaLayout>
    );
}
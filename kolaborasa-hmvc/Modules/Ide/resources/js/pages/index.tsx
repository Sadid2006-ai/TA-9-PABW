import Pagination, { type PageLink } from '@/components/kolaborasa/pagination';
import KolaborasaLayout from '@/layouts/kolaborasa-layout';
import { Link, router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

type IdeItem = {
    id: number;
    user_id: number;
    judul: string;
    kategori: string;
    lokasi: string;
    deskripsi: string;
    status: string;
    created_at: string;
    user?: { id: number; name: string } | null;
};

type Props = {
    ide: { data: IdeItem[]; links: PageLink[]; total: number };
    filters: { q: string };
    statusList: string[];
};

export default function IdeIndex({ ide, filters, statusList }: Props) {
    const { auth } = usePage().props as unknown as { auth: { user: { id: number; role: string } } };
    const isAdmin = auth.user.role === 'admin';
    const [q, setQ] = useState(filters.q ?? '');

    const cari = (e: FormEvent) => {
        e.preventDefault();
        router.get('/ide', { q }, { preserveState: true, replace: true });
    };

    const hapus = (item: IdeItem) => {
        if (confirm(`Hapus ide "${item.judul}"?`)) {
            router.delete(`/ide/${item.id}`, { preserveScroll: true });
        }
    };

    const ubahStatus = (item: IdeItem, status: string) => {
        router.patch(`/ide/${item.id}/status`, { status }, { preserveScroll: true });
    };

    return (
        <KolaborasaLayout title="Ide">
            <div className="kb-head">
                <div>
                    <h1>Ide Warga</h1>
                    <p>{ide.total} ide terkumpul</p>
                </div>
                <Link href="/ide/create" className="kb-btn kb-btn-yellow">
                    + Tambah Ide
                </Link>
            </div>

            <form onSubmit={cari} className="kb-search">
                <input className="kb-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul atau lokasi..." />
                <button type="submit" className="kb-btn kb-btn-outline">
                    Cari
                </button>
            </form>

            {ide.data.length === 0 && <div className="kb-empty">Belum ada ide yang cocok.</div>}

            <div className="kb-grid">
                {ide.data.map((item) => {
                    const bolehUbah = isAdmin || item.user_id === auth.user.id;

                    return (
                        <article key={item.id} className="kb-card">
                            <div className="kb-card-body">
                                <span className="kb-badge">{item.kategori}</span>
                                <h3>{item.judul}</h3>
                                <p>{item.deskripsi.length > 130 ? item.deskripsi.slice(0, 130) + '...' : item.deskripsi}</p>
                                <span className="kb-meta">
                                    📍 {item.lokasi} · oleh {item.user?.name ?? '-'} · {new Date(item.created_at).toLocaleDateString('id-ID')}
                                </span>

                                {isAdmin ? (
                                    <select className="kb-select kb-select-sm" value={item.status} onChange={(e) => ubahStatus(item, e.target.value)}>
                                        {statusList.map((s) => (
                                            <option key={s} value={s}>
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <span className="kb-status">{item.status}</span>
                                )}

                                {bolehUbah && (
                                    <div className="kb-actions">
                                        <Link href={`/ide/${item.id}/edit`} className="kb-btn kb-btn-outline">
                                            Ubah
                                        </Link>
                                        <button type="button" className="kb-btn kb-btn-danger" onClick={() => hapus(item)}>
                                            Hapus
                                        </button>
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            <Pagination links={ide.links} />
        </KolaborasaLayout>
    );
}
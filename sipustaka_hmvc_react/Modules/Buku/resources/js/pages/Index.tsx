import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { btnDanger, btnOutline, btnPrimary, FlashMessage, inputClass } from '@/components/sipustaka-ui';

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
};
type PageLink = { url: string | null; label: string; active: boolean };
type Props = {
    bukus: { data: Buku[]; links: PageLink[]; total: number };
    filters: { search: string };
};

export default function Index({ bukus, filters }: Props) {
    const { role } = usePage().props as unknown as { role?: string };
    const isAdmin = role === 'admin';

    const [search, setSearch] = useState(filters.search ?? '');
    const first = useRef(true);

    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        const t = setTimeout(() => {
            router.get('/buku', { search }, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(t);
    }, [search]);

    const hapus = (id: number) => {
        if (confirm('Yakin ingin menghapus buku ini?')) {
            router.delete(`/buku/${id}`, { preserveScroll: true });
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Buku', href: '/buku' }]}>
            <Head title="Buku" />
            <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h1 className="text-xl font-semibold">Daftar Buku</h1>
                    {isAdmin && (
                        <Link href="/buku/create" className={btnPrimary}>+ Tambah Buku</Link>
                    )}
                </div>

                <FlashMessage />

                <input
                    className={`${inputClass} max-w-sm`}
                    placeholder="Cari judul, penulis, atau penerbit..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-3 py-2">Judul</th>
                                <th className="px-3 py-2">Penulis</th>
                                <th className="px-3 py-2">Penerbit</th>
                                <th className="px-3 py-2">Tahun</th>
                                <th className="px-3 py-2">Stok</th>
                                {isAdmin && <th className="px-3 py-2">Aksi</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {bukus.data.length === 0 && (
                                <tr>
                                    <td colSpan={isAdmin ? 6 : 5} className="px-3 py-6 text-center text-muted-foreground">
                                        Tidak ada data buku.
                                    </td>
                                </tr>
                            )}
                            {bukus.data.map((b) => (
                                <tr key={b.id} className="border-t">
                                    <td className="px-3 py-2">{b.judul}</td>
                                    <td className="px-3 py-2">{b.penulis}</td>
                                    <td className="px-3 py-2">{b.penerbit}</td>
                                    <td className="px-3 py-2">{b.tahun_terbit}</td>
                                    <td className="px-3 py-2">{b.stok}</td>
                                    {isAdmin && (
                                        <td className="flex gap-2 px-3 py-2">
                                            <Link href={`/buku/${b.id}/edit`} className={btnOutline}>Ubah</Link>
                                            <button onClick={() => hapus(b.id)} className={btnDanger}>Hapus</button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-1">
                    {bukus.links.map((l, i) =>
                        l.url ? (
                            <Link
                                key={i}
                                href={l.url}
                                preserveState
                                className={`rounded-md border px-3 py-1 text-sm ${l.active ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ) : (
                            <span
                                key={i}
                                className="rounded-md border px-3 py-1 text-sm opacity-50"
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ),
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { btnDanger, btnOutline, btnPrimary, FlashMessage, inputClass } from '@/components/sipustaka-ui';

type U = { id: number; name: string; email: string; role: string };
type PageLink = { url: string | null; label: string; active: boolean };
type Props = {
    users: { data: U[]; links: PageLink[] };
    filters: { search: string };
    currentUserId: number;
};

export default function Index({ users, filters, currentUserId }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const first = useRef(true);

    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        const t = setTimeout(() => {
            router.get('/users', { search }, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(t);
    }, [search]);

    const hapus = (id: number) => {
        if (confirm('Yakin ingin menghapus user ini?')) {
            router.delete(`/users/${id}`, { preserveScroll: true });
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Kelola User', href: '/users' }]}>
            <Head title="Kelola User" />
            <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h1 className="text-xl font-semibold">Kelola User</h1>
                    <Link href="/users/create" className={btnPrimary}>+ Tambah User</Link>
                </div>

                <FlashMessage />

                <input
                    className={`${inputClass} max-w-sm`}
                    placeholder="Cari nama atau email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-3 py-2">Nama</th>
                                <th className="px-3 py-2">Email</th>
                                <th className="px-3 py-2">Role</th>
                                <th className="px-3 py-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map((u) => (
                                <tr key={u.id} className="border-t">
                                    <td className="px-3 py-2">
                                        {u.name}
                                        {u.id === currentUserId && (
                                            <span className="ml-2 text-xs text-muted-foreground">(Anda)</span>
                                        )}
                                    </td>
                                    <td className="px-3 py-2">{u.email}</td>
                                    <td className="px-3 py-2">{u.role}</td>
                                    <td className="flex gap-2 px-3 py-2">
                                        <Link href={`/users/${u.id}/edit`} className={btnOutline}>Ubah</Link>
                                        {u.id !== currentUserId && (
                                            <button onClick={() => hapus(u.id)} className={btnDanger}>Hapus</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-1">
                    {users.links.map((l, i) =>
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
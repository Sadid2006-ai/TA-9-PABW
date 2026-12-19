import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { BookOpen, ClipboardList, Layers, Users } from 'lucide-react';

type Stats = {
    totalBuku: number;
    totalStok: number;
    peminjamanAktif: number;
    totalUser: number | null;
};

type PeminjamanItem = {
    id: number;
    nama_peminjam: string;
    judul_buku: string;
    tanggal_pinjam: string;
    tanggal_kembali: string;
    status: 'Dipinjam' | 'Dikembalikan';
};

type Props = {
    stats: Stats;
    peminjamanTerbaru: PeminjamanItem[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ stats, peminjamanTerbaru }: Props) {
    const { auth, role } = usePage<SharedData & { role?: string }>().props;
    const isAdmin = role === 'admin';

    const cards = [
        {
            title: 'Total Judul Buku',
            value: stats.totalBuku,
            href: '/buku',
            icon: BookOpen,
        },
        {
            title: 'Total Stok Buku',
            value: stats.totalStok,
            href: '/buku',
            icon: Layers,
        },
        {
            title: 'Peminjaman Aktif',
            value: stats.peminjamanAktif,
            href: '/peminjaman',
            icon: ClipboardList,
        },
        ...(isAdmin && stats.totalUser !== null
            ? [
                  {
                      title: 'Total User',
                      value: stats.totalUser,
                      href: '/users',
                      icon: Users,
                  },
              ]
            : []),
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h1 className="text-2xl font-semibold">Selamat datang, {auth.user.name}</h1>
                        <p className="text-sm text-muted-foreground">
                            Ringkasan data perpustakaan SiPustaka ({isAdmin ? 'Admin' : 'Anggota'}).
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/buku"
                            className="inline-flex items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-medium hover:bg-accent"
                        >
                            <BookOpen className="h-4 w-4" />
                            Lihat Buku
                        </Link>
                        <Link
                            href="/peminjaman"
                            className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                            <ClipboardList className="h-4 w-4" />
                            Peminjaman
                        </Link>
                    </div>
                </div>

                <div className={`grid gap-4 sm:grid-cols-2 ${isAdmin ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                    {cards.map((card) => (
                        <Link
                            key={card.title}
                            href={card.href}
                            className="border-sidebar-border/70 dark:border-sidebar-border flex items-center justify-between rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
                        >
                            <div>
                                <p className="text-sm text-muted-foreground">{card.title}</p>
                                <p className="mt-1 text-3xl font-bold">{card.value}</p>
                            </div>
                            <card.icon className="h-8 w-8 text-muted-foreground" />
                        </Link>
                    ))}
                </div>

                <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border bg-card">
                    <div className="flex items-center justify-between border-b px-5 py-4">
                        <h2 className="font-semibold">Peminjaman Terbaru</h2>
                        <Link href="/peminjaman" className="text-sm text-primary hover:underline">
                            Lihat semua
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-4 py-2.5">Peminjam</th>
                                    <th className="px-4 py-2.5">Judul Buku</th>
                                    <th className="px-4 py-2.5">Tgl Pinjam</th>
                                    <th className="px-4 py-2.5">Tgl Kembali</th>
                                    <th className="px-4 py-2.5">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {peminjamanTerbaru.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
                                            Belum ada data peminjaman.
                                        </td>
                                    </tr>
                                ) : (
                                    peminjamanTerbaru.map((item) => (
                                        <tr key={item.id} className="border-t">
                                            <td className="px-4 py-2.5 font-medium">{item.nama_peminjam}</td>
                                            <td className="px-4 py-2.5">{item.judul_buku}</td>
                                            <td className="px-4 py-2.5">{item.tanggal_pinjam}</td>
                                            <td className="px-4 py-2.5">{item.tanggal_kembali}</td>
                                            <td className="px-4 py-2.5">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                        item.status === 'Dipinjam'
                                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                                                            : 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
                                                    }`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

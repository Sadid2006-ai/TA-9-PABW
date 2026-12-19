import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, Clock, FileText, Lightbulb, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

type Statistik = {
    totalIde: number;
    ideDiproses: number;
    ideSelesai: number;
    totalDokumen: number;
};

type IdeRingkas = {
    id: number;
    judul: string;
    kategori: string;
    lokasi: string;
    status: string;
    created_at: string;
    user?: { id: number; name: string } | null;
};

type DokumenRingkas = {
    id: number;
    judul: string;
    kategori: string;
    nama_dokumen: string;
    created_at: string;
    user?: { id: number; name: string } | null;
};

type DashboardProps = {
    statistik: Statistik;
    ideTerbaru: IdeRingkas[];
    dokumenTerbaru: DokumenRingkas[];
};

export default function Dashboard({ statistik, ideTerbaru, dokumenTerbaru }: DashboardProps) {
    const { auth } = usePage<SharedData>().props;
    const roleLabel = auth.user.role === 'admin' ? 'Admin' : 'Warga';

    const kartuStatistik = [
        {
            label: 'Total Ide',
            nilai: statistik.totalIde,
            keterangan: 'Aspirasi & gagasan warga',
            icon: Lightbulb,
        },
        {
            label: 'Ide Diproses',
            nilai: statistik.ideDiproses,
            keterangan: 'Sedang ditinjau / direalisasikan',
            icon: Clock,
        },
        {
            label: 'Ide Selesai',
            nilai: statistik.ideSelesai,
            keterangan: 'Sudah selesai dilaksanakan',
            icon: CheckCircle2,
        },
        {
            label: 'Total Dokumen',
            nilai: statistik.totalDokumen,
            keterangan: 'Arsip & publikasi tersedia',
            icon: FileText,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold tracking-tight">Selamat datang, {auth.user.name}</h1>
                            <Badge variant={auth.user.role === 'admin' ? 'default' : 'secondary'}>{roleLabel}</Badge>
                        </div>
                        <p className="text-muted-foreground text-sm">Ringkasan ide warga dan dokumen kolaborasi di Kolaborasa.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild>
                            <Link href="/ide/create">
                                <Plus className="mr-1.5 h-4 w-4" />
                                Tambah Ide
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/dokumen">
                                <FileText className="mr-1.5 h-4 w-4" />
                                Kelola Dokumen
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {kartuStatistik.map((item) => (
                        <Card key={item.label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{item.label}</CardTitle>
                                <item.icon className="text-muted-foreground h-4 w-4" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{item.nilai}</div>
                                <p className="text-muted-foreground text-xs">{item.keterangan}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg">Ide Terbaru</CardTitle>
                                <CardDescription>Daftar usulan terbaru dari warga</CardDescription>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                                <Link href="/ide">
                                    Lihat semua
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {ideTerbaru.length === 0 ? (
                                <p className="text-muted-foreground py-6 text-center text-sm">Belum ada ide yang diajukan.</p>
                            ) : (
                                <div className="divide-y">
                                    {ideTerbaru.map((item) => (
                                        <div key={item.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                            <div className="min-w-0 space-y-1">
                                                <p className="truncate font-medium leading-none">{item.judul}</p>
                                                <p className="text-muted-foreground truncate text-xs">
                                                    {item.kategori} &bull; {item.lokasi}
                                                    {item.user?.name ? ` • oleh ${item.user.name}` : ''}
                                                </p>
                                            </div>
                                            <Badge variant="outline" className="shrink-0">
                                                {item.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg">Dokumen Terbaru</CardTitle>
                                <CardDescription>Dokumen dan arsip yang baru diunggah</CardDescription>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                                <Link href="/dokumen">
                                    Lihat semua
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {dokumenTerbaru.length === 0 ? (
                                <p className="text-muted-foreground py-6 text-center text-sm">Belum ada dokumen yang diunggah.</p>
                            ) : (
                                <div className="divide-y">
                                    {dokumenTerbaru.map((doc) => (
                                        <div key={doc.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                            <div className="min-w-0 space-y-1">
                                                <p className="truncate font-medium leading-none">{doc.judul}</p>
                                                <p className="text-muted-foreground truncate text-xs">
                                                    {doc.kategori} &bull; {doc.nama_dokumen}
                                                    {doc.user?.name ? ` • oleh ${doc.user.name}` : ''}
                                                </p>
                                            </div>
                                            <Badge variant="secondary" className="shrink-0">
                                                {doc.kategori}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}

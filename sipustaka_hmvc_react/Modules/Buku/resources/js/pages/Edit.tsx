import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import BukuForm from '../components/BukuForm';

export default function Edit({ buku }: { buku: any }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Buku', href: '/buku' }, { title: 'Ubah', href: `/buku/${buku.id}/edit` }]}>
            <Head title="Ubah Buku" />
            <div className="p-4">
                <h1 className="mb-4 text-xl font-semibold">Ubah Buku</h1>
                <BukuForm buku={buku} />
            </div>
        </AppLayout>
    );
}
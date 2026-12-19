import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import BukuForm from '../components/BukuForm';

export default function Create() {
    return (
        <AppLayout breadcrumbs={[{ title: 'Buku', href: '/buku' }, { title: 'Tambah', href: '/buku/create' }]}>
            <Head title="Tambah Buku" />
            <div className="p-4">
                <h1 className="mb-4 text-xl font-semibold">Tambah Buku</h1>
                <BukuForm />
            </div>
        </AppLayout>
    );
}
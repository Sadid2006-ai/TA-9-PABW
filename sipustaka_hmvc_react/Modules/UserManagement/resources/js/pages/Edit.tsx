import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import UserForm from '../components/UserForm';

export default function Edit({ user, isSelf }: { user: any; isSelf: boolean }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Kelola User', href: '/users' }, { title: 'Ubah', href: `/users/${user.id}/edit` }]}>
            <Head title="Ubah User" />
            <div className="p-4">
                <h1 className="mb-4 text-xl font-semibold">Ubah User</h1>
                <UserForm user={user} isSelf={isSelf} />
            </div>
        </AppLayout>
    );
}
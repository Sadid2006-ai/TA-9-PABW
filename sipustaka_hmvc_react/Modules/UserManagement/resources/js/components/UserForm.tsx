import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { btnOutline, btnPrimary, Field, inputClass } from '@/components/sipustaka-ui';

type User = { id: number; name: string; email: string; role: string };

export default function UserForm({ user, isSelf = false }: { user?: User; isSelf?: boolean }) {
    const form = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: user?.role ?? 'user',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (user) {
            form.put(`/users/${user.id}`);
        } else {
            form.post('/users');
        }
    };

    return (
        <form onSubmit={submit} className="max-w-xl space-y-4">
            <Field label="Nama" error={form.errors.name}>
                <input className={inputClass} value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)} />
            </Field>
            <Field label="Email" error={form.errors.email}>
                <input type="email" className={inputClass} value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)} />
            </Field>
            <Field label="Role" error={form.errors.role}>
                <select className={inputClass} value={form.data.role} disabled={isSelf}
                    onChange={(e) => form.setData('role', e.target.value)}>
                    <option value="admin">admin</option>
                    <option value="user">user</option>
                </select>
                {isSelf && (
                    <p className="mt-1 text-sm text-muted-foreground">
                        Anda tidak dapat mengubah role akun Anda sendiri.
                    </p>
                )}
            </Field>
            <Field label={user ? 'Password baru (kosongkan jika tidak diubah)' : 'Password'} error={form.errors.password}>
                <input type="password" className={inputClass} value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)} />
            </Field>
            <Field label="Konfirmasi Password" error={form.errors.password_confirmation}>
                <input type="password" className={inputClass} value={form.data.password_confirmation}
                    onChange={(e) => form.setData('password_confirmation', e.target.value)} />
            </Field>

            <div className="flex gap-2">
                <button type="submit" className={btnPrimary} disabled={form.processing}>
                    {form.processing ? 'Menyimpan...' : 'Simpan'}
                </button>
                <Link href="/users" className={btnOutline}>Batal</Link>
            </div>
        </form>
    );
}
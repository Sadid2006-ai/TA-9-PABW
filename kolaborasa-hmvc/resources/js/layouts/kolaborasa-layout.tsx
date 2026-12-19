import { Head, Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import '../../css/kolaborasa.css';

type Shared = {
    auth: { user: { id: number; name: string; email: string; role: 'admin' | 'user' } };
    pesan?: { sukses?: string | null; galat?: string | null };
};

const menu = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/ide', label: 'Ide' },
    { href: '/dokumen', label: 'Dokumen' },
    { href: '/settings/profile', label: 'Profil' },
];

export default function KolaborasaLayout({ title, children }: PropsWithChildren<{ title: string }>) {
    const page = usePage();
    const { auth, pesan } = page.props as unknown as Shared;

    return (
        <div className="kb-page">
            <Head title={title} />

            <header className="kb-nav">
                <Link href="/dashboard" className="kb-brand">
                    Kolaborasa
                </Link>

                <nav className="kb-links">
                    {menu.map((m) => (
                        <Link key={m.href} href={m.href} className={page.url.startsWith(m.href) ? 'active' : ''}>
                            {m.label}
                        </Link>
                    ))}
                </nav>

                <div className="kb-user">
                    <span className={`kb-badge kb-role-${auth.user.role}`}>{auth.user.role === 'admin' ? 'Admin' : 'Warga'}</span>
                    <span className="kb-username">{auth.user.name}</span>
                    <button type="button" className="kb-btn kb-btn-outline" onClick={() => router.post('/logout')}>
                        Keluar
                    </button>
                </div>
            </header>

            <main className="kb-container">
                {pesan?.sukses && <div className="kb-alert kb-alert-ok">{pesan.sukses}</div>}
                {pesan?.galat && <div className="kb-alert kb-alert-err">{pesan.galat}</div>}
                {children}
            </main>
        </div>
    );
}
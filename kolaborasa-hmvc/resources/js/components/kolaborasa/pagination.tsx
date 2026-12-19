import { Link } from '@inertiajs/react';

export type PageLink = { url: string | null; label: string; active: boolean };

const bersihkan = (label: string) => label.replace('&laquo; Previous', '‹ Sebelumnya').replace('Next &raquo;', 'Berikutnya ›');

export default function Pagination({ links }: { links: PageLink[] }) {
    if (links.length <= 3) return null;

    return (
        <nav className="kb-pagination">
            {links.map((l, i) =>
                l.url ? (
                    <Link key={i} href={l.url} preserveScroll className={`kb-page-link${l.active ? ' active' : ''}`}>
                        {bersihkan(l.label)}
                    </Link>
                ) : (
                    <span key={i} className="kb-page-link disabled">
                        {bersihkan(l.label)}
                    </span>
                ),
            )}
        </nav>
    );
}
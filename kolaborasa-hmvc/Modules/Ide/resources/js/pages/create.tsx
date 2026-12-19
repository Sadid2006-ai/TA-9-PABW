import KolaborasaLayout from '@/layouts/kolaborasa-layout';
import IdeForm from '../components/ide-form';

export default function Create({ kategori }: { kategori: string[] }) {
    return (
        <KolaborasaLayout title="Tambah Ide">
            <div className="kb-head">
                <h1>Tambah Ide</h1>
            </div>
            <IdeForm kategori={kategori} />
        </KolaborasaLayout>
    );
}
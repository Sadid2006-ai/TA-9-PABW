import KolaborasaLayout from '@/layouts/kolaborasa-layout';
import IdeForm from '../components/ide-form';

type IdeData = { id: number; judul: string; kategori: string; lokasi: string; deskripsi: string };

export default function Edit({ ide, kategori }: { ide: IdeData; kategori: string[] }) {
    return (
        <KolaborasaLayout title="Ubah Ide">
            <div className="kb-head">
                <h1>Ubah Ide</h1>
            </div>
            <IdeForm ide={ide} kategori={kategori} />
        </KolaborasaLayout>
    );
}
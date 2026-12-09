import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { Ph } from '@/components/Icon';
import { FolderCard } from '@/components/FolderCard';
import { Tint } from '@/components/Tint';
import { FolderListPage } from '@/templates/FolderListPage';

export default function P2AssFonts() {
  return (
    <FolderListPage title="Typographies" subtitle="2 sous-dossiers">
      <FolderCard i={0} to={paths.P2AssFontsD} name="Kumbh Sans" sub="3 versions"
        preview={<span style={{ fontFamily: 'Kumbh Sans, sans-serif', fontWeight: 800, fontSize: 44, color: '#0A46B0' }}>Aa</span>} />
      <FolderCard i={1} name="Licences" sub="2 versions"
        preview={<Tint bg="#F2F2F0" fg="#0F0F0F"><Ph d={ICONS.fileText} size={34} /></Tint>} />
    </FolderListPage>
  );
}

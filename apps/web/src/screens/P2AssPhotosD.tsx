import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const PHOTOS = Array.from({ length: 8 }, (_, i) => `Équipe en salle ${String(i + 1).padStart(2, '0')}`);

export default function P2AssPhotosD() {
  return (
    <VersionGridPage parent={{ label: 'Photos', to: paths.P2AssPhotos }} title="Équipe en salle" subtitle="8 photos · JPG · 4365 × 2959 px" ariaLabel="Photos">
      {PHOTOS.map((name, i) => {
        const [bg, fg] = tint(i);
        return (
          <VersionCard key={name} i={i} to={paths.P2AssPhotoView} name={name} meta="JPG · 4365 × 2959 px · 4,2 Mo" flat={{ bg, fg }}>
            <Ph d={ICONS.camera} size={34} />
          </VersionCard>
        );
      })}
    </VersionGridPage>
  );
}

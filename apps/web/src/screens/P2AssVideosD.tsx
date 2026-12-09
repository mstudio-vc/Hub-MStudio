import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { Tint } from '@/components/Tint';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const VIDEOS: { name: string; meta: string }[] = [
  { name: 'Intro 16:9', meta: 'MP4 · 0:15 · 18 Mo' },
  { name: 'Story 9:16', meta: 'MP4 · 0:08 · 14 Mo' },
  { name: 'Carré 1:1', meta: 'MP4 · 0:10 · 12 Mo' },
  { name: 'Outro 16:9', meta: 'MP4 · 0:06 · 9 Mo' },
];

export default function P2AssVideosD() {
  return (
    <VersionGridPage parent={{ label: 'Vidéos', to: paths.P2AssVideos }} title="Intros" subtitle="4 vidéos · MP4, MOV">
      {VIDEOS.map((v, i) => {
        const [bg, fg] = tint(i);
        return (
          <VersionCard key={v.name} i={i} to={paths.P2AssVideosView} name={v.name} meta={v.meta}>
            <Tint bg={bg} fg={fg}><Ph d={ICONS.video} size={44} /></Tint>
          </VersionCard>
        );
      })}
    </VersionGridPage>
  );
}

import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { FolderCard } from '@/components/FolderCard';
import { FolderListPage } from '@/templates/FolderListPage';

const kumbh = "'Kumbh Sans', sans-serif";

const types: { to: string; name: string; count: string; preview: ReactNode }[] = [
  {
    to: paths.P2Logo1, name: 'Logo principal', count: '4 versions',
    preview: <span style={{ width: 64, height: 64, borderRadius: 18, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: '#0A46B0', textShadow: '3px 3px 0 #3F9AF2' }}>T</span>,
  },
  {
    to: paths.P2Logo2, name: 'Logo horizontal', count: '4 versions',
    preview: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 40, height: 40, borderRadius: 11, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 22, color: '#0A46B0' }}>T</span>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 30, color: '#0A46B0' }}>Tajiri</span>
      </span>
    ),
  },
  {
    to: paths.P2Logo3, name: 'Logo vertical', count: '3 versions',
    preview: (
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 24, color: '#0A46B0' }}>T</span>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 22, color: '#0A46B0' }}>Tajiri</span>
      </span>
    ),
  },
  {
    to: paths.P2Logo4, name: 'Logo icône', count: '3 versions',
    preview: <span style={{ width: 64, height: 64, borderRadius: 18, background: '#0A46B0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: '#FFC000' }}>T</span>,
  },
];

export default function P2Logos() {
  return (
    <FolderListPage title="Logo" subtitle="4 types de logo" ariaLabel="Types de logo">
      {types.map((t, i) => (
        <FolderCard key={t.to} i={i} to={t.to} name={t.name} sub={t.count} frame="open" preview={t.preview} />
      ))}
    </FolderListPage>
  );
}

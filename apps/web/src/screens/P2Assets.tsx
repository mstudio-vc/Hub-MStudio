import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader } from '@/components/Shell';
import { Ph, PH, ChevronRight } from '@/components/Icon';

type Folder = { name: string; sub: string; to: string; icon: string; type: string[]; format: string[]; source: string[] };

const FOLDERS: Folder[] = [
  { name: 'Logo', sub: '4 sous-dossiers', to: paths.P2Logos, type: ['Identité visuelle'], format: ['AI', 'PNG', 'PDF'], source: ['Illustrator'],
    icon: 'M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z' },
  { name: 'Photos', sub: '4 sous-dossiers', to: paths.P2AssPhotos, type: ['Médias'], format: ['JPG', 'PNG'], source: ['Drive'],
    icon: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM156,88a12,12,0,1,1-12,12A12,12,0,0,1,156,88Zm60,112H40V160.69l46.34-46.35a8,8,0,0,1,11.32,0h0L165,181.66a8,8,0,0,0,11.32-11.32l-17.66-17.65L173,138.34a8,8,0,0,1,11.31,0L216,170.07V200Z' },
  { name: 'Illustrations', sub: '4 sous-dossiers', to: paths.P2AssIllus, type: ['Identité visuelle'], format: ['AI', 'PNG', 'SVG'], source: ['Illustrator'],
    icon: 'M111.59,181.47A8,8,0,0,1,104,192H24a8,8,0,0,1-7.59-10.53l40-120a8,8,0,0,1,15.18,0ZM208,76a52,52,0,1,0-52,52A52.06,52.06,0,0,0,208,76Zm16,68H136a8,8,0,0,0-8,8v56a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V152A8,8,0,0,0,224,144Z' },
  { name: 'Patterns', sub: '3 sous-dossiers', to: paths.P2AssPatterns, type: ['Identité visuelle'], format: ['AI', 'SVG', 'PNG'], source: ['Illustrator'],
    icon: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H128V128H48V48h80v80h80v80Z' },
  { name: 'Icônes', sub: '4 sous-dossiers', to: paths.P2AssIcons, type: ['Identité visuelle'], format: ['SVG'], source: ['Figma'], icon: PH.grid },
  { name: 'Typographies', sub: '2 sous-dossiers', to: paths.P2AssFonts, type: ['Documents'], format: ['ZIP', 'PDF'], source: ['Drive'],
    icon: 'M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z' },
  { name: 'Documents', sub: '4 sous-dossiers', to: paths.P2AssDocs, type: ['Documents'], format: ['PDF'], source: ['Drive'],
    icon: 'M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z' },
  { name: 'Vidéos', sub: '2 sous-dossiers', to: paths.P2AssVideos, type: ['Médias'], format: ['MP4'], source: ['Drive'],
    icon: 'M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z' },
];

const LIST_ICON = 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM68,188a12,12,0,1,1,12-12A12,12,0,0,1,68,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,68,140Zm0-48A12,12,0,1,1,80,80,12,12,0,0,1,68,92Zm124,92H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Z';

type FilterKey = 'type' | 'format' | 'source';
const FILTERS: { key: FilterKey; label: string; options: string[] }[] = [
  { key: 'type', label: 'Type', options: ['Identité visuelle', 'Médias', 'Documents'] },
  { key: 'format', label: 'Format', options: ['AI', 'SVG', 'PNG', 'JPG', 'PDF', 'MP4', 'ZIP'] },
  { key: 'source', label: 'Source', options: ['Illustrator', 'Figma', 'Drive'] },
];

export default function P2Assets() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [f, setF] = useState<Record<FilterKey, string>>({ type: '', format: '', source: '' });

  const visible = FOLDERS.map((a) => FILTERS.every(({ key }) => !f[key] || a[key].includes(f[key])));
  const empty = !visible.some(Boolean);

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Home, label: 'Toutes les startups' }} />}>
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: '1 1 260px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Assets</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>Un dossier par type de fichier.</p>
        </div>
        {FILTERS.map(({ key, label, options }) => (
          <select key={key} className="input sm" aria-label={label} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })}>
            <option value="">{label}</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
        <span className="vtog" role="group" aria-label="Affichage">
          <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}><Ph d={PH.grid} size={16} />Grille</button>
          <button type="button" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}><Ph d={LIST_ICON} size={16} />Liste</button>
        </span>
        <Link className="btn btn-p" to={paths.P2AddAsset}><Ph d={PH.plusSquare} size={16} />Ajouter un asset</Link>
      </div>
      <section className={view === 'grid' ? 'vgrid' : 'vlist'} style={{ paddingTop: 8 }} aria-label="Assets">
        {FOLDERS.map((a, i) => (
          <Link key={a.name} className="card it fo" style={{ '--i': i, ...(visible[i] ? {} : { display: 'none' }) }} to={a.to}>
            <span className="prev"><Ph d={a.icon} size={34} /></span>
            <span className="inf" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ fontSize: 15 }}>{a.name}</strong>
                <span className="muted" style={{ fontSize: 13 }}>{a.sub}</span>
              </span>
              <span className="chev" style={{ marginLeft: 0 }}><ChevronRight /></span>
            </span>
          </Link>
        ))}
      </section>
      {empty && <p className="muted" role="status">Aucun résultat avec ces filtres.</p>}
    </AppShell>
  );
}

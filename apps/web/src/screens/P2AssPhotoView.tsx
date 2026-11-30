import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronLeft, ChevronRight } from '@/components/Icon';

const CAMERA = 'M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const T = ['#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA', '#0A46B0', '#FFC000'];
const F = ['#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0', '#FFC000', '#0A46B0'];

type Size = { label: string; px: string; slug: string; weight: string };
const SIZES: Size[] = [
  { label: 'Original', px: '4365 × 2959', slug: 'original', weight: '4,2 Mo' },
  { label: 'Grand', px: '1920 × 1302', slug: '1920x1302', weight: '1,1 Mo' },
  { label: 'Moyen', px: '1280 × 868', slug: '1280x868', weight: '620 Ko' },
  { label: 'Petit', px: '640 × 434', slug: '640x434', weight: '190 Ko' },
  { label: 'Carré réseaux sociaux', px: '1080 × 1080', slug: '1080x1080', weight: '480 Ko' },
];
const FORMATS = ['JPG', 'PNG'] as const;
type Format = (typeof FORMATS)[number];

const META: [string, string][] = [
  ['Format', 'JPG'],
  ['Dimensions', '4365 × 2959 px'],
  ['Poids', '4,2 Mo'],
  ['Couleurs', 'RVB'],
];

const navBtn = { color: '#fff', minHeight: 34, padding: '0 10px' } as const;

export default function P2AssPhotoView() {
  const [i, setI] = useState(0);
  const [size, setSize] = useState('Grand');
  const [fmt, setFmt] = useState<Format>('JPG');
  const [msg, setMsg] = useState('');

  const cur = SIZES.find((z) => z.label === size) ?? SIZES[1];
  const n = String(i + 1).padStart(2, '0');
  const file = `equipe-en-salle-${n}-${cur.slug}.${fmt.toLowerCase()}`;
  const name = `Équipe en salle ${n}`;

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssPhotosD, label: 'Équipe en salle' }} />}>
      <Crumbs items={[
        { label: 'Assets', to: paths.P2Assets },
        { label: 'Photos', to: paths.P2AssPhotos },
        { label: 'Équipe en salle', to: paths.P2AssPhotosD },
        { label: name },
      ]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: '3 / 2', maxHeight: 560, width: '100%', borderRadius: 24, background: T[i], color: F[i], display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms' }}>
            <Ph d={CAMERA} size={80} />
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label="Photo précédente" style={navBtn} onClick={() => { setI((i + 7) % 8); setMsg(''); }}>
              <ChevronLeft size={18} />
            </button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / 8</span>
            <button type="button" className="btn btn-g" aria-label="Photo suivante" style={navBtn} onClick={() => { setI((i + 1) % 8); setMsg(''); }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </section>
        <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 className="h1" style={{ fontSize: 28 }}>{name}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Équipe en salle</p>
          </div>
          <dl style={{ margin: 0, border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
            {META.map(([k, v], j) => (
              <div key={k} className="row" style={{ justifyContent: 'space-between', ...(j === 0 ? { borderTop: 0 } : {}) }}>
                <dt className="muted">{k}</dt>
                <dd style={{ margin: 0 }} className="mono">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="field" role="radiogroup" aria-label="Taille">Taille
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SIZES.map((z) => {
                const on = size === z.label;
                return (
                  <button key={z.label} type="button" role="radio" aria-checked={on} className={on ? 'opt on' : 'opt'} style={{ alignItems: 'center' }} onClick={() => { setSize(z.label); setMsg(''); }}>
                    <span className="radio" style={{ marginTop: 0 }} />
                    <span style={{ flex: 1, fontWeight: 600 }}>{z.label}</span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{z.px} · {z.weight}</span>
                  </button>
                );
              })}
            </span>
          </div>
          <div className="field" role="radiogroup" aria-label="Format">Format
            <span style={{ display: 'flex', gap: 8 }}>
              {FORMATS.map((f) => (
                <button key={f} type="button" role="radio" aria-checked={fmt === f} className={fmt === f ? 'chip on' : 'chip'} onClick={() => { setFmt(f); setMsg(''); }}>{f}</button>
              ))}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn btn-p block" onClick={() => setMsg(`Téléchargement de ${file} lancé.`)}>
              <Ph d={DOWNLOAD} size={18} />Télécharger
            </button>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{file}</span>
            {msg !== '' && (
              <p className="pop" role="status" style={{ margin: 0, padding: '12px 14px', borderRadius: 12, background: 'var(--soft)', fontSize: 14 }}>{msg}</p>
            )}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

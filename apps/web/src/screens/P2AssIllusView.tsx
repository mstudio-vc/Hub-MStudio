import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronLeft, ChevronRight } from '@/components/Icon';

/** La maquette affiche toujours l'icône « Marmite », quelle que soit l'illustration. */
const POT = 'M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm94.4,35.2a8,8,0,0,0-11.2-1.6L224,104V80a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8v24L12.8,89.6a8,8,0,0,0-9.6,12.8L32,124v60a32,32,0,0,0,32,32H192a32,32,0,0,0,32-32V124l28.8-21.6A8,8,0,0,0,254.4,91.2Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const N = ['Marmite', 'Couvert', 'Bol', 'Boutique', 'Ticket', 'Courbe'];
const T = ['#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA', '#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA'];
const F = ['#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0', '#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0'];

type Size = { label: string; px: string; slug: string };
const SIZES: Size[] = [
  { label: 'Vectoriel', px: 'SVG / AI', slug: 'vectoriel' },
  { label: 'Grand', px: '2000 px', slug: '2000px' },
  { label: 'Moyen', px: '1000 px', slug: '1000px' },
  { label: 'Petit', px: '500 px', slug: '500px' },
];
const FORMATS = ['AI', 'SVG', 'PNG'] as const;
type Format = (typeof FORMATS)[number];
const SLUG = 'cuisine';

const META: [string, string][] = [
  ['Format source', 'AI'],
  ['Formats', 'AI · SVG · PNG'],
  ['Poids', '1,2 Mo'],
  ['Couleurs', 'RVB'],
];

const navBtn = { color: '#fff', minHeight: 34, padding: '0 10px' } as const;

export default function P2AssIllusView() {
  const [i, setI] = useState(0);
  const [size, setSize] = useState('Vectoriel');
  const [fmt, setFmt] = useState<Format>('SVG');
  const [msg, setMsg] = useState('');

  const L = N.length;
  const cur = SIZES.find((z) => z.label === size) ?? SIZES[0];
  const file = `${SLUG}-${N[i].toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cur.slug}.${fmt.toLowerCase()}`;
  const name = N[i];

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssIllusD, label: 'Cuisine' }} />}>
      <Crumbs items={[
        { label: 'Assets', to: paths.P2Assets },
        { label: 'Illustrations', to: paths.P2AssIllus },
        { label: 'Cuisine', to: paths.P2AssIllusD },
        { label: name },
      ]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: '3 / 2', maxHeight: 560, width: '100%', borderRadius: 24, background: T[i % T.length], color: F[i % F.length], display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms', overflow: 'hidden' }}>
            <Ph d={POT} size={140} />
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label="Précédent" style={navBtn} onClick={() => { setI((i + L - 1) % L); setMsg(''); }}>
              <ChevronLeft size={18} />
            </button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / {L}</span>
            <button type="button" className="btn btn-g" aria-label="Suivant" style={navBtn} onClick={() => { setI((i + 1) % L); setMsg(''); }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </section>
        <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 className="h1" style={{ fontSize: 28 }}>{name}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Cuisine</p>
          </div>
          <dl style={{ margin: 0, border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
            {META.map(([k, v], j) => (
              <div key={k} className="row" style={{ justifyContent: 'space-between', ...(j === 0 ? { borderTop: 0 } : {}) }}>
                <dt className="muted">{k}</dt>
                <dd style={{ margin: 0 }} className="mono">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="field" role="radiogroup" aria-label="Taille (PNG)">Taille (PNG)
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SIZES.map((z) => {
                const on = size === z.label;
                return (
                  <button key={z.label} type="button" role="radio" aria-checked={on} className={on ? 'opt on' : 'opt'} style={{ alignItems: 'center' }} onClick={() => { setSize(z.label); setMsg(''); }}>
                    <span className="radio" style={{ marginTop: 0 }} />
                    <span style={{ flex: 1, fontWeight: 600 }}>{z.label}</span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{z.px}</span>
                  </button>
                );
              })}
            </span>
          </div>
          <div className="field" role="radiogroup" aria-label="Format">Format
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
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

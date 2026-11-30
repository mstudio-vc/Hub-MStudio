import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { ChevronLeft, ChevronRight, Ph } from '@/components/Icon';

const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const NAMES = ['Brand book · Complet', 'Brand book · Allégé', 'Brand book · Une page'];
const TINTS = ['#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA', '#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA'];
const FGS = ['#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0', '#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0'];
const SIZES: [label: string, px: string, key: string][] = [
  ['Complet', '24 pages · 18 Mo', 'complet'],
  ['Allégé', '24 pages · 4,6 Mo', 'allege'],
  ['Une page', '1 page · 900 Ko', 'une-page'],
];
const FORMATS = ['PDF'];
const SLUG = 'brand-book';

const META: [string, string][] = [
  ['Format', 'PDF'],
  ['Pages', '24'],
  ['Poids', '18 Mo'],
  ['Langue', 'Français'],
];

const navBtn = { color: '#fff', minHeight: 34, padding: '0 10px' } as const;

export default function P2AssDocsView() {
  const [i, setI] = useState(0);
  const [size, setSize] = useState('Complet');
  const [fmt, setFmt] = useState('PDF');
  const [msg, setMsg] = useState('');

  const L = NAMES.length;
  const name = NAMES[i];
  const cur = SIZES.find((z) => z[0] === size) ?? SIZES[0];
  const file = `${SLUG}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cur[2]}.${fmt.toLowerCase()}`;

  const go = (n: number) => { setI(n); setMsg(''); };

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssDocsD, label: 'Brand book' }} />}>
      <Crumbs items={[
        { label: 'Assets', to: paths.P2Assets },
        { label: 'Documents', to: paths.P2AssDocs },
        { label: 'Brand book', to: paths.P2AssDocsD },
        { label: name },
      ]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: '3 / 2', maxHeight: 560, width: '100%', borderRadius: 24, background: TINTS[i % TINTS.length], color: FGS[i % FGS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms', overflow: 'hidden' }}>
            <span style={{ width: 260, height: 340, background: '#fff', borderRadius: 10, boxShadow: '0 16px 40px rgba(0,0,0,0.14)', padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ height: 80, borderRadius: 8, background: '#0A46B0' }} />
              <span style={{ height: 10, width: '80%', borderRadius: 5, background: '#E8E1CF' }} />
              <span style={{ height: 10, width: '60%', borderRadius: 5, background: '#E8E1CF' }} />
              <span style={{ height: 70, borderRadius: 8, background: '#FAF5EA' }} />
            </span>
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label="Précédent" style={navBtn} onClick={() => go((i + L - 1) % L)}><ChevronLeft size={18} /></button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / {L}</span>
            <button type="button" className="btn btn-g" aria-label="Suivant" style={navBtn} onClick={() => go((i + 1) % L)}><ChevronRight size={18} /></button>
          </div>
        </section>
        <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 className="h1" style={{ fontSize: 28 }}>{name}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Brand book</p>
          </div>
          <dl style={{ margin: 0, border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
            {META.map(([k, v], n) => (
              <div key={k} className="row" style={{ justifyContent: 'space-between', ...(n === 0 ? { borderTop: 0 } : {}) }}>
                <dt className="muted">{k}</dt>
                <dd style={{ margin: 0 }} className="mono">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="field" role="radiogroup" aria-label="Version">Version
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SIZES.map((z) => {
                const on = size === z[0];
                return (
                  <button key={z[0]} type="button" role="radio" aria-checked={on} className={on ? 'opt on' : 'opt'} style={{ alignItems: 'center' }} onClick={() => { setSize(z[0]); setMsg(''); }}>
                    <span className="radio" style={{ marginTop: 0 }} />
                    <span style={{ flex: 1, fontWeight: 600 }}>{z[0]}</span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{z[1]}</span>
                  </button>
                );
              })}
            </span>
          </div>
          <div className="field" role="radiogroup" aria-label="Format">Format
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {FORMATS.map((f) => {
                const on = fmt === f;
                return (
                  <button key={f} type="button" role="radio" aria-checked={on} className={on ? 'chip on' : 'chip'} onClick={() => { setFmt(f); setMsg(''); }}>{f}</button>
                );
              })}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn btn-p block" onClick={() => setMsg(`Téléchargement de ${file} lancé.`)}><Ph d={DOWNLOAD} size={18} />Télécharger</button>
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

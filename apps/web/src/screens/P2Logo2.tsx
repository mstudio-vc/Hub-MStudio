import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';

type VersionName = 'Couleur' | 'Blanc' | 'Noir' | 'Monochrome';
type Version = { fm: string[]; sz: string; mkBg: string; mkFg: string; mkSh: string; wm: string; pbg: string };

const kumbh = "'Kumbh Sans', sans-serif";
const SLUG = 'logo-horizontal';
const TITLE = 'Logo horizontal';
const NAMES: VersionName[] = ['Couleur', 'Blanc', 'Noir', 'Monochrome'];
const VERSIONS: Record<VersionName, Version> = {
  Couleur: { fm: ['AI', 'PNG', 'PDF'], sz: '1,8 Mo', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0', pbg: '#FFFFFF' },
  Blanc: { fm: ['AI', 'PNG', 'PDF'], sz: '1,6 Mo', mkBg: '#FFFFFF', mkFg: '#0A46B0', mkSh: 'transparent', wm: '#FFFFFF', pbg: '#0A46B0' },
  Noir: { fm: ['AI', 'PNG', 'PDF'], sz: '1,5 Mo', mkBg: '#0F0F0F', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0F0F0F', pbg: '#F2F2F0' },
  Monochrome: { fm: ['PNG', 'PDF'], sz: '320 Ko', mkBg: '#0A46B0', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0A46B0', pbg: '#FFFFFF' },
};

const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

function Preview({ p }: { p: Version }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <span style={{ width: 92, height: 92, borderRadius: 26, background: p.mkBg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms' }}>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 52, color: p.mkFg, textShadow: `4px 4px 0 ${p.mkSh}`, lineHeight: 1 }}>T</span>
      </span>
      <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 72, letterSpacing: '-0.02em', color: p.wm }}>Tajiri</span>
    </span>
  );
}

export default function P2Logo2() {
  const [v, setV] = useState<VersionName>('Couleur');
  const [fmtSel, setFmt] = useState('AI');
  const [msg, setMsg] = useState('');

  const cur = VERSIONS[v];
  const fmt = cur.fm.includes(fmtSel) ? fmtSel : cur.fm[0];
  const file = `${SLUG}-${v.toLowerCase()}.${fmt.toLowerCase()}`;

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Logos, label: 'Logo' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Logo', to: paths.P2Logos }, { label: TITLE }]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ minHeight: 520, border: '1px solid var(--line)', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cur.pbg, transition: 'background 250ms' }}>
            <Preview p={cur} />
          </div>
          <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{file}</span>
        </section>
        <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 className="h1" style={{ fontSize: 28 }}>{TITLE}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Choisissez une version, puis un format.</p>
          </div>
          <div className="field" role="radiogroup" aria-label="Version">Version
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {NAMES.map((n) => (
                <button key={n} type="button" role="radio" aria-checked={v === n} className={v === n ? 'opt on' : 'opt'} style={{ alignItems: 'center' }}
                  onClick={() => { setV(n); setMsg(''); }}>
                  <span className="radio" style={{ marginTop: 0 }} />
                  <span style={{ flex: 1, fontWeight: 600 }}>{`${TITLE} ${n.toLowerCase()}`}</span>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)', width: 56, textAlign: 'right' }}>{VERSIONS[n].sz}</span>
                </button>
              ))}
            </span>
          </div>
          <div className="field" role="radiogroup" aria-label="Format">Format
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {cur.fm.map((f) => (
                <button key={f} type="button" role="radio" aria-checked={fmt === f} className={fmt === f ? 'chip on' : 'chip'}
                  onClick={() => { setFmt(f); setMsg(''); }}>{f}</button>
              ))}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn btn-p block" onClick={() => setMsg(`Téléchargement de ${file} lancé.`)}><Ph d={DOWNLOAD} size={18} />Télécharger</button>
            {msg !== '' && (
              <p className="pop" role="status" style={{ margin: 0, padding: '12px 14px', borderRadius: 12, background: 'var(--soft)', fontSize: 14 }}>{msg}</p>
            )}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

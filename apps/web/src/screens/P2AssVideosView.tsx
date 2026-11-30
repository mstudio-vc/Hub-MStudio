import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronLeft, ChevronRight } from '@/components/Icon';

const VIDEO = 'M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const NAMES = ['Intro 16:9', 'Story 9:16', 'Carré 1:1', 'Outro 16:9'];
const TINTS = ['#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA', '#0A46B0', '#FFC000', '#3F9AF2', '#173060', '#8ED8EA', '#FAF5EA'];
const FGS = ['#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0', '#FFC000', '#0A46B0', '#fff', '#FFC000', '#173060', '#0A46B0'];
const SIZES: { label: string; px: string; short: string }[] = [
  { label: 'Full HD', px: '1920 × 1080', short: '1080p' },
  { label: 'HD', px: '1280 × 720', short: '720p' },
  { label: 'Léger', px: '854 × 480', short: '480p' },
];
const FORMATS = ['MP4', 'MOV'];
const SLUG = 'intro';
const SPECS: [string, string][] = [['Format', 'MP4'], ['Durée', '0:15'], ['Poids', '18 Mo'], ['Image par seconde', '30']];

export default function P2AssVideosView() {
  const [i, setI] = useState(0);
  const [size, setSize] = useState('Full HD');
  const [fmt, setFmt] = useState('MP4');
  const [msg, setMsg] = useState('');

  const L = NAMES.length;
  const name = NAMES[i];
  const cur = SIZES.find((z) => z.label === size) ?? SIZES[0];
  const file = `${SLUG}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${cur.short}.${fmt.toLowerCase()}`;

  const prev = () => { setI((i + L - 1) % L); setMsg(''); };
  const next = () => { setI((i + 1) % L); setMsg(''); };

  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssVideosD, label: 'Intros' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Vidéos', to: paths.P2AssVideos }, { label: 'Intros', to: paths.P2AssVideosD }, { label: name }]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: '16 / 9', maxHeight: 560, width: '100%', borderRadius: 24, background: TINTS[i % TINTS.length], color: FGS[i % FGS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms', overflow: 'hidden' }}>
            <Ph d={VIDEO} size={90} />
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label="Précédent" style={{ color: '#fff', minHeight: 34, padding: '0 10px' }} onClick={prev}><ChevronLeft size={18} /></button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / {L}</span>
            <button type="button" className="btn btn-g" aria-label="Suivant" style={{ color: '#fff', minHeight: 34, padding: '0 10px' }} onClick={next}><ChevronRight size={18} /></button>
          </div>
        </section>
        <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 className="h1" style={{ fontSize: 28 }}>{name}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Intros</p>
          </div>
          <dl style={{ margin: 0, border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
            {SPECS.map(([k, v], n) => (
              <div key={k} className="row" style={{ justifyContent: 'space-between', ...(n === 0 ? { borderTop: 0 } : {}) }}>
                <dt className="muted">{k}</dt>
                <dd style={{ margin: 0 }} className="mono">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="field" role="radiogroup" aria-label="Résolution">Résolution
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SIZES.map((z) => (
                <button key={z.label} type="button" role="radio" aria-checked={size === z.label} className={size === z.label ? 'opt on' : 'opt'} style={{ alignItems: 'center' }} onClick={() => { setSize(z.label); setMsg(''); }}>
                  <span className="radio" style={{ marginTop: 0 }} />
                  <span style={{ flex: 1, fontWeight: 600 }}>{z.label}</span>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{z.px}</span>
                </button>
              ))}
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

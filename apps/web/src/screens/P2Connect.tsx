import { useState } from 'react';
import { saveSourceAssociation, useSourcesSettings } from '@/api/studio';
import type { SourceKey } from '@/api/types';
import { SettingsPage } from '@/layouts/SettingsPage';
import { ListHead } from '@/components/Rows';
import { ToolIcon, type Tool } from '@/components/ToolLogo';

const ORDER: SourceKey[] = ['drive', 'canva', 'figma', 'claude'];

export default function P2Connect() {
  const { startups, sources } = useSourcesSettings();
  const [src, setSrc] = useState<SourceKey>('drive');
  const [link, setLink] = useState('');
  const [assoc, setAssoc] = useState<Record<string, string>>({});

  const c = sources[src];
  const key = (s: string) => src + ':' + s;
  /* La valeur choisie s'affiche tout de suite ; l'API est mise à jour en arrière-plan. */
  const rows = startups.map((s) => ({ s, value: assoc[key(s)] ?? c.assoc[s], options: ['', ...c.options] }));
  const associate = (s: string, value: string) => {
    setAssoc({ ...assoc, [key(s)]: value });
    void saveSourceAssociation(src, s, value);
  };

  return (
    <SettingsPage tab="connect">
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <h1 className="h1" style={{ fontSize: 30 }}>Sources</h1>
        <p className="muted" style={{ margin: 0, maxWidth: 640 }}>Connectez chaque outil une fois, puis associez à chaque startup son dossier.</p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
        <nav aria-label="Sources" style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {ORDER.map((k) => (
            <button key={k} type="button" className={src === k ? 'si on' : 'si'} style={{ border: 0, background: 'transparent', textAlign: 'left', width: '100%', minHeight: 52 }} onClick={() => setSrc(k)}>
              <span className="lgt" style={{ width: 34, height: 34 }}><ToolIcon tool={k as Tool} /></span>
              <span style={{ flex: 1 }}>{sources[k].name}</span>
              <span className="mono" style={{ fontSize: 11 }}>{sources[k].st}</span>
            </button>
          ))}
        </nav>
        <section className="card" style={{ flex: '1 1 520px', minWidth: 0, padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <h2 className="h2" style={{ flex: 1 }}>{c.name}</h2>
            <span className="tag">Mode : {c.mode}</span>
          </div>
          <label className="field" htmlFor="lien">{c.linkLabel}
            <input id="lien" className="input" type="text" placeholder={c.placeholder} value={link} onChange={(e) => setLink(e.target.value)} />
          </label>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>{c.help}</p>
          <div className="tbl">
            <ListHead><span style={{ flex: 1 }}>Startup</span><span style={{ flex: 2 }}>{c.col}</span></ListHead>
            {rows.map((r) => (
              <div key={r.s} className="row">
                <strong style={{ flex: 1 }}>{r.s}</strong>
                <span style={{ flex: 2 }}>
                  <select className="input" aria-label={`${c.col} : ${r.s}`} value={r.value} onChange={(e) => associate(r.s, e.target.value)}>
                    {r.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </span>
              </div>
            ))}
          </div>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>{c.note}</p>
        </section>
      </div>
    </SettingsPage>
  );
}

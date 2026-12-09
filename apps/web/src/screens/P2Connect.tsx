import { useState } from 'react';
import { SettingsPage } from '@/layouts/SettingsPage';
import { ListHead } from '@/components/Rows';
import { ToolIcon, type Tool } from '@/components/ToolLogo';

type Src = 'drive' | 'canva' | 'figma' | 'claude';
type Cfg = { name: string; st: string; mode: string; linkLabel: string; placeholder: string; help: string; col: string; opts: string[]; note: string };

const STARTUPS = ['Tajiri', 'Waribei', 'Revvo', 'Yelema', 'Flot'];
const ORDER: Src[] = ['drive', 'canva', 'figma', 'claude'];

const CFG: Record<Src, Cfg> = {
  drive: { name: 'Google Drive', st: 'Connecté', mode: 'API', linkLabel: 'Lien du dossier Drive ou adresse MCP', placeholder: 'https://drive.google.com/drive/folders/…', help: 'Collez un lien : le hub détecte les dossiers, puis vous choisissez celui de chaque startup.', col: 'Dossier Drive', opts: STARTUPS.map((s) => 'Studio / Startups / ' + s), note: 'Une startup ne voit que son dossier.' },
  canva: { name: 'Canva', st: 'Connecté', mode: 'API', linkLabel: 'Lien du dossier ou de l’équipe Canva', placeholder: 'https://www.canva.com/folder/…', help: 'Collez un lien : le hub détecte les dossiers Canva disponibles.', col: 'Dossier Canva', opts: STARTUPS.map((s) => 'Startups / ' + s), note: 'Les modèles marketing viennent de ce dossier.' },
  figma: { name: 'Figma', st: 'Connecté', mode: 'API', linkLabel: 'Lien de l’équipe ou du projet Figma', placeholder: 'https://www.figma.com/files/team/…', help: 'Collez un lien : le hub détecte les projets Figma.', col: 'Projet Figma', opts: STARTUPS.map((s) => 'Projet « ' + s + ' »'), note: 'Les logos et chartes viennent de ce projet.' },
  claude: { name: 'Claude', st: 'Par lien', mode: 'Lien · MCP', linkLabel: 'Lien d’un artefact ou adresse MCP', placeholder: 'https://claude.ai/…', help: 'À valider avec la tech : on ajoute chaque application par son lien publié.', col: 'Application', opts: ['Application Tajiri', 'Application Waribei'], note: 'Chaque application apparaît dans le menu Applications de sa startup.' },
};

export default function P2Connect() {
  const [src, setSrc] = useState<Src>('drive');
  const [link, setLink] = useState('');
  const [assoc, setAssoc] = useState<Record<string, string>>({});

  const c = CFG[src];
  const key = (s: string) => src + ':' + s;
  const rows = STARTUPS.map((s, k) => {
    const def = src === 'claude' ? (k === 0 ? 'Application Tajiri' : k === 1 ? 'Application Waribei' : '') : c.opts[k];
    const stored = assoc[key(s)];
    return { s, value: stored !== undefined ? stored : def, options: ['', ...c.opts] };
  });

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
              <span style={{ flex: 1 }}>{CFG[k].name}</span>
              <span className="mono" style={{ fontSize: 11 }}>{CFG[k].st}</span>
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
                  <select className="input" aria-label={`${c.col} : ${r.s}`} value={r.value} onChange={(e) => setAssoc({ ...assoc, [key(r.s)]: e.target.value })}>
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

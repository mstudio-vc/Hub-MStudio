import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { Ph, ChevronRight } from '@/components/Icon';
import { ToolIcon, type Tool } from '@/components/ToolLogo';

type SourceKey = 'drive' | 'figma' | 'canva' | 'claude';

type Consent = {
  name: string;
  desc: string;
  url: string;
  title: string;
  perms: string[];
  note: string;
  cta: string;
  isOauth: boolean;
  roots: string[];
};

const ORDER: SourceKey[] = ['drive', 'figma', 'canva', 'claude'];

const SOURCES: Record<SourceKey, Consent> = {
  drive: {
    name: 'Google Drive', desc: 'Logos, photos et documents de chaque startup.',
    url: 'accounts.google.com', title: 'M Studio Hub souhaite accéder à votre Google Drive',
    perms: ['Voir les fichiers et dossiers partagés', 'Lire les noms, aperçus et dates de modification', 'Aucun droit d’écriture : rien n’est modifié ni supprimé'],
    note: 'Vous pouvez retirer cet accès à tout moment depuis votre compte Google.', cta: 'Autoriser', isOauth: true,
    roots: ['Dossier partagé « Startups »', 'Dossier partagé « Administration »', 'Mon Drive personnel'],
  },
  figma: {
    name: 'Figma', desc: 'Chartes et maquettes.',
    url: 'figma.com/oauth', title: 'M Studio Hub souhaite accéder à votre équipe Figma',
    perms: ['Voir les projets et fichiers de l’équipe', 'Lire les vignettes et les versions', 'Aucun droit d’écriture'],
    note: 'Seul un administrateur de l’équipe peut autoriser cet accès.', cta: 'Autoriser', isOauth: true,
    roots: ['Équipe M Studio', 'Brouillons'],
  },
  canva: {
    name: 'Canva', desc: 'Modèles marketing et réseaux sociaux.',
    url: 'canva.com/oauth', title: 'M Studio Hub souhaite accéder à votre équipe Canva',
    perms: ['Voir les designs et dossiers de l’équipe', 'Lire les aperçus', 'Exporter un design en PNG ou PDF'],
    note: 'Votre administrateur Canva doit avoir autorisé l’intégration.', cta: 'Autoriser', isOauth: true,
    roots: ['Startups', 'Marque M Studio'],
  },
  claude: {
    name: 'Claude', desc: 'Applications créées dans Claude, ajoutées par lien.',
    url: 'claude.ai', title: 'Ajouter une application Claude', perms: [],
    note: 'Claude ne propose pas de connexion de compte : on ajoute chaque application par son lien publié.', cta: 'Ajouter', isOauth: false,
    roots: ['Aucun'],
  },
};

const LOCK = 'M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z';
const CHECK_SQ = 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z';

const sep = <span style={{ flex: 1, height: 2, background: 'var(--line-2)', maxWidth: 70 }} />;

export default function P2Onboarding() {
  const [open, setOpen] = useState<SourceKey | ''>('');
  const [done, setDone] = useState<Record<SourceKey, boolean>>({ drive: false, figma: false, canva: false, claude: false });
  const [root, setRoot] = useState<Record<SourceKey, string>>({ drive: 'Dossier partagé « Startups »', figma: 'Équipe M Studio', canva: 'Startups', claude: '' });

  const count = ORDER.filter((k) => done[k]).length;
  const c = open ? SOURCES[open] : null;

  const deny = () => setOpen('');
  const allow = () => {
    if (open) setDone({ ...done, [open]: true });
    setOpen('');
  };

  return (
    <div className="app" style={{ minHeight: '100vh', justifyContent: 'center', position: 'relative', background: 'var(--soft)' }}>
      <main className="main" style={{ maxWidth: 780, gap: 0, padding: '40px 24px 0', justifyContent: 'flex-start' }}>
        <div className="rise" style={{ '--i': 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="wsm" style={{ width: 38, height: 38, borderRadius: 11, fontSize: 18 }}>M</span>
            <span><strong>Configuration du hub</strong><br /><span className="muted" style={{ fontSize: 13 }}>Une seule fois, pour tout le studio</span></span>
          </span>
        </div>
        <ol className="rise" style={{ '--i': 1, margin: '0 0 28px', padding: 0, listStyle: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
          <li className="step on"><b>1</b>Connecter les sources</li>
          {sep}
          <li className="step"><b>2</b>Associer les startups</li>
          {sep}
          <li className="step"><b>3</b>Terminer</li>
        </ol>
        <div className="rise" style={{ '--i': 2, display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
          <h1 className="h1" style={{ fontSize: 32 }}>Connectez vos outils</h1>
          <p className="muted" style={{ margin: 0, fontSize: 16 }}>Le hub lit vos fichiers en lecture seule. Il ne modifie ni ne supprime rien.</p>
        </div>
        <section className="rise" style={{ '--i': 3, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Sources">
          {ORDER.map((k) => {
            const s = SOURCES[k];
            const isDone = done[k];
            const label = isDone ? 'Reconnecter' : (k === 'claude' ? 'Ajouter un lien' : 'Connecter');
            return (
              <div key={k} className="card" style={{ padding: '18px 22px', display: 'grid', gridTemplateColumns: '46px 1fr 150px', columnGap: 16, rowGap: 12, alignItems: 'center' }}>
                <span className="lgt" style={{ width: 46, height: 46, borderRadius: 13 }}><ToolIcon tool={k as Tool} size={26} /></span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 24 }}>
                    <strong style={{ lineHeight: 1 }}>{s.name}</strong>
                    {isDone && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 22, padding: '0 10px', borderRadius: 999, background: '#E3F4F2', color: '#1B746B', fontSize: 12, fontWeight: 600, lineHeight: 1 }}>
                        <span className="dot" style={{ width: 6, height: 6, flexBasis: 6, background: '#1B746B' }} />Connecté
                      </span>
                    )}
                  </span>
                  <span className="muted" style={{ fontSize: 14 }}>{s.desc}</span>
                </span>
                {!isDone && (
                  <button type="button" className="btn btn-p" onClick={() => setOpen(k)} style={{ width: 150, justifyContent: 'center' }}>{label}</button>
                )}
                {isDone && (
                  <span style={{ gridColumn: '2 / span 2', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{k === 'claude' ? '' : 'compte@mstudio.africa'}</span>
                    <select className="input sm" aria-label={`Dossier racine : ${s.name}`} value={root[k]} onChange={(e) => setRoot({ ...root, [k]: e.target.value })} style={{ minWidth: 260 }}>
                      {s.roots.map((v) => <option key={v} value={v}>{v}</option>)}
                    </select>
                    <button type="button" className="btn btn-o" onClick={() => setOpen(k)} title="Changer de compte ou de Drive" style={{ minHeight: 40, padding: '0 18px', borderColor: 'var(--ink)' }}>Reconnecter</button>
                  </span>
                )}
              </div>
            );
          })}
        </section>
        <div style={{ position: 'sticky', bottom: 0, padding: '18px 0 24px', background: 'var(--soft)', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 14, marginTop: 32 }}>
          <Link className="btn btn-g" to={paths.P2Home}>Passer cette étape</Link>
          <span className="hsep" />
          <span className="muted" style={{ fontSize: 14 }}>{count} source(s) connectée(s)</span>
          <Link className="btn btn-p" to={paths.P2Home} style={{ marginLeft: 'auto' }}>Continuer <ChevronRight /></Link>
        </div>
      </main>
      {open && c && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,15,15,0.5)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '56px 32px 32px', zIndex: 50 }}>
          <div className="pop" role="dialog" aria-label="Fenêtre d’autorisation" style={{ width: '100%', maxWidth: 460, maxHeight: 'calc(100vh - 88px)', overflow: 'auto', background: '#fff', borderRadius: 16, boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, padding: '0 14px', background: 'var(--soft)', borderBottom: '1px solid var(--line)' }}>
              <Ph d={LOCK} size={14} />
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{c.url}</span>
            </div>
            <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ToolIcon tool={open as Tool} size={32} />
                <span className="wsm" style={{ width: 32, height: 32, borderRadius: 9, fontSize: 15 }}>M</span>
              </span>
              <strong style={{ fontSize: 20, lineHeight: 1.25 }}>{c.title}</strong>
              {c.isOauth && (
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {c.perms.map((t) => (
                    <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14 }}>
                      <span style={{ marginTop: 1 }}><Ph d={CHECK_SQ} size={16} /></span>{t}
                    </li>
                  ))}
                </ul>
              )}
              {!c.isOauth && (
                <label className="field" htmlFor="lk">Lien d’un artefact Claude ou adresse MCP<input id="lk" className="input" type="text" placeholder="https://claude.ai/…" /></label>
              )}
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>{c.note}</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-g" onClick={deny}>Annuler</button>
                <button type="button" className="btn btn-p" onClick={allow}>{c.cta}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

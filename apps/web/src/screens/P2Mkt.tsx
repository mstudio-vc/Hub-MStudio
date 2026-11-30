import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader } from '@/components/Shell';
import { Ph, PH, ChevronRight } from '@/components/Icon';

type Family = { to: string; name: string; desc: string; icon: string; domaine: string[] };

const LIST_ICON = 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM68,188a12,12,0,1,1,12-12A12,12,0,0,1,68,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,68,140Zm0-48A12,12,0,1,1,80,80,12,12,0,0,1,68,92Zm124,92H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Z';

const FAMILIES: Family[] = [
  { to: paths.P2MktSocial, name: 'Réseaux sociaux', desc: 'Posts, stories, carrousels, couvertures', domaine: ['Digital'], icon: 'M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z' },
  { to: paths.P2Mkt1, name: 'Publicité', desc: 'Bannières web, annonces Meta et Google', domaine: ['Digital'], icon: 'M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32L167.6,99.71h0l-37.71,37.71-23.95,23.95a40,40,0,0,0,62-35.67,8,8,0,1,1,16-.9,56,56,0,0,1-95.5,42.79h0a56,56,0,0,1,73.13-84.43L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z' },
  { to: paths.P2Mkt2, name: 'Emailing', desc: 'Newsletters et e-mails de campagne', domaine: ['Digital'], icon: 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z' },
  { to: paths.P2Mkt3, name: 'Vidéo et motion', desc: 'Intros, stories animées, sous-titres', domaine: ['Digital'], icon: 'M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z' },
  { to: paths.P2MktPrint, name: 'Print', desc: 'Flyers, affiches, kakemonos, papeterie', domaine: ['Print'], icon: 'M239.22,59.44l-45.63,95.82a3.54,3.54,0,0,1-.16.34l-34.21,71.84a8,8,0,1,1-14.44-6.88L173.62,160H40a8,8,0,0,1-5.66-13.66L76.69,104,34.34,61.66A8,8,0,0,1,40,48H232a8,8,0,0,1,7.22,11.44Z' },
  { to: paths.P2Mkt4, name: 'Packaging et signalétique', desc: 'Emballages, étiquettes, PLV, enseignes', domaine: ['Print'], icon: 'M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z' },
  { to: paths.P2Mkt5, name: 'Événementiel', desc: 'Stands, badges, invitations, goodies, textile', domaine: ['Événementiel'], icon: 'M232,104a8,8,0,0,0,8-8V64a16,16,0,0,0-16-16H32A16,16,0,0,0,16,64V96a8,8,0,0,0,8,8,24,24,0,0,1,0,48,8,8,0,0,0-8,8v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160a8,8,0,0,0-8-8,24,24,0,0,1,0-48ZM32,167.2a40,40,0,0,0,0-78.4V64H88V192H32Z' },
  { to: paths.P2Mkt6, name: 'Presse et lancement', desc: 'Communiqués, présentations, campagnes', domaine: ['Communication'], icon: 'M200,72H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48,48,0,0,0,200,72ZM179,207.89l0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z' },
];

export default function P2Mkt() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [domaine, setDomaine] = useState('');
  const visible = FAMILIES.map((f) => !domaine || f.domaine.includes(domaine));
  const empty = !visible.some(Boolean);

  return (
    <AppShell header={<StartupHeader tab="mkt" back={{ to: paths.P2Home, label: 'Toutes les startups' }} />}>
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: '1 1 260px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Marketing</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>Les modèles de la marque, par famille.</p>
        </div>
        <select className="input sm" aria-label="Domaine" value={domaine} onChange={(e) => setDomaine(e.target.value)}>
          <option value="">Domaine</option>
          <option value="Digital">Digital</option>
          <option value="Print">Print</option>
          <option value="Événementiel">Événementiel</option>
          <option value="Communication">Communication</option>
        </select>
        <span className="vtog" role="group" aria-label="Affichage">
          <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}><Ph d={PH.grid} size={16} />Grille</button>
          <button type="button" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}><Ph d={LIST_ICON} size={16} />Liste</button>
        </span>
      </div>
      <section className={view === 'grid' ? 'vgrid' : 'vlist'} style={{ paddingTop: 8 }} aria-label="Marketing">
        {FAMILIES.map((f, i) => (
          <Link key={f.name} className="card it fo" style={{ '--i': i, ...(visible[i] ? {} : { display: 'none' }) }} to={f.to}>
            <span className="prev"><Ph d={f.icon} size={34} /></span>
            <span className="inf" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ fontSize: 15 }}>{f.name}</strong>
                <span className="muted" style={{ fontSize: 13 }}>{f.desc}</span>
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

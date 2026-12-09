import { useState } from 'react';
import { paths } from '@/lib/paths';
import { MKT_DOMAINES, MKT_FAMILIES } from '@/lib/marketing';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { FolderCard } from '@/components/FolderCard';
import { FilterSelect, ViewToggle, type ViewMode } from '@/components/ViewControls';

export default function P2Mkt() {
  const [view, setView] = useState<ViewMode>('grid');
  const [domaine, setDomaine] = useState('');
  const visible = MKT_FAMILIES.map((f) => !domaine || f.domaine.includes(domaine));
  const empty = !visible.some(Boolean);

  return (
    <StartupPage tab="mkt" back={{ to: paths.P2Home, label: 'Toutes les startups' }}>
      <PageToolbar title="Marketing" subtitle="Les modèles de la marque, par famille.">
        <FilterSelect label="Domaine" options={MKT_DOMAINES} value={domaine} onChange={setDomaine} />
        <ViewToggle view={view} onChange={setView} />
      </PageToolbar>
      <section className={view === 'grid' ? 'vgrid' : 'vlist'} style={{ paddingTop: 8 }} aria-label="Marketing">
        {MKT_FAMILIES.map((f, i) => (
          <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.desc} frame="none" chevronSize={16} hidden={!visible[i]}
            preview={<Ph d={f.icon} size={34} />} />
        ))}
      </section>
      {empty && <p className="muted" role="status">Aucun résultat avec ces filtres.</p>}
    </StartupPage>
  );
}

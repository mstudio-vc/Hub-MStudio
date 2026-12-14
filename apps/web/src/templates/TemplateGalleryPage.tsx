import { useTo } from '@/lib/nav';
import type { ScreenId } from '@/lib/paths';
import { mktFamily } from '@/lib/marketing';
import { useStartup, useTemplates } from '@/api/startups';
import { StartupPage } from '@/layouts/StartupPage';
import { IconPageTitle } from '@/components/PageTitle';
import { TemplateCard } from '@/components/TemplateCard';

/** Galerie des modèles d'une famille marketing (titre, description et icône viennent de `MKT_FAMILIES`). */
export function TemplateGalleryPage({ family, downloadLabelled }: { family: ScreenId; downloadLabelled?: boolean }) {
  const to = useTo();
  const f = mktFamily(family);
  const startup = useStartup();
  const templates = useTemplates(f.slug);
  return (
    <StartupPage
      tab="mkt"
      back={{ to: to('P2Mkt'), label: 'Marketing' }}
      crumbs={[{ label: 'Marketing', to: to('P2Mkt') }, { label: f.name }]}
    >
      <IconPageTitle icon={f.icon} title={f.name} subtitle={f.desc} />
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {templates.map((t, i) => <TemplateCard key={t.name} s={startup} t={t} i={i + 1} downloadLabelled={downloadLabelled} />)}
      </section>
      <p className="muted" style={{ margin: 0, fontSize: 14, maxWidth: 720 }}>« Dupliquer dans Canva » ouvre une copie du modèle dans votre compte Canva. « Télécharger » exporte en PNG ou PDF.</p>
    </StartupPage>
  );
}

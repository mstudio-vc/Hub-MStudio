import { useState } from 'react';
import { useTo } from '@/lib/nav';
import { useStartup } from '@/api/startups';
import type { LogoLayout, LogoVersionName } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { ChipRadioGroup, OptionRadioGroup } from '@/components/Choice';
import { LogoLarge } from '@/components/LogoMark';
import { DetailAside, DetailColumns, DownloadBlock, FileName } from '@/components/Detail';

/** Détail d'un type de logo : aperçu, choix de la version puis du format, téléchargement. */
export function LogoDetailPage({ layout, slug, title, versions }: {
  layout: LogoLayout;
  /** Préfixe du nom de fichier téléchargé. */
  slug: string;
  title: string;
  versions: LogoVersionName[];
}) {
  const to = useTo();
  const startup = useStartup();
  const all = startup.logoVersions;
  const [v, setV] = useState<LogoVersionName>('Couleur');
  const [fmtSel, setFmt] = useState('AI');
  const [msg, setMsg] = useState('');

  const cur = all[v];
  const fmt = cur.fm.includes(fmtSel) ? fmtSel : cur.fm[0];
  const file = `${slug}-${v.toLowerCase()}.${fmt.toLowerCase()}`;

  return (
    <StartupPage
      tab="assets"
      back={{ to: to('P2Logos'), label: 'Logo' }}
      crumbs={[{ label: 'Assets', to: to('P2Assets') }, { label: 'Logo', to: to('P2Logos') }, { label: title }]}
    >
      <DetailColumns>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ minHeight: 520, border: '1px solid var(--line)', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cur.pbg, transition: 'background 250ms' }}>
            <LogoLarge s={startup} v={cur} layout={layout} />
          </div>
          <FileName>{file}</FileName>
        </section>
        <DetailAside title={title} subtitle="Choisissez une version, puis un format.">
          <OptionRadioGroup
            label="Version"
            options={versions.map((n) => ({ value: n, label: `${title} ${n.toLowerCase()}`, hint: all[n].sz }))}
            value={v}
            onChange={(n) => { setV(n); setMsg(''); }}
            hintStyle={{ width: 56, textAlign: 'right' }}
          />
          <ChipRadioGroup label="Format" options={cur.fm} value={fmt} onChange={(f) => { setFmt(f); setMsg(''); }} />
          <DownloadBlock file={file} message={msg} onDownload={() => setMsg(`Téléchargement de ${file} lancé.`)} />
        </DetailAside>
      </DetailColumns>
    </StartupPage>
  );
}

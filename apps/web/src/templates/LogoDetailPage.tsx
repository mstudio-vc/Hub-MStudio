import { useState, type ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { LOGO_VERSIONS, type LogoVersion, type LogoVersionName } from '@/lib/logo';
import { StartupPage } from '@/layouts/StartupPage';
import { ChipRadioGroup, OptionRadioGroup } from '@/components/Choice';
import { DetailAside, DetailColumns, DownloadBlock, FileName } from '@/components/Detail';

/** Détail d'un type de logo : aperçu, choix de la version puis du format, téléchargement. */
export function LogoDetailPage({ slug, title, versions, preview }: {
  /** Préfixe du nom de fichier téléchargé. */
  slug: string;
  title: string;
  versions: LogoVersionName[];
  preview: (v: LogoVersion) => ReactNode;
}) {
  const [v, setV] = useState<LogoVersionName>('Couleur');
  const [fmtSel, setFmt] = useState('AI');
  const [msg, setMsg] = useState('');

  const cur = LOGO_VERSIONS[v];
  const fmt = cur.fm.includes(fmtSel) ? fmtSel : cur.fm[0];
  const file = `${slug}-${v.toLowerCase()}.${fmt.toLowerCase()}`;

  return (
    <StartupPage
      tab="assets"
      back={{ to: paths.P2Logos, label: 'Logo' }}
      crumbs={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Logo', to: paths.P2Logos }, { label: title }]}
    >
      <DetailColumns>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ minHeight: 520, border: '1px solid var(--line)', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cur.pbg, transition: 'background 250ms' }}>
            {preview(cur)}
          </div>
          <FileName>{file}</FileName>
        </section>
        <DetailAside title={title} subtitle="Choisissez une version, puis un format.">
          <OptionRadioGroup
            label="Version"
            options={versions.map((n) => ({ value: n, label: `${title} ${n.toLowerCase()}`, hint: LOGO_VERSIONS[n].sz }))}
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

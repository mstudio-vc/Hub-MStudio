import { useState, type ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { tint } from '@/lib/palette';
import { StartupPage } from '@/layouts/StartupPage';
import { ChevronLeft, ChevronRight } from '@/components/Icon';
import { ChipRadioGroup, OptionRadioGroup } from '@/components/Choice';
import { DetailAside, DetailColumns, DownloadBlock, MetaList } from '@/components/Detail';

export type ViewerOption = { label: string; hint: string; slug: string };

const NAV_BTN = { color: '#fff', minHeight: 34, padding: '0 10px' } as const;

/**
 * Visionneuse d'un asset : aperçu avec navigation entre les éléments du dossier,
 * fiche technique, choix d'une déclinaison et d'un format, téléchargement.
 */
export function AssetViewerPage({
  list, folder, names, preview, aspect = '3 / 2', clip = true, navLabels = ['Précédent', 'Suivant'],
  meta, optionsLabel, options, defaultOption, formats, defaultFormat, wrapFormats, fileStem,
}: {
  /** Liste de dossiers (2ᵉ niveau du fil d'Ariane). */
  list: { label: string; to: string };
  /** Dossier courant (bouton retour, 3ᵉ niveau du fil d'Ariane, sous-titre). */
  folder: { label: string; to: string };
  /** Noms des éléments du dossier, dans l'ordre de navigation. */
  names: string[];
  /** Contenu de l'aperçu, posé sur l'aplat de couleur de l'élément courant. */
  preview: ReactNode;
  aspect?: string;
  /** false : l'aperçu n'est pas rogné (`overflow` absent). */
  clip?: boolean;
  navLabels?: [prev: string, next: string];
  meta: [label: string, value: string][];
  optionsLabel: string;
  options: ViewerOption[];
  defaultOption: string;
  formats: string[];
  defaultFormat: string;
  wrapFormats?: boolean;
  /** Début du nom de fichier pour l'élément `i` ; la déclinaison et l'extension sont ajoutées. */
  fileStem: (i: number, name: string) => string;
}) {
  const [i, setI] = useState(0);
  const [option, setOption] = useState(defaultOption);
  const [fmt, setFmt] = useState(defaultFormat);
  const [msg, setMsg] = useState('');

  const L = names.length;
  const name = names[i];
  const cur = options.find((o) => o.label === option) ?? options[0];
  const file = `${fileStem(i, name)}-${cur.slug}.${fmt.toLowerCase()}`;
  const [bg, fg] = tint(i);
  const go = (n: number) => { setI(n); setMsg(''); };

  return (
    <StartupPage
      tab="assets"
      back={folder}
      crumbs={[{ label: 'Assets', to: paths.P2Assets }, list, folder, { label: name }]}
    >
      <DetailColumns>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: aspect, maxHeight: 560, width: '100%', borderRadius: 24, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms', ...(clip ? { overflow: 'hidden' } : {}) }}>
            {preview}
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label={navLabels[0]} style={NAV_BTN} onClick={() => go((i + L - 1) % L)}><ChevronLeft size={18} /></button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / {L}</span>
            <button type="button" className="btn btn-g" aria-label={navLabels[1]} style={NAV_BTN} onClick={() => go((i + 1) % L)}><ChevronRight size={18} /></button>
          </div>
        </section>
        <DetailAside title={name} subtitle={folder.label}>
          <MetaList rows={meta} />
          <OptionRadioGroup
            label={optionsLabel}
            options={options.map((o) => ({ value: o.label, label: o.label, hint: o.hint }))}
            value={option}
            onChange={(v) => { setOption(v); setMsg(''); }}
          />
          <ChipRadioGroup label="Format" options={formats} value={fmt} onChange={(v) => { setFmt(v); setMsg(''); }} wrap={wrapFormats} />
          <DownloadBlock file={file} showFile message={msg} onDownload={() => setMsg(`Téléchargement de ${file} lancé.`)} />
        </DetailAside>
      </DetailColumns>
    </StartupPage>
  );
}

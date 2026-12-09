import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTo } from '@/lib/nav';
import { useAssetFolder, useStartup } from '@/api/startups';
import type { AssetKind } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { ChevronLeft, ChevronRight } from '@/components/Icon';
import { ChipRadioGroup, OptionRadioGroup } from '@/components/Choice';
import { DetailAside, DetailColumns, DownloadBlock, MetaList } from '@/components/Detail';
import { ItemPreview } from '@/components/AssetVisual';
import { tintOf } from '@/components/Tint';
import { ASSET_KINDS } from './assetKinds';

const NAV_BTN = { color: '#fff', minHeight: 34, padding: '0 10px' } as const;

/**
 * Visionneuse d'un asset : aperçu avec navigation entre les éléments du dossier,
 * fiche technique, choix d'une déclinaison et d'un format, téléchargement.
 * L'élément affiché est celui de l'URL (`:item`) ; s'il est inconnu, le premier du dossier.
 */
export function AssetViewerPage({ kind }: { kind: Exclude<AssetKind, 'logo'> }) {
  const to = useTo();
  const navigate = useNavigate();
  const params = useParams();
  const startup = useStartup();
  const { category, folder, items, viewer } = useAssetFolder(kind);
  const view = ASSET_KINDS[kind];
  const { options, formats, meta, optionsLabel } = viewer;
  const navLabels = view.navLabels ?? ['Précédent', 'Suivant'];

  const [option, setOption] = useState(viewer.defaultOption);
  const [fmt, setFmt] = useState(viewer.defaultFormat);
  const [msg, setMsg] = useState('');

  const L = items.length;
  const i = Math.max(0, items.findIndex((it) => it.slug === params.item));
  const item = items[i];
  const name = item.name;
  const cur = options.find((o) => o.label === option) ?? options[0];
  const file = `${item.file}-${cur.slug}.${fmt.toLowerCase()}`;
  const [bg, fg] = tintOf(startup.brand, i);
  const go = (n: number) => { setMsg(''); navigate(to(view.item, { item: items[n].slug }), { replace: true }); };

  const list = { label: category.name, to: to(view.list) };
  const back = { label: folder.name, to: to(view.folder) };

  return (
    <StartupPage
      tab="assets"
      back={back}
      crumbs={[{ label: 'Assets', to: to('P2Assets') }, list, back, { label: name }]}
    >
      <DetailColumns>
        <section className="rise" style={{ '--i': 0, flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
          <div style={{ aspectRatio: view.viewAspect ?? '3 / 2', maxHeight: 560, width: '100%', borderRadius: 24, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms', ...(view.clip === false ? {} : { overflow: 'hidden' }) }}>
            <ItemPreview s={startup} visual={item.visual} icon={view.viewIcon} />
          </div>
          <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 4, padding: 6, borderRadius: 14, background: '#0F0F0F', color: '#fff' }}>
            <button type="button" className="btn btn-g" aria-label={navLabels[0]} style={NAV_BTN} onClick={() => go((i + L - 1) % L)}><ChevronLeft size={18} /></button>
            <span className="mono" style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>{i + 1} / {L}</span>
            <button type="button" className="btn btn-g" aria-label={navLabels[1]} style={NAV_BTN} onClick={() => go((i + 1) % L)}><ChevronRight size={18} /></button>
          </div>
        </section>
        <DetailAside title={name} subtitle={folder.name}>
          <MetaList rows={meta} />
          <OptionRadioGroup
            label={optionsLabel}
            options={options.map((o) => ({ value: o.label, label: o.label, hint: o.hint }))}
            value={option}
            onChange={(v) => { setOption(v); setMsg(''); }}
          />
          <ChipRadioGroup label="Format" options={formats} value={fmt} onChange={(v) => { setFmt(v); setMsg(''); }} wrap={view.wrapFormats} />
          <DownloadBlock file={file} showFile message={msg} onDownload={() => setMsg(`Téléchargement de ${file} lancé.`)} />
        </DetailAside>
      </DetailColumns>
    </StartupPage>
  );
}

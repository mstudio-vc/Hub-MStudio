import { useState } from 'react';
import { paths } from '@/lib/paths';
import { AppShell } from '@/layouts/AppShell';
import { StartupHeader } from '@/layouts/headers';
import { BRAND_KEYFRAMES, lblBlue, lblLight } from '@/components/brand/Tile';
import { ColorsTile, HeroTile, InsightTile, LogoBgTile, MarqueeTile, TypeTile, ValuesTile, VoiceTile } from '@/components/brand/IdentityTiles';
import { PersonasTile } from '@/components/brand/PersonasTile';
import { FeaturesTile } from '@/components/brand/FeaturesTile';
import { CodesTile, ComponentsTile, GridTile, HierarchyTile, IconsTile, LogoUsageTile, MotionTile, PatternTile, PhotosTile } from '@/components/brand/SystemTiles';
import { InSituTile, KitTile, MessagesTile } from '@/components/brand/UsageTiles';

export default function P2Brand() {
  const [toast, setToast] = useState('');
  return (
    <AppShell header={<StartupHeader tab="brand" back={{ to: paths.P2Home, label: 'Toutes les startups' }} />}>
      <style>{BRAND_KEYFRAMES}</style>
      <div style={{ background: '#FAF5EA', borderRadius: 36, padding: 18 }}>
        <section className="bento" style={{ gridAutoRows: '92px', gap: 14, gridAutoFlow: 'row dense' }} aria-label="Brand book de Tajiri">
          <HeroTile />
          <LogoBgTile />
          <ColorsTile toast={toast} onCopy={(h) => setToast(`${h} copié`)} />
          <TypeTile />
          <ValuesTile />
          <InsightTile value={85} text="ne font pas d’inventaire" bg="#0B2A6B" fg="#fff" lbl={lblLight} />
          <InsightTile value={92} text="notent tout dans un cahier" bg="#8ED8EA" fg="#0B2A6B" lbl={lblBlue} />
          <VoiceTile />
          <MarqueeTile />
          <PersonasTile />
          <FeaturesTile />
          <IconsTile />
          <PatternTile />
          <PhotosTile />
          <LogoUsageTile />
          <CodesTile />
          <HierarchyTile />
          <ComponentsTile />
          <GridTile />
          <MotionTile />
          <InSituTile />
          <MessagesTile />
          <KitTile onDownload={() => setToast('Téléchargement du kit lancé')} />
        </section>
      </div>
    </AppShell>
  );
}

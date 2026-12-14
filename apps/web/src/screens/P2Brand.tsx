import { useState } from 'react';
import { useBrandBook, useStartup } from '@/api/startups';
import { StartupPage } from '@/layouts/StartupPage';
import { BRAND_KEYFRAMES, lblBlue, lblLight } from '@/components/brand/Tile';
import { ColorsTile, HeroTile, InsightTile, LogoBgTile, MarqueeTile, TypeTile, ValuesTile, VoiceTile } from '@/components/brand/IdentityTiles';
import { PersonasTile } from '@/components/brand/PersonasTile';
import { FeaturesTile } from '@/components/brand/FeaturesTile';
import { CodesTile, ComponentsTile, GridTile, HierarchyTile, IconsTile, LogoUsageTile, MotionTile, PatternTile, PhotosTile } from '@/components/brand/SystemTiles';
import { InSituTile, KitTile, MessagesTile } from '@/components/brand/UsageTiles';

export default function P2Brand() {
  const s = useStartup();
  const book = useBrandBook();
  const e = book.editorial;
  const [toast, setToast] = useState('');
  return (
    <StartupPage tab="brand">
      <style>{BRAND_KEYFRAMES}</style>
      <div style={{ background: '#FAF5EA', borderRadius: 36, padding: 18 }}>
        <section className="bento" style={{ gridAutoRows: '92px', gap: 14, gridAutoFlow: 'row dense' }} aria-label={`Brand book de ${s.name}`}>
          <HeroTile s={s} hero={book.hero} />
          <LogoBgTile s={s} backgrounds={book.backgrounds} />
          <ColorsTile colors={book.colors} toast={toast} onCopy={(h) => setToast(`${h} copié`)} />
          <TypeTile s={s} typography={book.typography} />
          {e && (
            <>
              <ValuesTile values={e.values} />
              {e.insights.map((n) => <InsightTile key={n.value} value={n.value} text={n.text} bg={n.bg} fg={n.fg} lbl={n.tone === 'light' ? lblLight : lblBlue} />)}
              <VoiceTile quotes={e.voice} />
              <MarqueeTile list={e.marquee} />
              <PersonasTile personas={e.personas} />
              <FeaturesTile menu={e.menu} order={e.order} />
              <IconsTile tiles={e.iconTiles} />
              <PatternTile />
              <PhotosTile photos={e.photos} />
              <LogoUsageTile s={s} />
              <CodesTile codes={e.codes} />
              <HierarchyTile />
              <ComponentsTile />
              <GridTile />
              <MotionTile />
              <InSituTile items={e.inSitu} />
              <MessagesTile />
              <KitTile onDownload={() => setToast('Téléchargement du kit lancé')} />
            </>
          )}
        </section>
      </div>
    </StartupPage>
  );
}

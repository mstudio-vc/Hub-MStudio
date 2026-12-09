import { useState, type CSSProperties } from 'react';
import { ICONS } from '@/lib/icons';
import { KUMBH } from '@/lib/logo';
import { BG, COLORS, MARQUEE, VALUES, VOICE, WEIGHTS } from '@/lib/brand';
import { Ph } from '@/components/Icon';
import { BrandLockup, BrandMark } from '@/components/LogoMark';
import { Tile, ghostTag, lblBlue, lblDark, lblLight } from './Tile';

/* Tuiles d'identité : accroche, logo, couleurs, typographie, valeurs, ton. */

export function HeroTile() {
  return (
    <Tile col={8} row={5} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0', position: 'relative', padding: 28 }}>
      <span style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-35deg, transparent 0 18px, rgba(255,255,255,0.12) 18px 28px)', backgroundSize: '200% 200%', animation: 'stripes 9s linear infinite' }} />
      <span style={{ position: 'absolute', right: -50, bottom: -150, fontFamily: KUMBH, fontWeight: 800, fontStyle: 'italic', fontSize: 560, lineHeight: 1, color: '#FFC000', textShadow: '14px 14px 0 #3F9AF2' }}>T</span>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <BrandLockup box={40} radius={10} font={24} word={28} gap={8} />
          <span className="tag" style={ghostTag}>Brand book · v1.0</span>
        </div>
        <div style={{ fontFamily: KUMBH, fontSize: 72, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 620 }}>
          Nous simplifions la gestion de votre restaurant.
          <span style={{ display: 'block', marginTop: 18, fontSize: 17, fontWeight: 600, lineHeight: 1.4, maxWidth: 440, opacity: 0.9 }}>Tajiri est une application SaaS qui structure et facilite la gestion des restaurants, pour les moderniser et les rendre plus rentables.</span>
        </div>
      </div>
    </Tile>
  );
}

export function LogoBgTile() {
  const [bg, setBg] = useState(0);
  const lg = BG[bg];
  return (
    <Tile col={4} row={3} style={{ background: lg.bg, color: lg.fg, transition: 'background 300ms', borderColor: 'var(--line)' }}>
      <span className="lbl" style={{ color: 'inherit' }}>Logo · fond</span>
      <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {BG.map((b, i) => (
          <button key={b.name} type="button" aria-pressed={bg === i} aria-label={`Fond ${b.name}`} onClick={() => setBg(i)}
            style={{ width: 26, height: 26, borderRadius: '50%', border: `2px solid ${bg === i ? '#3F9AF2' : 'rgba(128,128,128,0.4)'}`, background: b.c, padding: 0 }} />
        ))}
      </span>
      <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <BrandMark box={52} radius={14} font={32} shadow={false} bg={lg.mkBg} fg={lg.mkFg} sh={lg.mkSh} />
        <span style={{ fontFamily: KUMBH, fontWeight: 800, fontSize: 36, color: lg.wm }}>Tajiri</span>
      </span>
    </Tile>
  );
}

export function ColorsTile({ toast, onCopy }: { toast: string; onCopy: (hex: string) => void }) {
  return (
    <Tile col={4} row={2} style={{ background: '#fff', position: 'relative', padding: 18 }}>
      <span className="lbl" style={lblDark}>Couleurs · cliquer pour copier</span>
      <span style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, flex: 1 }}>
        {COLORS.map((c) => (
          <button key={c.h} type="button" onClick={() => onCopy(c.h)}
            style={{ border: 0, borderRadius: 12, background: c.h, color: c.fg, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'flex-end', padding: 8, textAlign: 'left', lineHeight: 1.2 }}>
            {c.n}<br />
            <span className="mono" style={{ fontWeight: 400 }}>{c.h}</span>
          </button>
        ))}
      </span>
      {toast !== '' && (
        <span className="pop" role="status" style={{ position: 'absolute', left: 12, right: 12, bottom: 12, background: '#0F0F0F', color: '#fff', borderRadius: 10, padding: '8px 10px', fontSize: 12 }}>{toast}</span>
      )}
    </Tile>
  );
}

export function TypeTile() {
  const [txt, setTxt] = useState('Nous simplifions');
  const [wt, setWt] = useState(800);
  return (
    <Tile col={5} row={5} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Typographie · Kumbh Sans</span>
      <input className="input" type="text" aria-label="Texte à tester" value={txt} onChange={(e) => setTxt(e.target.value)} style={{ minHeight: 40 }} />
      <span style={{ display: 'flex', gap: 6 }}>
        {WEIGHTS.map((w) => (
          <button key={w.w} type="button" className={wt === w.w ? 'chip on' : 'chip'} onClick={() => setWt(w.w)} style={{ minHeight: 30, padding: '0 10px' }}>{w.label}</button>
        ))}
      </span>
      <span style={{ fontFamily: KUMBH, fontSize: 46, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#0A46B0', fontWeight: wt, flex: 1, display: 'flex', alignItems: 'center', wordBreak: 'break-word' }}>{txt}</span>
      <span style={{ fontFamily: KUMBH, fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>ABCDEFGHIJKLM · abcdefghijklm · 0123456789</span>
    </Tile>
  );
}

export function ValuesTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#FFC000', color: '#0A46B0', borderColor: '#FFC000', justifyContent: 'space-between' }}>
      <span className="lbl" style={lblBlue}>Valeurs</span>
      {VALUES.map((v) => (
        <span key={v.label} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 17, fontFamily: KUMBH }}>
          <Ph d={v.d} size={26} />{v.label}
        </span>
      ))}
    </Tile>
  );
}

export function InsightTile({ value, text, bg, fg, lbl }: { value: number; text: string; bg: string; fg: string; lbl: CSSProperties }) {
  return (
    <Tile col={2} row={3} style={{ background: bg, color: fg, borderColor: bg, justifyContent: 'space-between' }}>
      <span className="lbl" style={lbl}>Insight</span>
      <span style={{ fontFamily: KUMBH, fontSize: 56, fontWeight: 800, lineHeight: 1 }}>{value}<span style={{ fontSize: 28 }}>%</span></span>
      <span style={{ fontSize: 12, lineHeight: 1.35 }}>{text}</span>
    </Tile>
  );
}

export function VoiceTile() {
  const [voice, setVoice] = useState(0);
  const n = VOICE.length;
  return (
    <Tile col={7} row={2} style={{ background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F' }}>
      <span className="lbl" style={lblLight}>Ton de voix</span>
      <span style={{ fontFamily: KUMBH, fontSize: 26, fontWeight: 800, lineHeight: 1.2, flex: 1, display: 'flex', alignItems: 'center' }}>« {VOICE[voice]} »</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button type="button" className="btn btn-w" aria-label="Phrase précédente" style={{ minHeight: 32, padding: '0 10px' }} onClick={() => setVoice((v) => (v + n - 1) % n)}>
          <Ph d={ICONS.arrowLeft} size={16} />
        </button>
        <button type="button" className="btn btn-w" aria-label="Phrase suivante" style={{ minHeight: 32, padding: '0 10px' }} onClick={() => setVoice((v) => (v + 1) % n)}>
          <Ph d={ICONS.arrowRight} size={16} />
        </button>
        {['Simple', 'Chaleureux', 'Direct'].map((t) => <span key={t} className="tag" style={ghostTag}>{t}</span>)}
      </span>
    </Tile>
  );
}

export function MarqueeTile() {
  // Les 4 mots sont répétés 4 fois (16 éléments), comme dans la maquette.
  const words = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <Tile col={12} row={1} style={{ background: '#FFC000', borderColor: '#FFC000', padding: '0 28px', overflow: 'hidden', justifyContent: 'center' }}>
      <span style={{ display: 'flex', whiteSpace: 'nowrap', width: 'max-content', animation: 'marquee 22s linear infinite', alignItems: 'center', gap: 28, fontFamily: KUMBH, fontSize: 46, fontWeight: 800, color: '#0A46B0', letterSpacing: '-0.02em', height: '100%' }}>
        {words.map((w, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <span>{w}</span>
            <Ph d={ICONS.asterisk} size={34} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

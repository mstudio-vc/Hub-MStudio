import { ICONS } from '@/lib/icons';
import type { Persona } from '@/api/types';
import { Ph } from '@/components/Icon';
import { Tile, lblDark } from './Tile';

function PersonaList({ title, items, color, d }: { title: string; items: string[]; color: string; d: string }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span className="lbl">{title}</span>
      {items.map((t) => (
        <span key={t} style={{ display: 'flex', gap: 8, fontSize: 14, lineHeight: 1.35 }}>
          <span style={{ color, marginTop: 2 }}><Ph d={d} size={15} /></span>{t}
        </span>
      ))}
    </span>
  );
}

export function PersonasTile({ personas }: { personas: Persona[] }) {
  return (
    <Tile col={12} row={6} style={{ background: '#FAF5EA', borderColor: '#E8E1CF', padding: 24 }}>
      <span className="lbl" style={lblDark}>Personas</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, flex: 1, alignItems: 'stretch' }}>
        {personas.map((p) => (
          <span key={p.ini} style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 22, borderRadius: 22, background: '#fff', border: '1px solid #ECE5D4' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ width: 56, height: 56, borderRadius: '50%', background: p.bg, color: p.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Kumbh Sans, sans-serif', fontWeight: 800, fontSize: 24, flex: '0 0 56px' }}>{p.ini}</span>
              <span>
                <strong style={{ fontSize: 18 }}>{p.title}</strong><br />
                <span className="muted">{p.role}</span>
              </span>
            </span>
            <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>« {p.quote} »</span>
            <PersonaList title="Frustrations" items={p.fr} color="#B42318" d={ICONS.xSquare} />
            <PersonaList title="Besoins" items={p.bes} color="#1B746B" d={ICONS.checkSquare} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

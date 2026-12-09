import type { CSSProperties, ReactNode } from 'react';

export type Option<V extends string = string> = { value: V; label: ReactNode; hint?: ReactNode };

/** Groupe de boutons radio en lignes (`.opt`) : libellé à gauche, précision technique à droite. */
export function OptionRadioGroup<V extends string>({ label, options, value, onChange, hintStyle }: {
  label: string;
  options: Option<V>[];
  value: V;
  onChange: (v: V) => void;
  /** Style ajouté à la précision de droite (largeur fixe, alignement…). */
  hintStyle?: CSSProperties;
}) {
  return (
    <div className="field" role="radiogroup" aria-label={label}>{label}
      <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map((o) => (
          <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className={value === o.value ? 'opt on' : 'opt'} style={{ alignItems: 'center' }} onClick={() => onChange(o.value)}>
            <span className="radio" style={{ marginTop: 0 }} />
            <span style={{ flex: 1, fontWeight: 600 }}>{o.label}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)', ...hintStyle }}>{o.hint}</span>
          </button>
        ))}
      </span>
    </div>
  );
}

/** Groupe de boutons radio en pastilles (`.chip`). */
export function ChipRadioGroup<V extends string>({ label, options, value, onChange, wrap = true }: {
  label: string;
  options: readonly V[];
  value: V;
  onChange: (v: V) => void;
  /** false : les pastilles restent sur une ligne. */
  wrap?: boolean;
}) {
  return (
    <div className="field" role="radiogroup" aria-label={label}>{label}
      <span style={wrap ? { display: 'flex', flexWrap: 'wrap', gap: 8 } : { display: 'flex', gap: 8 }}>
        {options.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={value === o} className={value === o ? 'chip on' : 'chip'} onClick={() => onChange(o)}>{o}</button>
        ))}
      </span>
    </div>
  );
}

/** Groupe de boutons radio en cartes (`.opt`) : libellé en gras et description dessous. */
export function OptionCardGroup<V extends string>({ label, options, value, onChange }: {
  label: string;
  options: { value: V; label: ReactNode; desc: ReactNode }[];
  value: V;
  onChange: (v: V) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className={value === o.value ? 'opt on' : 'opt'} onClick={() => onChange(o.value)} style={{ alignItems: 'center' }}>
          <span className="radio" style={{ marginTop: 0 }} />
          <span style={{ flex: 1 }}>
            <strong>{o.label}</strong><br />
            <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>{o.desc}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

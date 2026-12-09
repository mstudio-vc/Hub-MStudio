import { Ph, PH } from './Icon';
import { ICONS } from '@/lib/icons';

export type ViewMode = 'grid' | 'list';

/** Bascule grille / liste (`.vtog`). */
export function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (v: ViewMode) => void }) {
  return (
    <span className="vtog" role="group" aria-label="Affichage">
      <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => onChange('grid')}><Ph d={PH.grid} size={16} />Grille</button>
      <button type="button" className={view === 'list' ? 'on' : ''} onClick={() => onChange('list')}><Ph d={ICONS.list} size={16} />Liste</button>
    </span>
  );
}

/** Liste déroulante de filtre (`select.input.sm`) ; la première option, vide, porte le libellé. */
export function FilterSelect({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <select className="input sm" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

/** Interrupteur (`button.sw`). */
export function Switch({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={on ? 'sw on' : 'sw'} onClick={onToggle} />;
}

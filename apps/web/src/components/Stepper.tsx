import { Fragment } from 'react';

/** Étapes numérotées d'un parcours (`li.step`), séparées par un trait ; `current` est l'index de l'étape active. */
export function Stepper({ steps, current, index }: { steps: string[]; current: number; index: number }) {
  return (
    <ol className="rise" style={{ '--i': index, margin: '0 0 28px', padding: 0, listStyle: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
      {steps.map((s, k) => (
        <Fragment key={s}>
          {k > 0 && <span style={{ flex: 1, height: 2, background: 'var(--line-2)', maxWidth: 70 }} />}
          <li className={k === current ? 'step on' : 'step'}><b>{k + 1}</b>{s}</li>
        </Fragment>
      ))}
    </ol>
  );
}

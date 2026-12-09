import type { ReactNode } from 'react';

/** Écran présenté en fenêtre modale, sans rail ni en-tête : `.app` > `.scrim` > `.modal`. */
export function ModalScreen({ maxWidth, children }: { maxWidth: number; children: ReactNode }) {
  return (
    <div className="app" style={{ minHeight: 900 }}>
      <div className="scrim" style={{ minHeight: 900 }}>
        <div className="modal" role="dialog" aria-labelledby="t" style={{ maxWidth }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Titre de la fenêtre (porte l'id référencé par `aria-labelledby`). */
export function ModalTitle({ children }: { children: ReactNode }) {
  return <h1 className="h1" id="t" style={{ fontSize: 26 }}>{children}</h1>;
}

/** En-tête de fenêtre : surtitre, titre et texte d'introduction optionnel. */
export function ModalHeading({ eyebrow, title, children }: { eyebrow: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span className="lbl">{eyebrow}</span>
      <ModalTitle>{title}</ModalTitle>
      {children}
    </div>
  );
}

/** Boutons d'action, alignés à droite en bas de la fenêtre. */
export function ModalActions({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>{children}</div>;
}

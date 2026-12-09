import type { ReactNode } from 'react';

/** Message de confirmation (`p.pop`). Ne rend rien tant que le message est vide. */
export function Toast({ children, bordered }: { children: ReactNode; bordered?: boolean }) {
  if (children === '' || children == null) return null;
  return (
    <p className="pop" role="status" style={bordered
      ? { margin: 0, padding: '12px 16px', borderRadius: 12, background: 'var(--soft)', border: '1px solid var(--line-2)' }
      : { margin: 0, padding: '12px 14px', borderRadius: 12, background: 'var(--soft)', fontSize: 14 }}>
      {children}
    </p>
  );
}

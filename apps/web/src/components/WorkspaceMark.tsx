/** Pastille « M » du studio (`.wsm`) à une taille donnée. */
export function WorkspaceMark({ size, radius, font }: { size: number; radius: number; font: number }) {
  return <span className="wsm" style={{ width: size, height: size, borderRadius: radius, fontSize: font }}>M</span>;
}

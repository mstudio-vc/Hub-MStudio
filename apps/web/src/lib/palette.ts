/** Couples (fond, premier plan) de la marque Tajiri, appliqués en boucle aux aperçus. */
export const TINTS: readonly (readonly [bg: string, fg: string])[] = [
  ['#0A46B0', '#FFC000'],
  ['#FFC000', '#0A46B0'],
  ['#3F9AF2', '#fff'],
  ['#173060', '#FFC000'],
  ['#8ED8EA', '#173060'],
  ['#FAF5EA', '#0A46B0'],
];

/** Couple (fond, premier plan) de rang `i`, en boucle. */
export const tint = (i: number) => TINTS[i % TINTS.length];

import type { Dish } from '@/lib/brand';

/** Illustration de plat (assiette vue de dessus). `s` = 1 pour 100×62, 0.5 pour 34×34. */
export function DishArt({ dish, small }: { dish: Dish; small?: boolean }) {
  const [rice, sauce, garnish] = dish;
  if (small) {
    return (
      <svg viewBox="0 0 34 34" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="34" height="34" fill="#F7F1E4" />
        <circle cx="17" cy="17" r="13" fill="#EDEDEA" />
        <circle cx="17" cy="17" r="10.66" fill="#fff" />
        <ellipse cx="14.66" cy="17.65" rx="5.46" ry="4.42" fill={rice} />
        <ellipse cx="20.64" cy="15.7" rx="3.9" ry="3.38" fill={sauce} />
        <circle cx="18.3" cy="21.42" r="1.56" fill={garnish} />
        <circle cx="11.8" cy="13.1" r="1.3" fill={garnish} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 62" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
      <rect width="100" height="62" fill="#F7F1E4" />
      <circle cx="50" cy="31" r="26" fill="#EDEDEA" />
      <circle cx="50" cy="31" r="21.32" fill="#fff" />
      <ellipse cx="45.32" cy="32.3" rx="10.92" ry="8.84" fill={rice} />
      <ellipse cx="57.28" cy="28.4" rx="7.8" ry="6.76" fill={sauce} />
      <circle cx="52.6" cy="39.84" r="3.12" fill={garnish} />
      <circle cx="39.6" cy="23.2" r="2.6" fill={garnish} />
    </svg>
  );
}

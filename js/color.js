// Odległość kolorów w przestrzeni OKLab: liczby zgodne z tym, jak różnicę widzi oko.
export function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}
export function oklab(hex) {
  const [r, g, b] = rgb(hex).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const cache = new Map();
const lab = hex => cache.get(hex) ?? cache.set(hex, oklab(hex)).get(hex);
export function dist(a, b) {
  const x = lab(a.hex), y = lab(b.hex);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
export function lch(hex) {
  const [L, a, b] = lab(hex);
  return { L, C: Math.hypot(a, b), h: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 };
}
// Czytelny kolor tekstu na próbce
export const ink = hex => (lab(hex)[0] > 0.66 ? '#111' : '#fff');

export const FAMILIES = ['czerwone i różowe', 'pomarańczowe i brązowe', 'żółte', 'zielone', 'niebieskie', 'fioletowe', 'neutralne'];
export function family(hex) {
  const { L, C, h } = lch(hex);
  if (C < 0.03) return 'neutralne';
  if (h >= 345 || h < 32) return FAMILIES[0];
  if (h < 75) return FAMILIES[1];
  if (h < 112) return L < 0.55 ? FAMILIES[1] : FAMILIES[2];
  if (h < 185) return FAMILIES[3];
  if (h < 280) return FAMILIES[4];
  return FAMILIES[5];
}
export function byHue(a, b) {
  const fa = FAMILIES.indexOf(family(a.hex)), fb = FAMILIES.indexOf(family(b.hex));
  if (fa !== fb) return fa - fb;
  const x = lch(a.hex), y = lch(b.hex);
  return fa === 6 ? y.L - x.L : ((x.h + 15) % 360) - ((y.h + 15) % 360);
}

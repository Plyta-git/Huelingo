import { dist } from './color.js';

// min: najmniejsza dopuszczalna różnica między dowolnymi dwiema odpowiedziami,
// near: z ilu najbliższych sąsiadów losujemy mylące odpowiedzi (0 = z całej biblioteki).
export const LEVELS = {
  easy: { name: 'Łatwy', n: 4, min: 0.17, near: 0, hint: '4 wyraźnie różne kolory' },
  medium: { name: 'Średni', n: 6, min: 0.075, near: 26, hint: '6 kolorów, część podobna' },
  hard: { name: 'Trudny', n: 8, min: 0.035, near: 13, hint: '8 zbliżonych odcieni' },
};

export function shuffle(a, rnd = Math.random) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function options(target, all, level, rnd = Math.random) {
  const { n, min, near } = LEVELS[level];
  const others = all.filter(c => c.id !== target.id).sort((a, b) => dist(a, target) - dist(b, target));
  const picked = [target];
  const tryPick = (list, m) => {
    for (const c of list) {
      if (picked.length >= n) return;
      if (!picked.includes(c) && picked.every(p => dist(p, c) >= m)) picked.push(c);
    }
  };
  if (near) {
    const ok = others.filter(c => dist(c, target) >= min);
    tryPick(shuffle(ok.slice(0, near), rnd), min);
    tryPick(ok, min);                       // zabrakło bliskich: dobierz kolejnych według podobieństwa
  } else tryPick(shuffle(others, rnd), min);
  for (let m = min * 0.8; picked.length < n && m > 0.03; m *= 0.8) tryPick(shuffle(others, rnd), m);
  return shuffle(picked, rnd);
}

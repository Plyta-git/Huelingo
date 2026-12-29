// Algorytm powtórek w stylu SM-2 (ten sam rodowód co Anki). Czyste funkcje, bez DOM.
export const DAY = 86400000;
const MIN = 60000;
export const STEPS = [1, 10];      // minuty: kroki nauki nowej karty
export const RELEARN = [10];       // minuty: po pomyłce na znanej karcie
export const MATURE = 21;          // dni: od tego odstępu kolor uznajemy za utrwalony

// Numer dnia w czasie lokalnym. Doba zmienia się o 4:00, żeby nauka po północy liczyła się do "dziś".
export function dayOf(ts = Date.now()) {
  const d = new Date(ts - 4 * 3600000);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
}

export const newCard = () => ({ s: 'learn', step: 0, ef: 2.5, ivl: 0, due: 0, day: 0, reps: 0, lapses: 0 });

// grade: 0 nie wiem, 1 trudne, 2 dobrze, 3 łatwe
export function grade(card, g, now = Date.now()) {
  const c = { ...card, reps: card.reps + 1 };
  const today = dayOf(now);
  const review = ivl => {
    c.s = 'review'; c.step = 0;
    c.ivl = Math.min(365, Math.max(1, Math.round(ivl)));
    c.day = today + c.ivl; c.due = 0;
  };
  const wait = min => { c.due = now + min * MIN; };

  if (c.s === 'review') {
    const late = Math.max(0, today - card.day);
    if (g === 0) {
      c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2);
      c.s = 'relearn'; c.step = 0; c.ivl = Math.max(1, Math.round(c.ivl * 0.4));
      wait(RELEARN[0]);
    } else {
      const hard = Math.max(c.ivl + 1, c.ivl * 1.2);
      const good = Math.max(hard + 1, (c.ivl + late / 2) * c.ef);
      const easy = Math.max(good + 1, (c.ivl + late) * c.ef * 1.3);
      if (g === 1) c.ef = Math.max(1.3, c.ef - 0.15);
      if (g === 3) c.ef = Math.min(3, c.ef + 0.15);
      review([0, hard, good, easy][g]);
    }
    return c;
  }

  const steps = c.s === 'relearn' ? RELEARN : STEPS;
  if (g === 0) { c.step = 0; wait(steps[0]); }
  else if (g === 1) wait(steps[c.step] * 1.5);
  else if (g === 3) review(c.s === 'relearn' ? c.ivl + 1 : 4);
  else if (c.step + 1 < steps.length) { c.step++; wait(steps[c.step]); }
  else review(c.s === 'relearn' ? c.ivl : 1);
  return c;
}

export function label(card, g, now = Date.now()) {
  const c = grade(card, g, now);
  if (c.s !== 'review') return `${Math.round((c.due - now) / MIN)} min`;
  if (c.ivl < 30) return c.ivl === 1 ? '1 dzień' : `${c.ivl} dni`;
  if (c.ivl < 365) return `${Math.round(c.ivl / 30)} mies.`;
  return '1 rok';
}

export function status(card) {
  if (!card) return 'new';
  if (card.s !== 'review') return 'learn';
  return card.ivl >= MATURE ? 'mature' : 'known';
}

export function streak(log, today) {
  const on = d => { const l = log[d]; return !!l && (l.rev || l.fresh || l.quiz) > 0; };
  let d = on(today) ? today : today - 1, n = 0;
  while (on(d)) { n++; d--; }
  return n;
}

// Kolejność nowych kart: rosnąco poziomami, a w poziomie tak, by sąsiednie kolory były od siebie odległe.
export function newOrder(colors, dist) {
  const out = [];
  for (const lvl of [...new Set(colors.map(c => c.lvl))].sort()) {
    const pool = colors.filter(c => c.lvl === lvl);
    while (pool.length) {
      const last = out.slice(-3);
      let best = 0, score = -1;
      if (last.length) pool.forEach((c, i) => {
        const s = Math.min(...last.map(l => dist(c, l)));
        if (s > score) { score = s; best = i; }
      });
      out.push(pool.splice(best, 1)[0]);
    }
  }
  return out;
}

// Co pokazać teraz. Zwraca {id, fresh} albo null, gdy na dziś koniec.
export function next({ cards, order, newLeft, turn = 0, now = Date.now(), avoid = null }) {
  const today = dayOf(now);
  const ids = order.filter(id => cards[id]);
  const learning = ids.filter(id => cards[id].s !== 'review').sort((a, b) => cards[a].due - cards[b].due);
  const ready = learning.filter(id => cards[id].due <= now);
  if (ready.length) return { id: ready.find(id => id !== avoid) ?? ready[0], fresh: false };
  const due = ids.filter(id => cards[id].s === 'review' && cards[id].day <= today)
    .sort((a, b) => cards[a].day - cards[b].day);
  const fresh = newLeft > 0 ? order.find(id => !cards[id]) : undefined;
  if (fresh && (!due.length || turn % 4 === 3)) return { id: fresh, fresh: true };
  if (due.length) return { id: due[0], fresh: false };
  if (learning.length) return { id: learning.find(id => id !== avoid) ?? learning[0], fresh: false };
  return null;
}

export function counts({ cards, order, newLeft, now = Date.now() }) {
  const today = dayOf(now);
  let due = 0, learn = 0, unseen = 0;
  for (const id of order) {
    const c = cards[id];
    if (!c) unseen++;
    else if (c.s !== 'review') learn++;
    else if (c.day <= today) due++;
  }
  return { due, learn, fresh: Math.min(unseen, Math.max(0, newLeft)), unseen };
}

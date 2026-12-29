const KEY = 'huelingo:v1';
export const DEFAULTS = {
  newPerDay: 6, startLevel: 1, dir: 'c2n', theme: 'auto',
  quiz: { dir: 'n2c', level: 'easy', scope: 'all', len: 10, lang: 'pl' },
};
const fresh = () => ({ cards: {}, log: {}, extra: {}, settings: structuredClone(DEFAULTS) });
const num = (v, d, lo, hi) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const one = (v, list, d) => (list.includes(v) ? v : d);

// Przepuszcza tylko znane pola o poprawnych typach, więc uszkodzony plik importu nie zepsuje aplikacji.
export function clean(raw) {
  const st = fresh();
  if (!raw || typeof raw !== 'object') return st;
  for (const [id, c] of Object.entries(raw.cards ?? {})) {
    if (!/^[a-z0-9-]+$/.test(id) || !c || !['learn', 'relearn', 'review'].includes(c.s)) continue;
    st.cards[id] = {
      s: c.s, step: c.s === 'learn' ? num(c.step, 0, 0, 1) | 0 : 0, ef: num(c.ef, 2.5, 1.3, 3), ivl: num(c.ivl, 0, 0, 365),
      due: num(c.due, 0, 0, 1e14), day: num(c.day, 0, 0, 1e6), reps: num(c.reps, 0, 0, 1e6), lapses: num(c.lapses, 0, 0, 1e6),
    };
  }
  for (const [d, l] of Object.entries(raw.log ?? {})) {
    if (!/^\d+$/.test(d) || !l) continue;
    st.log[d] = Object.fromEntries(['rev', 'revOk', 'fresh', 'quiz', 'quizOk'].map(k => [k, num(l[k], 0, 0, 1e6)]));
  }
  for (const [d, n] of Object.entries(raw.extra ?? {})) if (/^\d+$/.test(d)) st.extra[d] = num(n, 0, 0, 1000);
  const s = raw.settings ?? {}, q = s.quiz ?? {}, D = DEFAULTS;
  st.settings = {
    newPerDay: num(s.newPerDay, D.newPerDay, 0, 50), startLevel: num(s.startLevel, 1, 1, 4),
    dir: one(s.dir, ['c2n', 'n2c', 'mix'], D.dir), theme: one(s.theme, ['auto', 'light', 'dark'], D.theme),
    quiz: {
      dir: one(q.dir, ['n2c', 'c2n'], 'n2c'), level: one(q.level, ['easy', 'medium', 'hard'], 'easy'),
      scope: one(q.scope, ['all', 'seen', '1', '2', '3', '4'], 'all'), len: one(q.len, [10, 20, 40], 10),
      lang: one(q.lang, ['pl', 'en', 'mix'], 'pl'),
    },
  };
  return st;
}

export let persistent = true;
export function load() {
  try { return clean(JSON.parse(localStorage.getItem(KEY))); }
  catch { return fresh(); }
}
export function save(st) {
  try { localStorage.setItem(KEY, JSON.stringify(st)); persistent = true; }
  catch { persistent = false; }
}
export const onOtherTab = fn => addEventListener('storage', e => { if (e.key === KEY) fn(load()); });

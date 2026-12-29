import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as srs from '../js/srs.js';
import { COLORS } from '../data/colors.js';
import { IMAGES } from '../data/images.js';
import { dist, family, FAMILIES } from '../js/color.js';
import { LEVELS, options } from '../js/quiz.js';
import { clean } from '../js/store.js';

const NOW = new Date(2026, 5, 15, 12).getTime(), DAY = srs.DAY;

test('biblioteka jest kompletna i spójna', () => {
  assert.ok(COLORS.length >= 100);
  assert.equal(new Set(COLORS.map(c => c.id)).size, COLORS.length);
  assert.equal(new Set(COLORS.map(c => c.pl)).size, COLORS.length);
  assert.equal(new Set(COLORS.map(c => c.hex)).size, COLORS.length);
  for (const c of COLORS) {
    assert.match(c.hex, /^#[0-9A-F]{6}$/, c.id);
    assert.ok(c.pl && c.en && c.desc.length > 20 && c.src.length, c.id);
    assert.ok([1, 2, 3, 4].includes(c.lvl) && ['base', 'rare', 'pigment', 'culture'].includes(c.cat), c.id);
    for (const s of c.src) assert.match(s.u, /^https:\/\/[^\s"]+$/);
    if (c.orig) assert.ok(c.orig.name, `${c.id}: brak nazwy języka`);
    assert.ok(FAMILIES.includes(family(c.hex)));
  }
});

test('zdjęcia istnieją i mają autora oraz licencję', () => {
  for (const [id, i] of Object.entries(IMAGES)) {
    assert.ok(COLORS.some(c => c.id === id), id);
    assert.ok(fs.existsSync(new URL(`../img/${i.f}`, import.meta.url)), i.f);
    assert.ok(i.author && i.lic && i.alt && i.page.startsWith('https://commons.wikimedia.org/'), id);
  }
});

test('quiz: zawsze pełna liczba rozróżnialnych odpowiedzi', () => {
  for (const [k, l] of Object.entries(LEVELS)) for (const c of COLORS) for (let i = 0; i < 5; i++) {
    const o = options(c, COLORS, k);
    assert.equal(o.length, l.n, `${k} ${c.id}`);
    assert.ok(o.includes(c));
    assert.equal(new Set(o).size, l.n);
    for (const a of o) for (const b of o) if (a !== b) assert.ok(dist(a, b) >= 0.03, `${k}: ${a.id}~${b.id}`);
  }
});

test('quiz trudny ma bliższe odpowiedzi niż łatwy', () => {
  const avg = k => COLORS.reduce((s, c) => s + options(c, COLORS, k).reduce((q, x) => q + dist(x, c), 0) / (LEVELS[k].n - 1), 0) / COLORS.length;
  assert.ok(avg('hard') < avg('medium') && avg('medium') < avg('easy'));
});

test('nowa karta: 1 min, 10 min, potem 1 dzień', () => {
  let c = srs.grade(srs.newCard(), 2, NOW);
  assert.equal(c.due - NOW, 600000);
  c = srs.grade(c, 2, NOW);
  assert.deepEqual([c.s, c.ivl, c.day], ['review', 1, srs.dayOf(NOW) + 1]);
  assert.equal(srs.grade(srs.newCard(), 3, NOW).ivl, 4);
  assert.equal(srs.grade(srs.newCard(), 0, NOW).due - NOW, 60000);
});

test('odstępy rosną, a oceny są uporządkowane', () => {
  let c = { ...srs.newCard(), s: 'review', ivl: 1, day: srs.dayOf(NOW) }, now = NOW;
  for (let i = 0; i < 6; i++) {
    const [h, g, e] = [1, 2, 3].map(x => srs.grade(c, x, now).ivl);
    assert.ok(h > c.ivl || c.ivl === 365); assert.ok(h <= g && g <= e);
    c = srs.grade(c, 2, now); now += c.ivl * DAY;
  }
  assert.ok(c.ivl >= srs.MATURE);
});

test('pomyłka na znanej karcie skraca odstęp i wraca do nauki', () => {
  const c = { ...srs.newCard(), s: 'review', ivl: 30, day: srs.dayOf(NOW) };
  const f = srs.grade(c, 0, NOW);
  assert.deepEqual([f.s, f.ivl, f.lapses], ['relearn', 12, 1]);
  const r = srs.grade(f, 2, NOW);
  assert.deepEqual([r.s, r.ivl], ['review', 12]);
});

test('kolejka: limit nowych, powtórki przed nowymi, koniec dnia', () => {
  const order = ['a', 'b', 'c'], today = srs.dayOf(NOW);
  assert.deepEqual(srs.next({ cards: {}, order, newLeft: 1, now: NOW }), { id: 'a', fresh: true });
  assert.equal(srs.next({ cards: {}, order, newLeft: 0, now: NOW }), null);
  const cards = { b: { ...srs.newCard(), s: 'review', ivl: 2, day: today } };
  assert.equal(srs.next({ cards, order, newLeft: 1, now: NOW }).id, 'b');
  cards.b.day = today + 1;
  assert.equal(srs.next({ cards, order, newLeft: 0, now: NOW }), null);
});

test('kolejność nowych: poziomami, każdy kolor raz', () => {
  const o = srs.newOrder(COLORS, dist);
  assert.equal(new Set(o).size, COLORS.length);
  o.forEach((c, i) => i && assert.ok(c.lvl >= o[i - 1].lvl));
});

test('seria dni i zmiana doby o 4:00', () => {
  const t = 100, d = { rev: 1, fresh: 0, quiz: 0 };
  assert.equal(srs.streak({ 100: d, 99: d, 97: d }, t), 2);
  assert.equal(srs.streak({ 99: d }, t), 1);
  assert.equal(srs.streak({ 98: d }, t), 0);
  assert.equal(srs.dayOf(new Date(2026, 5, 16, 3, 59).getTime()), srs.dayOf(NOW));
  assert.equal(srs.dayOf(new Date(2026, 5, 16, 4, 1).getTime()), srs.dayOf(NOW) + 1);
});

test('import odrzuca śmieci', () => {
  const s = clean({ cards: { ok: { s: 'review', ef: 99, ivl: 5, day: 3 }, '<img>': { s: 'review' }, bad: { s: 'x' } }, settings: { newPerDay: 'abc', theme: 'zly' }, log: { x: {}, 5: { rev: 2 } } });
  assert.deepEqual(Object.keys(s.cards), ['ok']);
  assert.equal(s.cards.ok.ef, 3);
  assert.equal(s.settings.newPerDay, 6);
  assert.equal(s.settings.theme, 'auto');
  assert.deepEqual(Object.keys(s.log), ['5']);
  assert.deepEqual(clean(null).cards, {});
});

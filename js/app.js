import { COLORS } from '../data/colors.js';
import * as srs from './srs.js';
import { dist, family, byHue, FAMILIES } from './color.js';
import { LEVELS, options, shuffle } from './quiz.js';
import * as store from './store.js';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app'), detail = $('#detail');
const byId = new Map(COLORS.map(c => [c.id, c]));
const ORDER = srs.newOrder(COLORS, dist).map(c => c.id);
const HUES = [...COLORS].sort(byHue);
export const LVL = { 1: 'Podstawowy', 2: 'Rozszerzony', 3: 'Zaawansowany', 4: 'Koneser' };
const CAT = { base: 'Podstawowe', rare: 'Rzadkie nazwy', pigment: 'Pigmenty i barwniki', culture: 'Z innych kultur' };
const STATUS = { new: 'jeszcze nie poznany', learn: 'w trakcie nauki', known: 'znany', mature: 'utrwalony' };

let st = store.load();
let study = null, quiz = null;
const lib = { q: '', cat: '', lvl: '', fam: '', status: '' };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, one, few, many) => {
  const d = n % 10, h = n % 100;
  return `${n} ${n === 1 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`;
};
const say = t => { $('#live').textContent = t; };
const icon = {
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 13 5 5L20 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
};
const today = () => srs.dayOf();
const log = () => (st.log[today()] ??= { rev: 0, revOk: 0, fresh: 0, quiz: 0, quizOk: 0 });
const order = () => ORDER.filter(id => st.cards[id] || byId.get(id).lvl >= st.settings.startLevel);
const newLeft = () => Math.max(0, st.settings.newPerDay + (st.extra[today()] ?? 0) - (st.log[today()]?.fresh ?? 0));
const counts = () => srs.counts({ cards: st.cards, order: order(), newLeft: newLeft() });
const commit = () => { store.save(st); title(); };
function title() {
  const c = counts(), n = c.due + c.learn + c.fresh;
  document.title = `${n ? `(${n}) ` : ''}Huelingo: nauka nazw kolorów`;
}
function theme() {
  const t = st.settings.theme;
  t === 'auto' ? document.documentElement.removeAttribute('data-theme') : document.documentElement.dataset.theme = t;
}

/* ---------- wspólne fragmenty ---------- */
const orig = c => c.orig ? `<p class="orig"><b lang="${esc(c.orig.lang)}">${esc(c.orig.text)}</b>${c.orig.rom ? ` <i>${esc(c.orig.rom)}</i>` : ''}, ${esc(c.orig.name)}</p>` : '';
const plNote = c => c.plNote ? `<p class="note">${esc(c.plNote)}</p>` : '';
const photo = c => c.img ? `<figure><img src="img/${esc(c.img.f)}" width="${c.img.w}" height="${c.img.h}" alt="${esc(c.img.alt)}" loading="lazy">
  <figcaption>${esc(c.img.alt)}. Fot. <a href="${esc(c.img.page)}" target="_blank" rel="noopener">${esc(c.img.author)}</a>, ${c.img.licUrl ? `<a href="${esc(c.img.licUrl)}" target="_blank" rel="noopener">${esc(c.img.lic)}</a>` : esc(c.img.lic)}</figcaption></figure>` : '';
const names = c => `<div><p class="name">${esc(c.pl)}</p><p class="en" lang="en">${esc(c.en)}</p>${orig(c)}</div>`;

/* ---------- Dziś ---------- */
function viewToday() {
  const c = counts(), left = c.due + c.learn + c.fresh, seen = Object.keys(st.cards).filter(id => byId.has(id)).length;
  const s = srs.streak(st.log, today()), done = st.log[today()];
  const reviews = c.due + c.learn;
  const head = left ? (seen ? 'Czas na dzisiejszą porcję' : 'Naucz się pierwszych kolorów') : 'Na dziś wszystko zrobione';
  const parts = [reviews && plural(reviews, 'powtórka', 'powtórki', 'powtórek'), c.fresh && plural(c.fresh, 'nowy kolor', 'nowe kolory', 'nowych kolorów')].filter(Boolean).join(' i ');
  let streakText = '';
  if (s) streakText = done && (done.rev || done.fresh || done.quiz)
    ? `Uczysz się ${s === 1 ? 'pierwszy dzień' : `${plural(s, 'dzień', 'dni', 'dni')} z rzędu`}.`
    : `Masz serię: ${plural(s, 'dzień', 'dni', 'dni')}. Zrób dziś choć jedną kartę, żeby jej nie przerwać.`;
  const H = { new: 7, learn: 35, known: 70, mature: 100 };
  app.innerHTML = `${store.persistent ? '' : '<p class="warn">Przeglądarka blokuje zapis danych, więc postęp zniknie po zamknięciu strony. Wyłącz tryb prywatny albo zezwól tej stronie na zapis.</p>'}
  <section class="today">
    <div class="stack"><h1>${head}</h1>
    <p>${left ? `Czeka ${parts}.` : c.unseen ? 'Kolejne powtórki pojawią się jutro. Możesz też dobrać dodatkowe kolory albo sprawdzić się w quizie.' : 'Znasz już całą bibliotekę. Powtórki wrócą, gdy przyjdzie na nie czas.'} ${streakText}</p></div>
    <div class="row">
      ${left ? '<a class="btn main" href="#fiszki">Zacznij fiszki</a>' : c.unseen ? '<button class="btn main" data-act="more">Dobierz 5 nowych</button>' : ''}
      <a class="btn" href="#quiz">Quiz: znajdź kolor</a>
    </div>
  </section>
  <section aria-labelledby="fan-h">
    <div class="row between" style="margin-bottom:.75rem"><h2 id="fan-h">Twój próbnik</h2><p class="mute num">${seen} z ${COLORS.length} poznanych</p></div>
    <div class="fan">${HUES.map(x => { const k = srs.status(st.cards[x.id]); return `<button style="--c:${x.hex};--h:${H[k]}%" data-act="open" data-id="${x.id}" title="${esc(x.pl)}" aria-label="${esc(x.pl)}: ${STATUS[k]}"></button>`; }).join('')}</div>
    <p class="fan-note small mute">Każdy pasek to jeden kolor. Wypełnia się, gdy go poznajesz, i jest pełny, kiedy pamiętasz go od co najmniej ${srs.MATURE} dni.</p>
  </section>
  <section class="levels" aria-label="Postęp na poziomach">${[1, 2, 3, 4].map(l => {
    const all = COLORS.filter(x => x.lvl === l), k = all.filter(x => ['known', 'mature'].includes(srs.status(st.cards[x.id]))).length;
    return `<div><h3>${LVL[l]}</h3><div class="bar"><i style="width:${all.length ? 100 * k / all.length : 0}%"></i></div><p class="small mute num">${k} z ${all.length} znanych</p></div>`;
  }).join('')}</section>`;
}

/* ---------- Fiszki ---------- */
const nextCard = () => srs.next({ cards: st.cards, order: order(), newLeft: newLeft(), turn: study.turn, avoid: study.last });
function startStudy() { study = { turn: 0, last: null, undo: null, n: 0, ok: 0 }; advance(); }
function advance() {
  const n = nextCard();
  study.cur = n && { ...n, flipped: n.fresh, dir: st.settings.dir === 'mix' ? (Math.random() < 0.5 ? 'c2n' : 'n2c') : st.settings.dir };
  viewStudy();
  scrollTo(0, 0);
}
function viewStudy() {
  const cur = study.cur, k = counts();
  if (!cur) {
    app.innerHTML = `<div class="study stack"><h1>Koniec na dziś</h1>
      <p>${study.n ? `Za Tobą ${plural(study.n, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}, z czego ${study.ok} bez pomyłki.` : 'Nie ma teraz żadnych kart do powtórki.'} ${k.unseen ? 'Nowe kolory pojawią się jutro, ale możesz dobrać je już teraz.' : ''}</p>
      <div class="row">${k.unseen ? '<button class="btn main" data-act="more">Dobierz 5 nowych</button>' : ''}<a class="btn" href="#quiz">Przejdź do quizu</a>${study.undo ? '<button class="btn plain" data-act="undo">Cofnij ostatnią ocenę</button>' : ''}</div></div>`;
    return;
  }
  const c = byId.get(cur.id), card = st.cards[cur.id];
  const showPaint = cur.flipped || cur.dir === 'c2n';
  const back = `${names(c)}${plNote(c)}<p>${esc(c.desc)}</p>${photo(c)}<p><button class="btn plain" style="padding-inline:0" data-act="open" data-id="${c.id}">Źródła i podobne kolory</button></p>`;
  // para nie do odróżnienia na ekranie: powiedz, którym kolorem ta próbka nie jest
  const twin = COLORS.filter(x => x !== c && st.cards[x.id] && dist(x, c) < 0.036).map(x => esc(x.pl)).join(', ');
  const front = cur.dir === 'c2n' ? `<p class="name">Jak nazywa się ten kolor?</p>${twin ? `<p class="mute">Podpowiedź: bardzo podobny, ale to nie jest: ${twin}.</p>` : ''}`
    : `<div><p class="name">${esc(c.pl)}</p><p class="en" lang="en">${esc(c.en)}</p></div><p class="mute">Wyobraź sobie ten kolor, a potem odsłoń próbkę.</p>`;
  app.innerHTML = `<div class="study">
    <div class="study-head"><p class="mute num">${cur.fresh ? 'Nowy kolor' : 'Powtórka'}, zostało ${k.due + k.learn + k.fresh}</p>
      ${study.undo ? '<button class="btn plain" data-act="undo">Cofnij</button>' : ''}</div>
    <article class="chip"><div class="paint ${showPaint ? '' : 'hid'}" ${showPaint ? `style="background:${c.hex}"` : ''}></div>
      <div class="body ${cur.flipped ? '' : 'ask'}">${cur.flipped ? back : front}</div></article>
    <div class="actions">${cur.fresh ? '<button class="btn main" data-act="learn">Zapamiętuję, dalej <kbd>spacja</kbd></button>'
      : !cur.flipped ? '<button class="btn main" data-act="flip">Pokaż odpowiedź <kbd>spacja</kbd></button>'
      : `<div class="grades">${['Nie wiem', 'Trudne', 'Dobrze', 'Łatwe'].map((t, g) => `<button class="btn" data-act="grade" data-g="${g}">${t}<small>${srs.label(card, g)}</small></button>`).join('')}</div>`}</div>
  </div>`;
  if (cur.flipped) say(`${c.pl}, ${c.en}`);
}
const snap = id => { study.undo = { id, card: st.cards[id] && { ...st.cards[id] }, day: today(), log: { ...log() }, cur: { ...study.cur }, n: study.n, ok: study.ok, turn: study.turn }; };
function learn() {
  const id = study.cur.id;
  snap(id);
  st.cards[id] = { ...srs.newCard(), due: Date.now() + srs.STEPS[0] * 60000 };
  log().fresh++; study.turn++; study.last = id;
  commit(); advance();
}
function gradeCard(g) {
  const id = study.cur.id, l = log();
  snap(id);
  st.cards[id] = srs.grade(st.cards[id], g);
  l.rev++; study.n++; study.turn++; study.last = id;
  if (g) { l.revOk++; study.ok++; }
  commit(); advance();
}
function undo() {
  const u = study.undo;
  if (!u) return;
  if (u.card) st.cards[u.id] = u.card; else delete st.cards[u.id];
  st.log[u.day] = u.log;
  Object.assign(study, { undo: null, cur: u.cur, n: u.n, ok: u.ok, turn: u.turn });
  commit(); viewStudy();
}

/* ---------- Quiz ---------- */
const scopes = () => ({
  all: COLORS, seen: COLORS.filter(c => st.cards[c.id]),
  ...Object.fromEntries([1, 2, 3, 4].map(l => [l, COLORS.filter(c => c.lvl === l)])),
});
const radios = (name, cur, list) => `<div class="opts">${list.map(([v, t, h, off]) =>
  `<label><input type="radio" name="${name}" value="${v}" ${String(cur) === String(v) ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${t}</span>${h ? `<small>${h}</small>` : ''}</label>`).join('')}</div>`;
function viewSetup() {
  const q = st.settings.quiz, s = scopes(), seen = s.seen.length;
  if (q.scope === 'seen' && seen < 4) q.scope = 'all';
  app.innerHTML = `<h1>Quiz</h1><form class="setup" data-form="quiz">
    <fieldset><legend>Zadanie</legend>${radios('dir', q.dir, [['n2c', 'Znajdź kolor', 'widzisz nazwę, wybierasz próbkę'], ['c2n', 'Znajdź nazwę', 'widzisz próbkę, wybierasz nazwę']])}</fieldset>
    <fieldset><legend>Trudność</legend>${radios('level', q.level, Object.entries(LEVELS).map(([k, l]) => [k, l.name, q.dir === 'n2c' ? l.hint : l.hint.replace(/kolorów|kolory|odcieni/, m => m === 'kolory' ? 'nazwy kolorów' : m === 'odcieni' ? 'nazw odcieni' : 'nazw')]))}</fieldset>
    <fieldset><legend>Materiał</legend>${radios('scope', q.scope, [['all', 'Wszystkie kolory', `${COLORS.length}`], ['seen', 'Tylko poznane', seen < 4 ? 'najpierw poznaj 4 kolory w fiszkach' : `${seen}`, seen < 4], ...[1, 2, 3, 4].map(l => [l, `Poziom ${l}: ${LVL[l]}`, `${s[l].length}`])])}</fieldset>
    <fieldset><legend>Język nazw</legend>${radios('lang', q.lang, [['pl', 'Polski'], ['en', 'Angielski'], ['mix', 'Na zmianę']])}</fieldset>
    <fieldset><legend>Liczba pytań</legend>${radios('len', q.len, [[10, '10'], [20, '20'], [40, '40']])}</fieldset>
    <div><button class="btn main">Rozpocznij quiz</button></div></form>`;
}
function startQuiz(ids) {
  const q = st.settings.quiz, pool = ids ? ids.map(i => byId.get(i)) : scopes()[q.scope];
  quiz = { ...q, list: shuffle(pool).slice(0, q.len), i: 0, ok: 0, miss: [] };
  ask();
}
function ask() {
  const target = quiz.list[quiz.i];
  if (target) {
    const lang = quiz.lang === 'mix' ? (Math.random() < 0.5 ? 'pl' : 'en') : quiz.lang;
    quiz.q = { target, lang, opts: options(target, COLORS, quiz.level), pick: null };
  } else quiz.q = null;
  viewQuiz(); scrollTo(0, 0);
}
function viewQuiz() {
  const { q } = quiz;
  if (!q) {
    app.innerHTML = `<div class="quiz"><h1>${quiz.ok} z ${quiz.list.length} poprawnie</h1>
      ${quiz.miss.length ? `<h2 style="margin-top:1.75rem">Do powtórzenia</h2><ul class="grid">${quiz.miss.map(tile).join('')}</ul>` : '<p style="margin-top:.75rem">Bez ani jednej pomyłki. Spróbuj wyższej trudności.</p>'}
      <div class="row" style="margin-top:1.75rem">${quiz.miss.length ? '<button class="btn main" data-act="quiz-miss">Powtórz pomyłki</button>' : ''}<button class="btn ${quiz.miss.length ? '' : 'main'}" data-act="quiz-again">Nowy quiz</button><button class="btn" data-act="quiz-setup">Zmień ustawienia</button></div></div>`;
    return;
  }
  const { target: t, opts, pick, lang } = q, done = pick !== null, nm = c => esc(c[lang]);
  const other = lang === 'pl' ? 'en' : 'pl';
  const body = quiz.dir === 'n2c'
    ? `<div class="q"><h1 class="name" lang="${lang}">${nm(t)}</h1><p class="mute">${done ? `<span lang="${other}">${esc(t[other])}</span>` : 'Który to kolor?'}</p></div>
      <div class="swatches n${opts.length}">${opts.map((c, i) => `<button class="sw ${done && c === t ? 'ok' : ''}" data-act="pick" data-i="${i}" aria-disabled="${done}" aria-label="${done ? esc(c.pl) : `Próbka ${i + 1}`}${done && c === t ? ', poprawna odpowiedź' : ''}">
        <span class="paint" style="background:${c.hex}">${done && c === t ? `<span class="mark">${icon.ok}</span>` : done && i === pick ? `<span class="mark">${icon.x}</span>` : ''}</span>
        <span class="cap">${done ? nm(c) : `<kbd>${i + 1}</kbd>`}</span></button>`).join('')}</div>`
    : `<div class="bigpaint" style="background:${t.hex}" role="img" aria-label="Próbka koloru do rozpoznania"></div>
      <div class="answers">${opts.map((c, i) => `<button class="btn ${done && c === t ? 'ok' : done && i === pick ? 'bad' : ''}" data-act="pick" data-i="${i}" aria-disabled="${done}" lang="${lang}">${done ? '' : `<kbd>${i + 1}</kbd>`}${nm(c)}${done ? `<i style="background:${c.hex}"></i>` : ''}</button>`).join('')}</div>`;
  app.innerHTML = `<div class="quiz"><div class="study-head"><p class="mute num">Pytanie ${quiz.i + 1} z ${quiz.list.length}</p><button class="btn plain" data-act="quiz-setup">Zakończ</button></div>${body}
    ${done ? `<div class="after"><div class="row between"><h2>${opts[pick] === t ? 'Dobrze!' : `Nie, zaznaczony kolor to ${nm(opts[pick])}`}</h2><button class="btn main" data-act="quiz-next">Dalej <kbd>spacja</kbd></button></div>
      ${orig(t)}<p>${esc(t.desc)}</p></div>` : ''}</div>`;
}
function pick(i) {
  const { q } = quiz;
  if (!q || q.pick !== null || !q.opts[i]) return;
  q.pick = i;
  const ok = q.opts[i] === q.target, l = log(), card = st.cards[q.target.id];
  l.quiz++;
  if (ok) { l.quizOk++; quiz.ok++; }
  else {
    quiz.miss.push(q.target);
    // pomyłka na znanym kolorze przyspiesza jego powtórkę na dziś
    if (card?.s === 'review' && card.day > today()) card.day = today();
  }
  commit(); viewQuiz();
  say(ok ? 'Dobrze' : `Błąd. Poprawna odpowiedź: ${q.target[q.lang]}`);
  $('[data-act=quiz-next]').focus({ preventScroll: true });
}

/* ---------- Biblioteka ---------- */
const tile = c => `<li><button data-act="open" data-id="${c.id}"><span class="paint" style="background:${c.hex}"></span><span class="cap"><b>${esc(c.pl)}</b><span lang="en">${esc(c.en)}</span></span></button></li>`;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
function libList() {
  const q = norm(lib.q.trim());
  const r = HUES.filter(c => (!lib.cat || c.cat === lib.cat) && (!lib.lvl || c.lvl === +lib.lvl) && (!lib.fam || family(c.hex) === lib.fam)
    && (!lib.status || srs.status(st.cards[c.id]) === lib.status)
    && (!q || norm([c.pl, c.en, c.hex, c.orig?.text, c.orig?.rom].filter(Boolean).join(' ')).includes(q)));
  $('#lib-n').textContent = r.length ? plural(r.length, 'kolor', 'kolory', 'kolorów') : 'Żaden kolor nie pasuje. Zmień filtry albo wyszukiwane słowo.';
  $('#lib').innerHTML = r.map(tile).join('');
}
function viewLibrary() {
  const sel = (k, label, list) => `<label>${label}<select data-lib="${k}"><option value="">Wszystkie</option>${list.map(([v, t]) => `<option value="${esc(v)}" ${lib[k] === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  app.innerHTML = `<h1>Biblioteka kolorów</h1>
    <div class="filters"><label>Szukaj<input type="search" data-lib="q" value="${esc(lib.q)}" placeholder="nazwa polska, angielska, oryginalna lub HEX"></label>
    ${sel('fam', 'Barwa', FAMILIES.map(f => [f, f]))}${sel('cat', 'Rodzaj', Object.entries(CAT))}${sel('lvl', 'Poziom', Object.entries(LVL))}${sel('status', 'Postęp', Object.entries(STATUS))}</div>
    <p class="mute" id="lib-n" role="status"></p><ul class="grid" id="lib"></ul>`;
  libList();
}
function openColor(id) {
  const c = byId.get(id);
  if (!c) return;
  const card = st.cards[id], near = COLORS.filter(x => x !== c).sort((a, b) => dist(a, c) - dist(b, c)).slice(0, 4);
  let prog = STATUS[srs.status(card)];
  if (card?.s === 'review') { const d = card.day - today(); prog += d <= 0 ? ', powtórka dziś' : `, powtórka za ${plural(d, 'dzień', 'dni', 'dni')}`; }
  detail.innerHTML = `<div class="d-paint" style="background:${c.hex}"><button class="x" data-act="close" aria-label="Zamknij">${icon.x}</button></div>
    <div class="d-body"><div><h2 class="name" id="detail-name">${esc(c.pl)}</h2><p class="en" lang="en">${esc(c.en)}</p>${orig(c)}</div>
    <div class="d-cols"><div class="stack">${plNote(c)}<p>${esc(c.desc)}</p>
      <dl><dt>HEX</dt><dd class="num">${c.hex}</dd><dt>Rodzaj</dt><dd>${CAT[c.cat]}</dd><dt>Poziom</dt><dd>${LVL[c.lvl]}</dd><dt>Postęp</dt><dd>${prog}</dd></dl></div>${photo(c)}</div>
    <div><h3 style="margin-bottom:.6rem">Podobne kolory</h3><div class="near">${near.map(x => `<button data-act="open" data-id="${x.id}"><i style="background:${x.hex}"></i>${esc(x.pl)}</button>`).join('')}</div></div>
    <div><h3 style="margin-bottom:.4rem">Źródła</h3><ul class="src">${c.src.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ul>
    <p class="small mute" style="margin-top:.6rem">Próbka to wartość umowna ze źródła. Prawdziwe pigmenty i tkaniny różnią się odcieniem, a każdy ekran pokazuje je trochę inaczej.</p></div></div>`;
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}

/* ---------- Ustawienia ---------- */
function viewSettings() {
  const s = st.settings;
  app.innerHTML = `<h1>Ustawienia</h1><form class="setup" data-form="settings">
    <div><label for="npd"><b>Nowe kolory dziennie</b></label><p class="small mute">Od 0 do 50. Przy 6 dziennie całą bibliotekę poznasz w ${Math.ceil(COLORS.length / 6)} dni.</p><input id="npd" name="newPerDay" type="number" min="0" max="50" value="${s.newPerDay}" style="max-width:7rem;margin-top:.5rem"></div>
    <fieldset><legend>Zacznij naukę od poziomu</legend>${radios('startLevel', s.startLevel, Object.entries(LVL))}</fieldset>
    <fieldset><legend>Strona fiszki</legend>${radios('dir', s.dir, [['c2n', 'Kolor, potem nazwa'], ['n2c', 'Nazwa, potem kolor'], ['mix', 'Na zmianę']])}</fieldset>
    <fieldset><legend>Wygląd</legend>${radios('theme', s.theme, [['auto', 'Jak w systemie'], ['light', 'Jasny'], ['dark', 'Ciemny']])}</fieldset></form>
    <section class="setup" style="margin-top:2.5rem"><div class="stack"><h2>Twoje dane</h2>
    <p>Postęp jest zapisany tylko w tej przeglądarce. Pobierz kopię, jeśli chcesz przenieść go na inne urządzenie albo zabezpieczyć przed wyczyszczeniem danych.</p>
    <div class="row"><button class="btn" data-act="export">Pobierz kopię</button><button class="btn" data-act="import">Wczytaj kopię</button><button class="btn plain" data-act="reset">Usuń cały postęp</button></div>
    <p role="status" id="msg"></p><input type="file" id="file" accept="application/json,.json" hidden></div>
    <div class="stack"><h2>O bibliotece</h2><p>Źródła są podane przy każdym kolorze. Zdjęcia pochodzą z Wikimedia Commons, a autorzy i licencje są podpisani pod nimi. Polskie nazwy, które są tłumaczeniem, a nie hasłem słownikowym, mają wyraźną adnotację.</p></div></section>`;
}

/* ---------- zdarzenia ---------- */
const acts = {
  open: e => openColor(e.dataset.id), close: () => detail.close(),
  more: () => { st.extra[today()] = (st.extra[today()] ?? 0) + Math.max(0, 5 - newLeft()); commit(); location.hash === '#fiszki' ? startStudy() : location.hash = '#fiszki'; },
  flip: () => { study.cur.flipped = true; viewStudy(); }, learn, undo, grade: e => gradeCard(+e.dataset.g),
  pick: e => pick(+e.dataset.i), 'quiz-next': () => { quiz.i++; ask(); }, 'quiz-again': () => startQuiz(),
  'quiz-miss': () => startQuiz(quiz.miss.map(c => c.id)), 'quiz-setup': () => { quiz = null; viewSetup(); },
  export: () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' }));
    a.download = `huelingo-${new Date().toLocaleDateString('sv')}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  import: () => $('#file').click(),
  reset: () => { if (confirm('Usunąć cały postęp nauki? Tego nie da się cofnąć.')) { st = store.clean({ settings: st.settings }); commit(); $('#msg').textContent = 'Postęp usunięty.'; } },
};
document.addEventListener('click', e => {
  if (e.target === detail) return detail.close();
  // link do bieżącego widoku nie zmienia adresu, więc trzeba go odświeżyć ręcznie
  const link = e.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) route();
  const b = e.target.closest('[data-act]');
  if (b) acts[b.dataset.act]?.(b);
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.form === 'quiz') startQuiz(); });
document.addEventListener('input', e => { if (e.target.dataset.lib) { lib[e.target.dataset.lib] = e.target.value; libList(); } });
document.addEventListener('change', async e => {
  const t = e.target, form = t.form?.dataset.form;
  if (t.id === 'file' && t.files[0]) {
    try {
      const raw = JSON.parse(await t.files[0].text());
      if (!raw?.cards || !raw?.settings) throw 0;
      st = store.clean(raw); commit(); theme(); viewSettings();
      $('#msg').textContent = `Wczytano postęp: ${plural(Object.keys(st.cards).length, 'kolor', 'kolory', 'kolorów')}.`;
    } catch { $('#msg').textContent = 'To nie jest kopia z tej strony. Wybierz plik huelingo-….json.'; t.value = ''; }
    return;
  }
  if (!form) return;
  const v = /^\d+$/.test(t.value) ? +t.value : t.value;
  if (form === 'quiz') { st.settings.quiz[t.name] = t.name === 'scope' ? t.value : v; commit(); if (t.name === 'dir') { viewSetup(); $(`[name=dir][value=${t.value}]`).focus(); } }
  if (form === 'settings') {
    if (t.name === 'newPerDay') { st.settings.newPerDay = Math.min(50, Math.max(0, Math.round(+t.value || 0))); t.value = st.settings.newPerDay; }
    else st.settings[t.name] = v;
    commit(); theme();
  }
});
document.addEventListener('keydown', e => {
  if (detail.open || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest('input, select, textarea')) return;
  const space = e.key === ' ' || e.key === 'Enter';
  if (space && e.target.closest('a, button')) return;   // przycisk z fokusem obsłuży klawisz sam
  const h = location.hash;
  if (h === '#fiszki' && study?.cur) {
    if (space) { e.preventDefault(); study.cur.fresh ? learn() : study.cur.flipped ? gradeCard(2) : acts.flip(); }
    else if (study.cur.flipped && !study.cur.fresh && /^[1-4]$/.test(e.key)) gradeCard(e.key - 1);
  }
  if (h === '#quiz' && quiz?.q) {
    if (/^[1-8]$/.test(e.key)) pick(e.key - 1);
    else if (space && quiz.q.pick !== null) { e.preventDefault(); acts['quiz-next'](); }
  }
});

/* ---------- nawigacja ---------- */
const routes = { dzis: viewToday, fiszki: startStudy, quiz: () => { quiz = null; viewSetup(); }, biblioteka: viewLibrary, ustawienia: viewSettings };
function route(first) {
  const [r, id] = location.hash.slice(1).split('/'), name = routes[r] ? r : 'dzis';
  if (detail.open) detail.close();
  routes[name]();
  document.querySelectorAll('nav a').forEach(a => {
    const on = a.hash === `#${name}` || (name === 'fiszki' && a.hash === '#dzis');
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  if (name === 'biblioteka' && id) openColor(id);
  if (first !== true) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
store.onOtherTab(s => { st = s; theme(); title(); if (/^(#dzis|#ustawienia|)$/.test(location.hash)) route(true); });
// karta zostawiona na noc: po powrocie pokaż aktualny stan dnia
let shown = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden || today() === shown) return;
  shown = today(); title();
  if (/^(#dzis|)$/.test(location.hash)) route(true);
});
theme(); title(); route(true);

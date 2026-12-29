// Dates for the sample calendar. The rules here must match the wording on the pages.
const TYPES = {
  worship: { name: 'Sunday worship', short: 'Worship', time: [10, 30], mins: 75, place: 'Sanctuary', text: 'Hymns, readings, a sermon and prayers. Coffee in the hall afterward.' },
  supper: { name: 'Community supper', short: 'Supper', time: [17, 30], mins: 90, place: 'Church hall', text: 'Baked beans, casseroles and pie. Pay what you can. You do not need to book.' },
  choir: { name: 'Choir practice', short: 'Choir', time: [19, 0], mins: 90, place: 'Sanctuary', text: 'New singers are welcome. You do not need to read music.' },
  quilting: { name: 'Coffee and quilting', short: 'Quilting', time: [10, 0], mins: 120, place: 'Church hall', text: 'Bring your own project or help with the group quilt. Beginners are welcome.' },
  special: { name: 'Christmas Eve service', short: 'Christmas Eve', time: [19, 0], mins: 60, place: 'Sanctuary', text: 'Carols and candles. Children are welcome.' },
};
const same = (a, b) => a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function easter(y) { // Gregorian computus (Meeus)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30;
  const i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 19 * l) / 433);
  const mo = Math.floor((h + l - 7 * m + 90) / 25);
  return new Date(y, mo - 1, (h + l - 7 * m + 33 * mo + 19) % 32);
}
function goodFriday(y) { const d = easter(y); d.setDate(d.getDate() - 2); return d; }

// Last Friday of the month, one week earlier on Good Friday, third Friday in December.
function supperDay(y, m) {
  const d = new Date(y, m + 1, 0);
  while (d.getDay() !== 5) d.setDate(d.getDate() - 1);
  if (m === 11) { d.setDate(1); while (d.getDay() !== 5) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 14); }
  if (same(d, goodFriday(y))) d.setDate(d.getDate() - 7);
  return d;
}
function eventOn(date) {
  const y = date.getFullYear(), m = date.getMonth(), n = date.getDate(), day = date.getDay();
  const ev = (type, extra) => ({ type, ...TYPES[type], ...extra, start: new Date(y, m, n, ...TYPES[type].time) });
 
  if (m === 11 && n === 24) return ev('special', day === 0 ? { text: 'Carols and candles. Sunday worship is also at 10:30 am.' } : {});
  if (day === 0) return ev('worship', n <= 7 ? { text: TYPES.worship.text + ' Communion is on the first Sunday.' } : {});
  if (same(date, goodFriday(y))) return { ...ev('worship'), name: 'Good Friday service', short: 'Good Friday', type: 'special', text: 'Readings, quiet and hymns.' };
  if (same(date, supperDay(y, m))) return ev('supper');
  if ((m === 11 && n > 24) || (m === 0 && n === 1)) return null; // no weekday groups after Christmas
  if (day === 2) return ev('quilting');
  if (day === 4) return ev('choir');
  return null;
}
function nextOf(type, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let i = 0; i < 70; i++, d.setDate(d.getDate() + 1)) { const e = eventOn(d); if (e && e.type === type && e.start > from) return e; }
}
const pad = (n) => String(n).padStart(2, '0');
function ics(e) {
  const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const end = new Date(e.start.getTime() + e.mins * 60000);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alder Landing//Concept site//EN', 'BEGIN:VEVENT', `UID:${f(e.start)}-${e.type}@alderlanding.example`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;TZID=America/Moncton:${f(e.start)}`, `DTEND;TZID=America/Moncton:${f(end)}`,
    `SUMMARY:${e.name} (sample event)`, 'LOCATION:Alder Landing United Church\\, 14 River Road', 'DESCRIPTION:From a concept website. This church is fictional.', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}
if (typeof module !== 'undefined') module.exports = { eventOn, supperDay, goodFriday, easter, nextOf, ics };

// One proverb for each day of the month, from the chapter with the same number. King James Version.
const PROVERBS = [
  ["Proverbs 1:33", "But whoso hearkeneth unto me shall dwell safely, and shall be quiet from fear of evil."],
  ["Proverbs 2:6", "For the LORD giveth wisdom: out of his mouth cometh knowledge and understanding."],
  ["Proverbs 3:5–6", "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths."],
  ["Proverbs 4:23", "Keep thy heart with all diligence; for out of it are the issues of life."],
  ["Proverbs 5:21", "For the ways of man are before the eyes of the LORD, and he pondereth all his goings."],
  ["Proverbs 6:22", "When thou goest, it shall lead thee; when thou sleepest, it shall keep thee; and when thou awakest, it shall talk with thee."],
  ["Proverbs 7:2", "Keep my commandments, and live; and my law as the apple of thine eye."],
  ["Proverbs 8:11", "For wisdom is better than rubies; and all the things that may be desired are not to be compared to it."],
  ["Proverbs 9:10", "The fear of the LORD is the beginning of wisdom: and the knowledge of the holy is understanding."],
  ["Proverbs 10:12", "Hatred stirreth up strifes: but love covereth all sins."],
  ["Proverbs 11:25", "The liberal soul shall be made fat: and he that watereth shall be watered also himself."],
  ["Proverbs 12:25", "Heaviness in the heart of man maketh it stoop: but a good word maketh it glad."],
  ["Proverbs 13:20", "He that walketh with wise men shall be wise: but a companion of fools shall be destroyed."],
  ["Proverbs 14:31", "He that oppresseth the poor reproacheth his Maker: but he that honoureth him hath mercy on the poor."],
  ["Proverbs 15:1", "A soft answer turneth away wrath: but grievous words stir up anger."],
  ["Proverbs 16:24", "Pleasant words are as an honeycomb, sweet to the soul, and health to the bones."],
  ["Proverbs 17:17", "A friend loveth at all times, and a brother is born for adversity."],
  ["Proverbs 18:10", "The name of the LORD is a strong tower: the righteous runneth into it, and is safe."],
  ["Proverbs 19:17", "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again."],
  ["Proverbs 20:7", "The just man walketh in his integrity: his children are blessed after him."],
  ["Proverbs 21:3", "To do justice and judgment is more acceptable to the LORD than sacrifice."],
  ["Proverbs 22:6", "Train up a child in the way he should go: and when he is old, he will not depart from it."],
  ["Proverbs 23:18", "For surely there is an end; and thine expectation shall not be cut off."],
  ["Proverbs 24:3–4", "Through wisdom is an house builded; and by understanding it is established: And by knowledge shall the chambers be filled with all precious and pleasant riches."],
  ["Proverbs 25:11", "A word fitly spoken is like apples of gold in pictures of silver."],
  ["Proverbs 26:20", "Where no wood is, there the fire goeth out: so where there is no talebearer, the strife ceaseth."],
  ["Proverbs 27:17", "Iron sharpeneth iron; so a man sharpeneth the countenance of his friend."],
  ["Proverbs 28:6", "Better is the poor that walketh in his uprightness, than he that is perverse in his ways, though he be rich."],
  ["Proverbs 29:25", "The fear of man bringeth a snare: but whoso putteth his trust in the LORD shall be safe."],
  ["Proverbs 30:5", "Every word of God is pure: he is a shield unto them that put their trust in him."],
  ["Proverbs 31:26", "She openeth her mouth with wisdom; and in her tongue is the law of kindness."]
];

if (typeof document !== 'undefined') {
  const day = (d) => d.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });
  const clock = (d) => `${d.getHours() % 12 || 12}:${pad(d.getMinutes())} ${d.getHours() < 12 ? 'am' : 'pm'}`;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const save = (e) => {
    const a = el('a', { href: URL.createObjectURL(new Blob([ics(e)], { type: 'text/calendar' })), download: `${e.type}-${e.start.getFullYear()}-${pad(e.start.getMonth() + 1)}-${pad(e.start.getDate())}.ics` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const now = new Date();
  document.querySelectorAll('[data-next]').forEach((n) => { const e = nextOf(n.dataset.next); if (e) n.textContent = `${day(e.start)}, ${clock(e.start)}`; });
  document.querySelectorAll('[data-save]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => { save(nextOf(b.dataset.save)); b.parentElement.querySelector('[role=status]').textContent = 'Calendar file created. Open it to add the event.'; }); });

  const box = document.querySelector('[data-proverb]');
  if (box) {
    const today = now.getDate() - 1; let i = today;
    const show = () => {
      box.querySelector('h2').textContent = i === today ? 'Proverb for today' : `Proverb for day ${i + 1}`;
      box.querySelector('blockquote p').textContent = PROVERBS[i][1];
      box.querySelector('cite').textContent = PROVERBS[i][0];
    };
    box.querySelectorAll('[data-turn]').forEach((b) => { b.addEventListener('click', () => { i = (i + Number(b.dataset.turn) + 31) % 31; show(); }); });
    box.querySelector('.turn').hidden = false; show();
  }

  const row = (e) => {
    const b = el('button', { type: 'button', className: 'text', textContent: 'Add to calendar' });
    b.setAttribute('aria-label', `Add ${e.name}, ${day(e.start)}, to calendar`);
    b.addEventListener('click', () => { save(e); b.textContent = 'File created'; });
    return el('li', {}, el('p', { className: 'date' }, el('b', { textContent: day(e.start) }), el('span', { textContent: clock(e.start) })), el('div', {}, el('h3', { textContent: e.name }), el('p', { textContent: `${e.place}. ${e.text}` })), b);
  };
  const soon = document.querySelector('[data-soon]');
  if (soon) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()), rows = [];
    for (let i = 0; i < 70 && rows.length < 4; i++, d.setDate(d.getDate() + 1)) { const e = eventOn(d); if (e && e.start > now) rows.push(row(e)); }
    soon.replaceChildren(...rows);
  }
  const month = document.querySelector('[data-month]');
  if (month) {
    const first = nextOf('worship').start; let y = first.getFullYear(), m = first.getMonth();
    const draw = () => {
      const rows = [];
      for (let n = 1; n <= new Date(y, m + 1, 0).getDate(); n++) { const e = eventOn(new Date(y, m, n)); if (e && e.start > now) rows.push(row(e)); }
      month.querySelector('h2').textContent = new Date(y, m, 1).toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });
      month.querySelector('ul').replaceChildren(...rows);
      month.querySelector('[data-step="-1"]').disabled = new Date(y, m, 1) <= now;
    };
    month.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => { const d = new Date(y, m + Number(b.dataset.step), 1); y = d.getFullYear(); m = d.getMonth(); draw(); }));
    month.querySelector('.steps').hidden = false; draw();
  }
}

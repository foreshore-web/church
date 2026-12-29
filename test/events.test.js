// Run: node test/events.test.js
const assert = require('node:assert');
const { eventOn, supperDay, goodFriday, easter, nextOf, ics } = require('../site.js');
const on = (y, m, d) => eventOn(new Date(y, m - 1, d));
assert.equal(easter(2027).toDateString(), 'Sun Mar 28 2027');
assert.equal(easter(2026).toDateString(), 'Sun Apr 05 2026');
assert.equal(goodFriday(2027).getDate(), 26);
assert.equal(supperDay(2027, 0).getDate(), 29);
assert.equal(supperDay(2027, 2).getDate(), 19, 'moves off Good Friday');
assert.equal(supperDay(2026, 11).getDate(), 18, 'third Friday in December');
assert.equal(on(2027, 3, 26).name, 'Good Friday service');
assert.equal(on(2026, 12, 24).type, 'special');
assert.equal(on(2026, 12, 29), null, 'no quilting after Christmas');
assert.equal(on(2027, 1, 3).type, 'worship');
assert.equal(nextOf('worship', new Date(2026, 11, 27, 11)).start.toDateString(), 'Sun Jan 03 2027');
assert.match(ics(on(2027, 1, 29)), /DTSTART;TZID=America\/Moncton:20270129T173000/);
console.log('ok');

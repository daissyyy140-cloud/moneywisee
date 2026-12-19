/*
 * Automated checks for the MoneyWise logic.
 * Run with:  node tests/logic.test.js
 * No packages needed.
 */
'use strict';
var assert = require('assert');
var L = require('../js/logic.js');

var TODAY = '2026-12-19';
var passed = 0, failed = 0;

function test(name, fn) {
  try { fn(); passed++; console.log('  ok   ' + name); }
  catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + e.message); }
}
function tx(type, amount, date, category) {
  return { id: 'x' + Math.random(), type: type, amount: amount, date: date, category: category || (type === 'in' ? 'Pocket money' : 'Other'), note: '', createdAt: 0 };
}

console.log('Dates');
test('rejects impossible dates', function () {
  assert.ok(!L.isValidDate('2027-02-31'));
  assert.ok(!L.isValidDate('2026-13-01'));
  assert.ok(!L.isValidDate('not a date'));
  assert.ok(!L.isValidDate(''));
});
test('accepts real dates incl. leap day', function () {
  assert.ok(L.isValidDate('2028-02-29'));
  assert.ok(!L.isValidDate('2027-02-29'));
});
test('daysBetween across month and year end', function () {
  assert.strictEqual(L.daysBetween('2026-12-19', '2027-01-08'), 20);
  assert.strictEqual(L.daysBetween('2026-12-19', '2026-12-19'), 0);
  assert.strictEqual(L.daysBetween('2026-12-19', '2026-12-18'), -1);
});
test('week range is the last 7 days including today', function () {
  var w = L.weekRange(TODAY);
  assert.strictEqual(w.from, '2026-12-13');
  assert.strictEqual(w.to, '2026-12-19');
  assert.strictEqual(L.daysBetween(w.from, w.to) + 1, 7);
});

console.log('Amount parsing and entry validation');
test('valid amounts', function () {
  assert.strictEqual(L.parseAmount('50').value, 50);
  assert.strictEqual(L.parseAmount('49.50').value, 49.5);
  assert.strictEqual(L.parseAmount('1,00,000').value, 100000);
  assert.strictEqual(L.parseAmount('1,000').value, 1000);
  assert.strictEqual(L.parseAmount('\u20B9 20').value, 20);
});
test('invalid amounts are rejected', function () {
  ['', '   ', '-5', '0', '0.00', 'abc', '12.345', '1e3', '1000001', '5,5'].forEach(function (v) {
    assert.ok(L.parseAmount(v).error, 'should reject "' + v + '"');
  });
});
test('blank form gives errors for every required field', function () {
  var r = L.validateEntry({ date: '', type: undefined, category: '', amount: '', note: '' }, TODAY);
  assert.ok(r.errors.date && r.errors.amount && r.errors.category && r.errors.type);
  assert.strictEqual(r.record, null);
});
test('future and impossible dates are rejected', function () {
  var base = { type: 'out', category: 'Travel', amount: '20', note: '' };
  assert.ok(L.validateEntry(Object.assign({ date: '2026-12-20' }, base), TODAY).errors.date);
  assert.ok(L.validateEntry(Object.assign({ date: '2026-02-30' }, base), TODAY).errors.date);
  assert.ok(!L.validateEntry(Object.assign({ date: TODAY }, base), TODAY).errors.date);
});
test('category must match the chosen type', function () {
  var r = L.validateEntry({ date: TODAY, type: 'in', category: 'Travel', amount: '10', note: '' }, TODAY);
  assert.ok(r.errors.category);
});
test('long notes rejected, spaces tidied', function () {
  var r = L.validateEntry({ date: TODAY, type: 'out', category: 'Books', amount: '10', note: new Array(90).join('a') }, TODAY);
  assert.ok(r.errors.note);
  var ok = L.validateEntry({ date: TODAY, type: 'out', category: 'Books', amount: '10', note: '  hello    world ' }, TODAY);
  assert.strictEqual(ok.record.note, 'hello world');
});
test('goal validation', function () {
  assert.ok(L.validateGoal({ name: '', amount: '', date: '' }, TODAY).errors.amount);
  assert.ok(L.validateGoal({ name: '', amount: '2000', date: '2026-12-01' }, TODAY).errors.date);
  var ok = L.validateGoal({ name: 'Headphones', amount: '2000', date: '2027-01-31' }, TODAY);
  assert.deepStrictEqual(ok.goal, { name: 'Headphones', amount: 2000, date: '2027-01-31' });
});

console.log('Totals and categories');
test('totals avoid floating point drift', function () {
  var t = L.totals([tx('in', 0.1, TODAY), tx('in', 0.2, TODAY)]);
  assert.strictEqual(t.received, 0.3);
  assert.strictEqual(t.balance, 0.3);
});
test('category shares add up and sort', function () {
  var c = L.categoryTotals([tx('out', 30, TODAY, 'Travel'), tx('out', 70, TODAY, 'Books'), tx('in', 500, TODAY)]);
  assert.strictEqual(c[0].category, 'Books');
  assert.strictEqual(Math.round(c[0].share), 70);
  assert.strictEqual(Math.round(c[1].share), 30);
});
test('daily spending covers 7 days ending today', function () {
  var d = L.dailySpending([tx('out', 40, TODAY), tx('out', 10, '2026-12-13'), tx('out', 99, '2026-12-12')], TODAY, 7);
  assert.strictEqual(d.length, 7);
  assert.strictEqual(d[0].date, '2026-12-13');
  assert.strictEqual(d[0].total, 10);
  assert.strictEqual(d[6].total, 40);
});

console.log('Goal status');
test('active goal: amount per day rounds up', function () {
  var st = L.goalStatus({ amount: 2000, date: '2027-01-08' }, 905, TODAY);
  assert.strictEqual(st.state, 'active');
  assert.strictEqual(st.days, 20);
  assert.strictEqual(st.remaining, 1095);
  assert.strictEqual(st.perDay, 55);
});
test('reached, due today, overdue, none', function () {
  assert.strictEqual(L.goalStatus({ amount: 500, date: '2027-01-01' }, 500, TODAY).state, 'reached');
  assert.strictEqual(L.goalStatus({ amount: 500, date: TODAY }, 100, TODAY).state, 'due-today');
  assert.strictEqual(L.goalStatus({ amount: 500, date: '2026-12-01' }, 100, TODAY).state, 'overdue');
  assert.strictEqual(L.goalStatus(null, 0, TODAY).state, 'none');
});
test('negative balance never shows negative progress', function () {
  assert.strictEqual(L.goalStatus({ amount: 500, date: '2027-01-01' }, -50, TODAY).pct, 0);
});

console.log('Sample data and the alerts from the brief');
var S = L.sampleData(TODAY);
var alerts = L.buildAlerts(S.tx, S.goal, S.budget, TODAY).map(function (a) { return a.text; });
test('sample totals', function () {
  var t = L.totals(S.tx);
  assert.deepStrictEqual([t.received, t.spent, t.balance], [1800, 895, 905]);
});
test('"Save \u20B955 a day ... in 20 days."', function () {
  assert.ok(alerts.indexOf('Save \u20B955 a day to reach your goal in 20 days.') >= 0, alerts.join(' | '));
});
test('"Food and snacks are 45% of your spending."', function () {
  assert.ok(alerts.some(function (a) { return a.indexOf('Food and snacks are 45% of your spending.') === 0; }), alerts.join(' | '));
});
test('alerts change when data changes (edit / delete)', function () {
  var fewer = S.tx.filter(function (t) { return t.category !== 'Food and snacks'; });
  var a2 = L.buildAlerts(fewer, S.goal, S.budget, TODAY).map(function (a) { return a.text; });
  assert.notDeepStrictEqual(a2, alerts);
  assert.ok(!a2.some(function (a) { return a.indexOf('Food and snacks') === 0; }));
});
test('inactivity alert appears after 3 quiet days', function () {
  var old = [tx('out', 20, '2026-12-10')];
  var a = L.buildAlerts(old, null, 0, TODAY).map(function (x) { return x.text; });
  assert.ok(a.some(function (x) { return /not logged anything for 9 days/.test(x); }), a.join(' | '));
});
test('week comparison alert', function () {
  assert.ok(alerts.some(function (a) { return a.indexOf('This week you spent \u20B9315') === 0 && /\u20B985 more/.test(a); }), alerts.join(' | '));
});
test('budget alert', function () {
  var over = L.buildAlerts([tx('in', 100, TODAY), tx('out', 1500, TODAY)], null, 1000, TODAY).map(function (x) { return x.text; });
  assert.ok(over.some(function (x) { return /over your monthly budget/.test(x); }));
});

console.log('Filtering, ordering, streak, export');
test('filter by category, dates, search', function () {
  assert.strictEqual(L.filterTx(S.tx, { category: 'Travel' }).length, 3);
  assert.strictEqual(L.filterTx(S.tx, { from: '2026-12-13', to: TODAY, type: 'out' }).length, 6);
  assert.strictEqual(L.filterTx(S.tx, { q: 'pizza' }).length, 1);
  assert.strictEqual(L.filterTx(S.tx, { q: 'nothing like this' }).length, 0);
});
test('history is newest first', function () {
  var s = L.sortNewestFirst(S.tx);
  for (var i = 1; i < s.length; i++) assert.ok(s[i - 1].date >= s[i].date);
});
test('no-spend streak', function () {
  assert.strictEqual(L.noSpendStreak(S.tx, TODAY), 1);
  assert.strictEqual(L.noSpendStreak([tx('out', 5, TODAY)], TODAY), 0);
  assert.strictEqual(L.noSpendStreak([tx('out', 5, '2026-12-15')], TODAY), 4);
});
test('CSV quoting and formula safety', function () {
  var r = tx('out', 10, TODAY, 'Other'); r.note = '=1+1, "quoted"';
  var csv = L.toCSV([r]).split('\r\n')[1];
  assert.ok(csv.indexOf("\"'=1+1, \"\"quoted\"\"\"") >= 0, csv);
});
test('badges and coach produce sensible output', function () {
  var b = L.badges(S.tx, S.goal, S.budget, TODAY);
  assert.ok(b.find(function (x) { return x.id === 'm25'; }).earned);
  assert.ok(!b.find(function (x) { return x.id === 'm50'; }).earned); // sample balance is 45% of the goal
  assert.ok(!b.find(function (x) { return x.id === 'goal'; }).earned);
  var tips = L.coachTips(S.tx, S.goal, S.budget, TODAY);
  assert.ok(tips.length >= 3 && tips.length <= 4);
  assert.strictEqual(L.coachTips([], null, 0, TODAY).length, 1);
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);

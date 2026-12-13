const test = require('node:test');
const assert = require('node:assert');
const L = require('../src/logic.js');

const members = ['Sari', 'Budi', 'Rina', 'Agus'];

test('stroops conversion uses 7 decimals', () => {
  assert.equal(L.xlmToStroops(1), 10000000);
  assert.equal(L.xlmToStroops(2.5), 25000000);
  assert.equal(L.stroopsToXlm(25000000), 2.5);
  assert.throws(() => L.xlmToStroops(0));
});

test('payout order is deterministic and a permutation', () => {
  const a = L.payoutOrder(members, 'seed-1');
  assert.deepEqual(a, L.payoutOrder(members, 'seed-1'));
  assert.deepEqual([...a].sort(), [...members].sort());
});

test('full circle: everyone receives exactly one full pot', () => {
  const c = L.createCircle({ members, contributionStroops: L.xlmToStroops(10), seed: 'keluarga' });
  for (let r = 0; r < members.length; r++) {
    for (const m of members) L.contribute(c, m, c.contributionStroops);
    assert.equal(L.roundStatus(c).readyToPayout, true);
    const e = L.payout(c);
    assert.equal(e.potStroops, L.xlmToStroops(40));
    assert.equal(e.shortfallStroops, 0);
  }
  assert.equal(c.finished, true);
  const s = L.summary(c);
  for (const m of members) assert.equal(s.received[m], L.xlmToStroops(40));
  assert.throws(() => L.payout(c), /finished/);
});

test('payout blocked until all contribute; overpay and strangers rejected', () => {
  const c = L.createCircle({ members, contributionStroops: 100, seed: 'x' });
  L.contribute(c, 'Sari', 100);
  assert.throws(() => L.payout(c), /not everyone/);
  assert.throws(() => L.contribute(c, 'Sari', 1), /over-contribution/);
  assert.throws(() => L.contribute(c, 'Eve', 100), /not a member/);
  assert.deepEqual(L.roundStatus(c).missing.sort(), ['Agus', 'Budi', 'Rina']);
});

test('forced payout after deadline records shortfall, invents nothing', () => {
  const c = L.createCircle({ members, contributionStroops: 100, seed: 'x' });
  L.contribute(c, 'Sari', 100); L.contribute(c, 'Budi', 40);
  const e = L.payout(c, { force: true });
  assert.equal(e.potStroops, 140);
  assert.equal(e.shortfallStroops, 260);
  assert.ok(e.missing.includes('Rina'));
});

test('invalid circles rejected', () => {
  assert.throws(() => L.createCircle({ members: ['A'], contributionStroops: 1 }));
  assert.throws(() => L.createCircle({ members: ['A', 'A'], contributionStroops: 1 }));
  assert.throws(() => L.createCircle({ members, contributionStroops: 0 }));
});

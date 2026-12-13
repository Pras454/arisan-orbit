// Arisan Orbit — pure circle logic shared by the web demo and Node tests.
// Amounts are integer stroops (1 XLM = 10,000,000 stroops, Stellar's 7 decimals)
// so no float ever touches money. This mirrors contracts/arisan-orbit/src/lib.rs.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ArisanOrbit = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const STROOPS_PER_XLM = 10000000;

  function xlmToStroops(xlm) {
    if (!Number.isFinite(xlm) || xlm <= 0) throw new Error('amount must be > 0');
    return Math.round(xlm * STROOPS_PER_XLM);
  }
  function stroopsToXlm(s) { return s / STROOPS_PER_XLM; }

  // Deterministic payout order from a seed string (FNV-1a + Fisher-Yates).
  // Same seed => same order for every member: nobody can quietly reorder.
  function payoutOrder(members, seed) {
    const out = members.slice();
    let h = 2166136261 >>> 0;
    const str = String(seed);
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    const rand = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function createCircle({ members, contributionStroops, seed }) {
    if (!Array.isArray(members) || members.length < 2) throw new Error('need at least 2 members');
    if (new Set(members).size !== members.length) throw new Error('duplicate member');
    if (!Number.isInteger(contributionStroops) || contributionStroops <= 0) throw new Error('contribution must be positive integer stroops');
    return {
      members: members.slice(),
      order: payoutOrder(members, seed == null ? 'arisan-orbit' : seed),
      contributionStroops,
      round: 0,               // 0-based; total rounds == members.length
      paidThisRound: {},      // member -> stroops paid this round
      history: [],            // {round, recipient, potStroops, shortfallStroops}
      finished: false,
    };
  }

  function contribute(circle, member, stroops) {
    if (circle.finished) throw new Error('circle finished');
    if (!circle.members.includes(member)) throw new Error('not a member');
    if (!Number.isInteger(stroops) || stroops <= 0) throw new Error('contribution must be positive integer stroops');
    const already = circle.paidThisRound[member] || 0;
    if (already + stroops > circle.contributionStroops) throw new Error('over-contribution');
    circle.paidThisRound[member] = already + stroops;
    return circle;
  }

  function roundStatus(circle) {
    const paid = circle.members.filter(m => (circle.paidThisRound[m] || 0) >= circle.contributionStroops);
    const pot = Object.values(circle.paidThisRound).reduce((a, b) => a + b, 0);
    return {
      round: circle.round + 1,
      totalRounds: circle.members.length,
      recipient: circle.finished ? null : circle.order[circle.round],
      paidCount: paid.length,
      missing: circle.members.filter(m => !paid.includes(m)),
      potStroops: pot,
      targetPotStroops: circle.contributionStroops * circle.members.length,
      readyToPayout: !circle.finished && paid.length === circle.members.length,
    };
  }

  // Release the pot to this round's recipient. Refuses unless everyone paid,
  // unless force=true (deadline passed): then the pot is short and the
  // shortfall is recorded against the missing members — never invented.
  function payout(circle, { force = false } = {}) {
    if (circle.finished) throw new Error('circle finished');
    const st = roundStatus(circle);
    if (!st.readyToPayout && !force) throw new Error('not everyone has contributed');
    const entry = {
      round: st.round, recipient: st.recipient,
      potStroops: st.potStroops,
      shortfallStroops: st.targetPotStroops - st.potStroops,
      missing: st.missing.slice(),
    };
    circle.history.push(entry);
    circle.paidThisRound = {};
    circle.round += 1;
    if (circle.round >= circle.members.length) circle.finished = true;
    return entry;
  }

  function summary(circle) {
    const received = {}, contributedRounds = circle.history.length;
    for (const h of circle.history) received[h.recipient] = (received[h.recipient] || 0) + h.potStroops;
    return { finished: circle.finished, roundsDone: contributedRounds, received };
  }

  return { STROOPS_PER_XLM, xlmToStroops, stroopsToXlm, payoutOrder, createCircle, contribute, roundStatus, payout, summary };
});

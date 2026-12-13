# Arisan Orbit 🪐

**A trustless rotating savings circle for Stellar.** Built for *Stellar Hacks: Full Orbit* (open / build anything, virtual worldwide).

In Indonesia, an *arisan* is how families, coworkers, and neighborhoods save together: every member puts in the same amount each round, and the whole pot goes to one member per round until everyone has received once. The weak point is always the treasurer holding the cash. Arisan Orbit removes that person: a Soroban contract custodies contributions and releases the pot only by the rules everyone agreed to at the start.

## How it works

1. A circle is created with its members, a fixed contribution, and an explicit payout order passed to the contract at `init`. The contract validates that the order lists every member exactly once and then keeps it fixed — nobody can quietly reorder it. (The web demo can derive that order deterministically from a shared seed — same seed, same order for everyone — before passing it in; the contract itself takes the order, not a seed.)
2. Each round, every member contributes exactly one share (integer stroops; no floats touch money).
3. The pot is released to that round's recipient **only when everyone has contributed**.
4. If the deadline passes with members missing, anyone can force-release the short pot. The shortfall is recorded against the missing members — the contract never invents money.
5. After N rounds every member has received exactly one pot. Circle finished.

## What's in this repo (honest status)

| Piece | Status |
|---|---|
| Web demo (`index.html`, `src/logic.js`) | ✅ Runs locally, full circle simulation |
| Logic tests (`test/logic.test.js`) | ✅ `npm test` (node:test, zero dependencies) |
| Soroban contract (`contracts/arisan-orbit/src/lib.rs`) | ✅ Compiled 12 Dec 2026 with soroban-sdk 30 / stellar CLI 30.0.1 — wasm 8,971 bytes, hash `7dce247c812d1e2c940b6bc85bebf896acc47f6bc739df11fb9b68334782b7f9`, 5 exported functions |
| Stellar testnet read | ✅ Demo fetches the latest ledger from Horizon testnet (read-only, no wallet/signing) |
| On-chain deployment | ✅ **Deployed on Stellar testnet 12 Dec 2026** — contract `CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4` ([StellarExpert](https://stellar.expert/explorer/testnet/contract/CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4)). Full cycle proven on-chain: init (2 members, 10 XLM each) → contribute ×2 → payout of 20 XLM to the round-0 recipient → readback round=1, next recipient = member 2. |

The JavaScript logic is a tested mirror of the contract's contribution/payout rules; its seeded shuffle is a demo-side way to choose the explicit order the contract is initialized with.

## Run it

```bash
npm test     # logic tests
npm start    # demo at http://localhost:4173
```

No dependencies, no build step, no API keys.

## Why Stellar

Arisan amounts are small and frequent, and members are often on phones in different cities — exactly Stellar's payments/stablecoin strength: fast finality, tiny fees, and USDC/XLM as the pot asset. Soroban gives the circle programmable custody without a treasurer, a bank, or heavy KYC for testnet use.

## Testnet evidence (verify it yourself)

- Contract: `CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4`
- Upload tx: `6aede94d3ee99d79c281ad0bcacfceeb8e7d9c31e5b27ae39ddfc446df62b460`
- Deploy tx: `20899e2042b81187df69850bb7011be97a5c99b2658096b00befe3744251f7cc`
- Init tx: `11b33ac4fce874b8e44ff1865eddbfb8d31dd4ffcc48ebe3770e699bc41fcea8`
- Contribute txs: `6cb90ab31306b1e9a863261ba61a9eed10548097bc04dcb588cb751965dd8d21`, `ed608a4d17d045a119eba35af7152c8bdfcc3605842003cee4b152e44cdea780`
- Payout tx: `9af3377a99adb786980619912678b18f8c758b0486443ae27642bcc0de41dd90` (200,000,000 stroops = 20 XLM to round-0 recipient)

## Roadmap

1. Wire the web demo to the deployed contract (contribute/payout via wallet signing).
2. Move the seeded shuffle on-chain (today it runs in the demo/logic layer; the contract receives the resulting explicit order) and add shortfall penalties.

See `docs/INTEGRATION.md` for commands and `docs/SUBMISSION-DRAFT.md` for the draft entry text.

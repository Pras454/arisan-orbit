# Arisan Orbit — status 2026-12-13

## Current state
- Public repo live: https://github.com/Pras454/arisan-orbit
- Demo live (GitHub Pages): https://pras454.github.io/arisan-orbit/
- Demo video (unlisted): https://youtu.be/_ysxVK6p3Dw
- Logic tests: `npm test` 6/6 pass (node:test, zero dependencies).
- Submission package ready; BUIDL not submitted yet. Stellar Hacks: Full
  Orbit submissions open 14 Dec 2026 16:00 UTC (23:00 WIB), deadline
  29 Dec 2026 20:00 UTC (30 Dec 2026 03:00 WIB). Official DoraHacks page
  must be confirmed live at submit time. See `SUBMIT.md` for paste-ready
  fields.

## Deployed + full cycle verified on Stellar testnet (2026-12-12)
- Contract: `CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4`
- Explorer: https://stellar.expert/explorer/testnet/contract/CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4
- Upload tx `6aede94d3ee99d79c281ad0bcacfceeb8e7d9c31e5b27ae39ddfc446df62b460`
- Deploy tx `20899e2042b81187df69850bb7011be97a5c99b2658096b00befe3744251f7cc`
- Init tx `11b33ac4fce874b8e44ff1865eddbfb8d31dd4ffcc48ebe3770e699bc41fcea8`
  (2 members, 10 XLM each)
- Contribute txs `6cb90ab31306b1e9a863261ba61a9eed10548097bc04dcb588cb751965dd8d21`
  and `ed608a4d17d045a119eba35af7152c8bdfcc3605842003cee4b152e44cdea780`
  (100000000 stroops each)
- Payout tx `9af3377a99adb786980619912678b18f8c758b0486443ae27642bcc0de41dd90`
  (200000000 stroops to round-0 recipient)
- Readback after payout: round=1, recipient=member 2. Full arisan cycle
  proven on testnet; redeploy not needed. Re-verified live 2026-12-13
  (StellarExpert + Horizon: all six transactions successful).

## Remaining
1. 14 Dec 2026 23:00 WIB: confirm official DoraHacks event page live
   (status/deadline/fields), then submit BUIDL with `SUBMIT.md` fields.
2. Only if a winner: identity verification and payout details.

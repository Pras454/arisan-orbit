# SUBMIT — Stellar Hacks: Full Orbit (DoraHacks BUIDL)

Status: READY TO SUBMIT when window opens. NOT submitted yet.
- Submissions open: 14 Dec 2026 16:00 UTC = 23:00 WIB
- Deadline: 29 Dec 2026 20:00 UTC = 30 Dec 2026 03:00 WIB
- Prize: $10,000 pool paid in XLM, top 10 (1st $3,000 … 6th–10th $400)
- Requirements (aggregators, confirm on official DoraHacks page at submit):
  public repo + clear README, testnet/mainnet deployment judges can verify,
  contract IDs / tx hashes.
- Sources checked 13 Dec 2026: lumenloop.com/events/stellar-hacks-full-orbit,
  moonhub.tools, hackathonradar.com. Official dorahacks.io page must be read
  live in browser before submitting (fields/deadline/KYC-on-win).

## Fields (paste-ready)

Project name:
```
Arisan Orbit
```

Tagline:
```
A trustless rotating savings circle on Stellar — no treasurer, no cash box, just a Soroban contract.
```

Track/category: Open — Build anything

Description:
```
Arisan is Indonesia's everyday savings circle: members contribute the same amount each round and take turns receiving the whole pot. Its weak point is the human treasurer holding everyone's cash. Arisan Orbit puts the pot in a Soroban contract instead: the payout order is fixed at circle creation, contributions are exact integer stroops, the pot releases only when everyone has paid, and after a deadline a short pot can be force-released with the shortfall recorded against missing members — never invented.

Deployed and proven on Stellar testnet: contract CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4 ran a full cycle on 12 Dec 2026 — init (2 members, 10 XLM each), two contributions, a 20 XLM payout to the round-0 recipient, and readback showing round=1 with member 2 next. The repo also ships a zero-dependency web demo simulating a full circle, tested circle logic (node:test, 6/6), and a read-only live Horizon testnet check.
```

GitHub repo (create public `Pras454/arisan-orbit` in browser first — PAT cannot create repos, 403 verified 13 Dec 2026; then push the 15-file set in docs/STATUS.md, enable Pages):
```
https://github.com/Pras454/arisan-orbit
```

Demo (GitHub Pages after repo exists; not live until then):
```
https://pras454.github.io/arisan-orbit/
```

Contract ID (Stellar testnet, verified live on StellarExpert 13 Dec 2026):
```
CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4
```

Explorer:
```
https://stellar.expert/explorer/testnet/contract/CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4
```

Demo video: `demo/arisan-orbit-demo.mp4` in this folder (English captions, 42s) — upload unlisted to YouTube in browser, paste link here.

Team: Solo, Indonesia. Built with AI assistance (disclose if the form asks).

## Remaining steps (parent/browser, in order)
1. Create public repo `Pras454/arisan-orbit` (empty, no README init).
2. Builder pushes files via Contents API (workflow files may 403 — add in browser if so), enable Pages (main branch, root).
3. Verify demo URL loads; upload video unlisted; paste video link above.
4. 14 Dec 23:00 WIB: open official DoraHacks event page, register if needed, create BUIDL with fields above, screenshot proof.
5. If winner: Didit ID + selfie + possible W-8BEN — Bagus personal step, unconfirmed.

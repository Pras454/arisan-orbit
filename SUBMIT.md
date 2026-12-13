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

GitHub repo (public, created + files pushed 13 Dec 2026, verified live):
```
https://github.com/Pras454/arisan-orbit
```

Demo (GitHub Pages live + verified rendering 13 Dec 2026):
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

Transaction hashes (Stellar testnet, if the form asks for proof):
```
Upload 6aede94d3ee99d79c281ad0bcacfceeb8e7d9c31e5b27ae39ddfc446df62b460
Deploy 20899e2042b81187df69850bb7011be97a5c99b2658096b00befe3744251f7cc
Init 11b33ac4fce874b8e44ff1865eddbfb8d31dd4ffcc48ebe3770e699bc41fcea8
Contribute 6cb90ab31306b1e9a863261ba61a9eed10548097bc04dcb588cb751965dd8d21
Contribute ed608a4d17d045a119eba35af7152c8bdfcc3605842003cee4b152e44cdea780
Payout 9af3377a99adb786980619912678b18f8c758b0486443ae27642bcc0de41dd90
```

Demo video (unlisted, uploaded 13 Dec 2026, AI-use: Yes):
```
https://youtu.be/_ysxVK6p3Dw
```

Team: Solo, Indonesia. Built with AI assistance (disclose if the form asks).

## Remaining steps (parent/browser, in order)
1. DONE 13 Dec 2026: public repo created, files pushed, Pages live, demo verified.
2. DONE 13 Dec 2026: demo video unlisted https://youtu.be/_ysxVK6p3Dw
3. 14 Dec 23:00 WIB: open official DoraHacks event page, register if needed, create BUIDL with fields above, screenshot proof.
4. If winner: Didit ID + selfie + possible W-8BEN — Bagus personal step, unconfirmed.

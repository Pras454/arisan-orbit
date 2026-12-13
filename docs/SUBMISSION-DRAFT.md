# DoraHacks submission draft — Stellar Hacks: Full Orbit (NOT submitted)

> Draft only. Registration/submission is done by the parent agent in the live
> browser after confirming the official event page rules, exact deadline/time,
> prize payout asset, and required fields. Nothing here has been submitted.

- **Project name:** Arisan Orbit
- **Tagline:** A trustless rotating savings circle on Stellar — no treasurer, no cash box, just a Soroban contract.
- **Track/category:** Open — build anything (payments / stablecoins angle)
- **Team:** Solo, Indonesia

## Description (draft)

Arisan is Indonesia's everyday savings circle: members contribute the same
amount each round and take turns receiving the whole pot. Its weak point is
the human treasurer holding everyone's cash. Arisan Orbit puts the pot in a
Soroban contract instead: the payout order is fixed at circle creation (the
demo derives it deterministically from a shared seed; the contract receives
and validates that explicit order), contributions are exact integer amounts,
the pot releases only when everyone has paid, and after a deadline a short pot
can be force-released
with the shortfall recorded against missing members — never invented.

Working now: a zero-dependency web demo simulating a full circle, tested
circle logic (node:test, 6/6), a read-only live Horizon testnet check, and
the Soroban contract deployed on Stellar testnet 12 Dec 2026
(CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4) with a full
cycle proven on-chain. Canonical paste-ready fields: ../SUBMIT.md.

## Links (filled; use at submit time)

- Repo: https://github.com/Pras454/arisan-orbit
- Demo: https://pras454.github.io/arisan-orbit/
- Contract ID (testnet): CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4
- Demo video: https://youtu.be/_ysxVK6p3Dw

## Verified event facts (public sources, 2026-12-12) — confirm on official page

- $10,000 prize pool; one source says paid in XLM.
- Virtual / online, worldwide; "Open — Build anything".
- Scope: Soroban apps — DeFi, payments, stablecoins, AI agents, ZK.
- Dates: 10–29 Dec 2026 in most listings (one aggregator says "opens 14 Dec");
  one listing gives the submission deadline as 29 Dec 2026, 20:00 UTC.
- Eligibility per aggregator: individuals/teams, 18+ / legal age. No fee or
  heavy KYC found in public listings — **unconfirmed on the official page**.
- ~188 rivals at last aggregator count (≈$53 prize-per-rival).

Sources: web3voyager.com/blog/web3-hackathons-december-2026 ·
hackodds-live.vercel.app (DoraHacks listing mirror) · devgrantsdaily.com ·
DoraHacks Facebook announcement 2026-12-11. Official dorahacks.io event page
was not indexed in search — parent must read it live before registering.

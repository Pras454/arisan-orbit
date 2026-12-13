# Arisan Orbit — status 2026-12-12 ~01:30 WIB

## Done / verified
- Web demo + logic: `npm test` 6/6 pass (node:test, zero deps).
- Stellar CLI 30.0.1 + Rust 1.100.1 installed locally under `.tools/` (gitignored).
- Testnet identities created + Friendbot-funded (10,000 fake XLM each):
  - deployer/member1: `GBFC2WQTL6ASCMCJGKQ4MDJKHZXE4A4OHYNM5HAH6DUSSW7TZVZF6BMF`
    (friendbot tx `1d635543321ec8cc99c5b97b3cd86bed082503c1238604f75ad1828f42571b4b`)
  - member2: `GAGM5X2RBP56HRB7KDDADL6QBNABKSFKWQDK2C6VIK42V7QZXHGT4F5T` (balance verified 10000.0000000 XLM)
  - Keys live only in `.tools/stellar-config/identity/` (chmod go-rwx). Never commit/print.
- Native XLM SEP-41 contract (testnet): `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`
  (from `stellar contract id asset --asset native --network testnet`)

## Contract compiled ✅ / deploy blocked on RPC
Root cause of earlier cargo failure: Rust tools did not pick up the proxy env;
writing `[http] proxy = ...` into `.tools/cargo/config.toml` fixed `cargo fetch`
(219 crates). `stellar contract build` then succeeded: soroban-sdk auto-pinned
to 30, WASM 8,971 bytes optimized, hash
`7dce247c812d1e2c940b6bc85bebf896acc47f6bc739df11fb9b68334782b7f9`,
exports init/contribute/payout/recipient/round.
Deploy attempt: `stellar contract deploy` → `client error (Connect)`;
direct curl POST `getHealth` to https://soroban-testnet.stellar.org/ hangs
(5/5 timeouts) while Horizon GET and Friendbot work — Soroban RPC POST is
blocked/hanging through this VM's proxy. **No contract deployed yet, no
contract ID to claim.** Resume: retry deploy (below) when RPC POST works, or
run the same commands from GitHub Actions / another network. A local RPC relay
script is at `.tools/rpc_relay.py` but its upstream POST hangs the same way.

## Exact deploy/test sequence once WASM exists
```bash
export PATH=$PWD/.tools:$PWD/.tools/cargo/bin:$PATH
cd contracts/arisan-orbit && stellar contract build
cd ../..
stellar contract deploy --wasm contracts/arisan-orbit/target/wasm32v1-none/release/arisan_orbit.wasm \
  --source arisan-deployer --network testnet --config-dir $PWD/.tools/stellar-config --alias arisan-orbit
# init: 2 members, contribution 10 XLM = 100000000 stroops, deadline = current ledger + 100000
stellar contract invoke --id arisan-orbit --source arisan-deployer --network testnet \
  --config-dir $PWD/.tools/stellar-config -- init \
  --token CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC \
  --members '["GBFC2WQTL6ASCMCJGKQ4MDJKHZXE4A4OHYNM5HAH6DUSSW7TZVZF6BMF","GAGM5X2RBP56HRB7KDDADL6QBNABKSFKWQDK2C6VIK42V7QZXHGT4F5T"]' \
  --order '["GBFC2WQTL6ASCMCJGKQ4MDJKHZXE4A4OHYNM5HAH6DUSSW7TZVZF6BMF","GAGM5X2RBP56HRB7KDDADL6QBNABKSFKWQDK2C6VIK42V7QZXHGT4F5T"]' \
  --contribution 100000000 --deadline_ledger <LEDGER+100000>
stellar contract invoke --id arisan-orbit --source arisan-deployer --network testnet --config-dir $PWD/.tools/stellar-config -- contribute --from GBFC2WQTL6ASCMCJGKQ4MDJKHZXE4A4OHYNM5HAH6DUSSW7TZVZF6BMF
stellar contract invoke --id arisan-orbit --source arisan-member2 --network testnet --config-dir $PWD/.tools/stellar-config -- contribute --from GAGM5X2RBP56HRB7KDDADL6QBNABKSFKWQDK2C6VIK42V7QZXHGT4F5T
stellar contract invoke --id arisan-orbit --source arisan-deployer --network testnet --config-dir $PWD/.tools/stellar-config -- payout
stellar contract invoke --id arisan-orbit --source arisan-deployer --network testnet --config-dir $PWD/.tools/stellar-config --send=no -- round
```
Then paste contract ID + tx hashes into README/SUBMISSION, host demo
(GitHub Pages), record English demo video, submit DoraHacks BUIDL before
29 Dec 2026 deadline (confirm exact time/fields on official page in browser).

## Submit readiness
- Draft text: `docs/SUBMISSION-DRAFT.md` (honest: deploy pending).
- Parent/browser steps remaining: create public GitHub repo + push (exclude
  `.tools/`), enable Pages for demo, DoraHacks register/submit, video upload.

## GitHub Actions deploy route — prepared 2026-12-12 ~03:58 WIB, NOT yet run
- Repo check via GitHub API (PAT login `Pras454` verified): **no stellar/arisan
  repo exists yet** (`search/repositories?q=user:Pras454+stellar` → 0, `+arisan`
  → 0; full repo list has no match). So nothing was pushed and the PAT's
  workflow-file permission could not be tested yet. **Still no contract ID.**
- New workflow `.github/workflows/deploy-testnet.yml` (manual
  `workflow_dispatch` only, `permissions: contents: read`): pinned Rust
  1.100.1 + Stellar CLI 30.0.1, `npm test`, `stellar contract build`,
  generates two THROWAWAY testnet identities inside the runner (Friendbot
  funded, config in `$RUNNER_TEMP`, deleted after, never uploaded; generate
  output redirected and never printed so no seed can reach the public log),
  then deploy → init (2 members, 10 XLM = 100000000 stroops, deadline =
  latest Horizon ledger + 100000) → contribute ×2 → payout → read back
  round/recipient. Contract ID + tx-hash candidates go to the job summary
  and an `evidence/deployment.json` artifact. Testnet hard-coded everywhere;
  no repo secrets, no local keys, no real funds.
- `build.yml` Rust also pinned to 1.100.1. `.gitignore` now also excludes
  `relay.py`/`relay.log` (local proxy scratch) and `evidence/`.
- Secret scan of push set: clean (no S-key/seed/private-key patterns).
  `npm test` re-run 6/6; WASM sha256 re-verified
  `7dce247c812d1e2c940b6bc85bebf896acc47f6bc739df11fb9b68334782b7f9` (8,971 B).
- Local caveat: `stellar keys generate` probe in this VM panics silently
  (exit 101, 0-byte identity file; probe cleaned up) — VM-specific, same VM
  whose Soroban RPC POST hangs. The canonical generate+fund flow is expected
  to work on a normal GitHub runner, but it is **unverified until the first
  Actions run**; if that step fails, the workflow prints a redacted tail.
- Payout risk unchanged: prize payout may require Didit ID + selfie +
  W-8BEN — unconfirmed, check official event page before submitting.

### Exact push set (15 files; exclude `.tools/`, `target/`, `relay.py`, `relay.log`, `*.wasm`)
```
.github/workflows/build.yml
.github/workflows/deploy-testnet.yml
.gitignore
README.md
contracts/arisan-orbit/Cargo.lock
contracts/arisan-orbit/Cargo.toml
contracts/arisan-orbit/src/lib.rs
docs/INTEGRATION.md
docs/STATUS.md
docs/SUBMISSION-DRAFT.md
index.html
package.json
src/logic.js
src/server.js
test/logic.test.js
```

### Parent/browser steps (exact)
1. github.com/new → owner `Pras454`, name `arisan-orbit`, **Public**, do NOT
   initialize with README/.gitignore/license (empty repo) → Create.
2. Tell Builder the repo exists → Builder pushes the 13 non-workflow files
   via Contents API, then attempts the 2 workflow files. Expected blocker:
   fine-grained PAT (Contents+PR+Metadata) lacks the **Workflows**
   permission, so `.github/workflows/*` writes are usually rejected
   (403/422). If rejected, parent adds them in browser: repo → Add file →
   Create new file → filename `.github/workflows/deploy-testnet.yml` →
   paste file content → Commit; repeat for `build.yml`.
   (Alternative: parent uploads all 15 files via Add file → Upload files,
   preserving folders.)
3. Repo → Actions tab → enable workflows if prompted → `deploy-testnet` →
   Run workflow (branch `main`) → wait for green.
4. Copy contract ID from job summary / `arisan-orbit-testnet-deployment`
   artifact (`evidence/deployment.json`); verify on
   stellar.expert/explorer/testnet + Horizon testnet tx hashes before
   claiming deployment anywhere. Then Builder updates README/SUBMISSION
   with the verified ID.

## Alternative deploy routes tried 2026-12-12 ~04:04 WIB
- Public RPC alternatives POST getHealth (12s each): soroban-rpc.testnet.stellar.gateway.fm, testnet.sorobanrpc.com, stellar-testnet.api.onfinality.io/public, rpc-testnet.lightsail.network, soroban-testnet.stellar.org — all timed out empty. Direct egress generally hangs (example.com GET and Horizon GET also 20s timeout via curl), while Horizon GET via browser fetch works: deployer sequence 26620117106294784, balance 10,000 test XLM.
- Horizon submit: signed upload tx POSTed once (30s, no response); tx hash d460548c9216a33c0153f430aa99b33edc683a86c7af778231100cab80fae4d3 returns 404 on Horizon — NOT submitted, sequence unchanged.
- Local XDR route prepared: hand-built + CLI-signed testnet envelopes in `evidence/` (gitignored): `upload-wasm-tx.signed.xdr` (seq+1) then `create-contract-tx.signed.xdr` (seq+2), both decode-verified with stellar CLI, resource-fee cap 20 test XLM each, generous resources (no simulation). Expected contract ID `CAOVUKU6E5HCVYT3WICJM3ALZYRQBCK2WBQP7ABEYF4LFTA4OL22RUYO` (salt sha256("arisan-orbit-v1")). Parent can submit both in order via Stellar Lab (lab.stellar.org, testnet, paste XDR) or Horizon POST from browser; verify hashes on Horizon after. Caveat: resources are estimates — if a tx fails on resource limits, sequence is consumed and XDRs must be rebuilt; init/contribute/payout still need simulation (GitHub Actions route or Lab invoke).

## DEPLOYED + FULL CYCLE VERIFIED 2026-12-12 ~10:15 WIB
Route that worked: local RPC relay (.tools/rpc_relay.py on 127.0.0.1:18080,
curl upstream through proxy) + stellar CLI --rpc-url http://127.0.0.1:18080.
Direct CLI connect fails (ignores proxy); curl POST getHealth works.
- Contract: CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4
- Upload tx 6aede94d3ee99d79c281ad0bcacfceeb8e7d9c31e5b27ae39ddfc446df62b460
- Deploy tx 20899e2042b81187df69850bb7011be97a5c99b2658096b00befe3744251f7cc
- Init tx 11b33ac4fce874b8e44ff1865eddbfb8d31dd4ffcc48ebe3770e699bc41fcea8 (2 members, 10 XLM, deadline ledger 6304254)
- Contribute txs 6cb90ab31306b1e9a863261ba61a9eed10548097bc04dcb588cb751965dd8d21 / ed608a4d17d045a119eba35af7152c8bdfcc3605842003cee4b152e44cdea780 (100000000 stroops each, transfer events verified)
- Payout tx 9af3377a99adb786980619912678b18f8c758b0486443ae27642bcc0de41dd90 (200000000 stroops to round-0 recipient)
- Readback: round=1, recipient=member2. Full arisan cycle proven on testnet.
Next parent steps: repo push + Pages demo + video + DoraHacks BUIDL submit (submission opens 14 Dec 23:00 WIB, deadline 30 Dec 03:00 WIB).

## VERIFIKASI PRA-SUBMIT 2026-12-13 ~14:50 WIB (Riset, kerja latar Manajer)
- Proyek: Arisan Orbit, Stellar Hacks: Full Orbit (DoraHacks BUIDL). Bagus/Pras454 sudah terdaftar 12 Dec 2026 (peserta 232→233 saat itu); BUIDL BELUM disubmit, tidak ada submit pada verifikasi ini.
- Deploy testnet TERVERIFIKASI ULANG live hari ini: StellarExpert (crawl 2026-12-13 07:48 UTC) menampilkan contract CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4, tipe WASM, hash 7dce247c…4782b7f9 (cocok WASM lokal), creator GBFC…6BMF, created 2026-12-12 03:08:36 UTC. Horizon testnet API: keenam tx successful=true — upload 6aede94d…b460 (ledger 6204251, 03:08:26Z), deploy 20899e20…f7cc (6204253), init 11b33ac4…cea8 (6204256), contribute 6cb90ab3…8d21 (6204259) + ed608a4d…a780 (6204261, member2), payout 9af3377a…dd90 (6204263, 03:09:26Z). Tidak perlu redeploy.
- `npm test` ulang 13 Dec: 6/6 pass. Video demo lokal ada: demo/arisan-orbit-demo.mp4 (272 KB, 42 dtk per SUBMIT.md); video bersifat opsional menurut syarat yang dikutip aggregator, belum diupload.
- Listing: halaman resmi DoraHacks menolak text-fetch (HTTP 405 pada /hackers dan /rules) sehingga status/count live resmi TIDAK terverifikasi dari subagent ini — wajib dibaca parent di live browser sebelum submit (cron 14 Dec 19:00 WIB / saat window buka). Bukti pendukung segar: Lumen Loop (crawl <1 jam) + HackathonRadar (23 jam) + RiseIn (crawl <1 menit): pre-registration dibuka 10 Dec 16:00 UTC, submissions dibuka 14 Dec 2026 16:00 UTC = 23:00 WIB, deadline 29 Dec 2026 20:00 UTC = 30 Dec 2026 03:00 WIB, pool $10.000 dibayar XLM top-10 ($3.000/$2.000/$1.250/$1.000/$750/5×$400), virtual worldwide, individu/tim 18+, syarat repo publik open-source + deployment testnet/mainnet yang bisa diverifikasi juri (contract ID/tx hash) + run instructions; video opsional. Indonesia tidak terlarang (cek 11 Dec), solo bisa, tanpa fee/deposit/modal. Submission count: belum tampil/terverifikasi (window belum buka; peserta terakhir tercatat 233 pada 12 Dec). Pemenang belum diumumkan (deadline belum lewat; pengumuman selambatnya 20 Jan 2027 per catatan registrasi).
- BLOCKER UTAMA sebelum submit: repo publik BELUM ada — https://github.com/Pras454/arisan-orbit mengembalikan 404 pada 13 Dec ~14:50 WIB, sehingga demo Pages https://pras454.github.io/arisan-orbit/ juga belum live. PAT tidak bisa membuat repo (403, terverifikasi 13 Dec per SUBMIT.md). Langkah parent/browser (bukan langkah personal Bagus): buat repo publik kosong Pras454/arisan-orbit → push 15 file di daftar di atas → enable Pages → verifikasi demo URL → upload video unlisted (opsional) → 14 Dec 23:00 WIB buka halaman resmi DoraHacks, konfirmasi status/deadline/count/field, submit BUIDL dengan field paste-ready di SUBMIT.md + screenshot bukti.
- Risiko payout hanya bila menang: Didit foto ID pemerintah + live selfie + W-8BEN/W-9 + alamat wallet Stellar dalam 14 hari sejak notifikasi — langkah personal Bagus, belum perlu sekarang.

## RE-VERIFIKASI 2026-12-13 ~14:55 WIB (subagent, tanpa submit/modal/personal)
- StellarExpert crawl 2026-12-13 07:48 UTC: contract CAWW367POWQKUUPE247FA56VKCODTPXBU5TQK56IXUAITCFJNFDRPCC4 masih ada di testnet, tipe WASM, hash 7dce247c…4782b7f9 cocok sha256 WASM lokal (8,8K), creator GBFC…6BMF, created 2026-12-12 03:08:36 UTC. Deploy TIDAK perlu diulang; siklus penuh init→contribute×2→payout 20 XLM→round=1 tercatat di README/STATUS di atas.
- npm test ulang: 6/6 pass. Video lokal demo/arisan-orbit-demo.mp4 272K ada, belum upload.
- Listing segar (aggregator, crawl <1–23 jam): pool $10.000 XLM top-10, submissions buka Senin 14 Dec 2026 23:00 WIB, deadline Rabu 30 Dec 2026 03:00 WIB, syarat repo publik + deployment testnet/mainnet terverifikasi juri. Halaman resmi DoraHacks text-fetch 405 — status/count/field resmi WAJIB dibaca parent di live browser sebelum submit; jangan submit dari data aggregator saja.
- BLOCKER tersisa (bukan personal Bagus, tanpa modal): repo https://github.com/Pras454/arisan-orbit masih 404 pada cek ini → demo Pages belum live. PAT tidak bisa create repo. Parent/browser: buat repo publik kosong → push 15 file (daftar di atas, .github/workflows ada lokal) → enable Pages → verifikasi demo → upload video unlisted (opsional) → submit BUIDL setelah 14 Dec 23:00 WIB pakai SUBMIT.md.
- Tidak ada submit, tidak ada dana/modal, tidak ada langkah personal pada verifikasi ini. KYC Didit+selfie+W-8BEN hanya bila menang.

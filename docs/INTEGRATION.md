# Stellar testnet / Soroban integration plan (not executed yet)

Honest state on 2026-12-12: **nothing is deployed.** The authoring workspace has
Node only (`stellar` and `cargo` are not installed). The demo's only live
Stellar interaction is a read-only Horizon testnet ledger fetch.

## Verified network facts (public Stellar docs, checked 2026-12-12)

- Testnet is free to use and does not touch real money; Friendbot funds new
  testnet accounts with 10,000 fake XLM (`https://friendbot.stellar.org`).
- Horizon testnet API: `https://horizon-testnet.stellar.org`
- Soroban RPC testnet: `https://soroban-testnet.stellar.org`
- Testnet/Futurenet are reset periodically — deployed demo state can vanish;
  redeploy before judging if needed.
- Soroban contracts are Rust → WASM. Current docs: Rust 1.84+, target
  `wasm32v1-none`, build with `stellar contract build`, deploy with
  `stellar contract deploy --network testnet`, call with
  `stellar contract invoke`. (Older guides use `wasm32-unknown-unknown`;
  follow the installed CLI's docs and pin `soroban-sdk` to match it.)

Sources:
- https://developers.stellar.org/docs/networks
- https://developers.stellar.org/docs/build/guides/dapps/initialization
- https://legacydocs.stellar.org/docs/tools/cli/agent-cli/guides/build-and-deploy-contracts

## Steps to a real testnet deployment

```bash
# 1. Toolchain (one-time)
rustup target add wasm32v1-none
# install Stellar CLI per developers.stellar.org, then:
stellar --version

# 2. Pin soroban-sdk in contracts/arisan-orbit/Cargo.toml to the CLI's version,
#    add contract unit tests (soroban test Env), then:
cd contracts/arisan-orbit
cargo test
stellar contract build

# 3. Testnet identity (Friendbot-funded, no real money, no KYC)
stellar keys generate --global arisan-deployer --network testnet
stellar keys fund arisan-deployer --network testnet

# 4. Deploy + initialize a demo circle
stellar contract deploy \
  --wasm target/wasm32v1-none/release/arisan_orbit.wasm \
  --source arisan-deployer --network testnet --alias arisan-orbit
# then `stellar contract invoke --id arisan-orbit -- init ...`
# with token = testnet SEP-41 asset, members/order = testnet G-addresses,
# contribution in stroops, deadline_ledger = current ledger + round window.

# 5. Exercise it: contribute from each member identity, payout, verify
#    balances via Horizon; paste contract ID + tx hashes into README.
```

## Frontend wiring after deploy

- Replace the local simulation calls in `index.html` with
  `@stellar/stellar-sdk` contract calls against
  `https://soroban-testnet.stellar.org`, signed by the user's wallet
  (e.g. Freighter). Keep `src/logic.js` for order derivation and display math.
- Never embed a secret key in the frontend. Deployer identity stays in the
  Stellar CLI keystore; members sign their own contributions.

## Risks / open questions

- `soroban-sdk` API drift: `lib.rs` targets the v22-style API; expect small
  fixes when pinning a current version. Budget time for compile-fix cycles.
- Token choice: native XLM needs its SEP-41 wrapper contract address on
  testnet, or use a testnet USDC issuer. Decide at deploy time.
- Deadline semantics: one deadline for the whole circle in v1; per-round
  deadlines are the first upgrade.
- TTL/state archival: extend instance TTL on each call for long-lived circles.

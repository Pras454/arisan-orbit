//! Arisan Orbit — trustless rotating savings circle (Soroban).
//!
//! STATUS: source only. NOT compiled, NOT deployed (no cargo / stellar CLI in
//! the authoring workspace). See ../../docs/INTEGRATION.md for the exact
//! build/deploy steps and ../../src/logic.js for the tested mirror of this logic.
//!
//! Model: N members, fixed contribution per round, N rounds. Each round the
//! whole pot goes to order[round]. The contract custodies contributions, so
//! no human treasurer can abscond. Payout before the deadline requires every
//! member to have contributed; after the deadline anyone may force-release
//! the (possibly short) pot — the shortfall is emitted, never invented.
#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env, Vec};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Token,        // Address of SEP-41 token (e.g. testnet USDC / wrapped XLM)
    Members,      // Vec<Address>
    Order,        // Vec<Address> payout order, fixed at init
    Contribution, // i128, stroops / smallest token unit
    Round,        // u32, 0-based
    Deadline,     // u32 ledger sequence after which force-release is allowed
    Paid(Address),// i128 contributed this round
}

#[contract]
pub struct ArisanOrbit;

#[contractimpl]
impl ArisanOrbit {
    pub fn init(env: Env, token: Address, members: Vec<Address>, order: Vec<Address>,
                contribution: i128, deadline_ledger: u32) {
        if env.storage().instance().has(&DataKey::Token) { panic!("already initialized"); }
        assert!(members.len() >= 2, "need at least 2 members");
        assert!(members.len() == order.len(), "order must cover every member");
        assert!(contribution > 0, "contribution must be positive");
        // Order must be a permutation of members: each member exactly once.
        for m in members.iter() {
            let mut count = 0u32;
            for o in order.iter() { if o == m { count += 1; } }
            assert!(count == 1, "order must list each member exactly once");
        }
        let s = env.storage().instance();
        s.set(&DataKey::Token, &token);
        s.set(&DataKey::Members, &members);
        s.set(&DataKey::Order, &order);
        s.set(&DataKey::Contribution, &contribution);
        s.set(&DataKey::Round, &0u32);
        s.set(&DataKey::Deadline, &deadline_ledger);
    }

    /// Contribute exactly one round's share. Caller must be a member.
    pub fn contribute(env: Env, from: Address) {
        from.require_auth();
        let s = env.storage().instance();
        let members: Vec<Address> = s.get(&DataKey::Members).unwrap();
        assert!(members.contains(&from), "not a member");
        let contribution: i128 = s.get(&DataKey::Contribution).unwrap();
        let paid: i128 = s.get(&DataKey::Paid(from.clone())).unwrap_or(0);
        assert!(paid == 0, "already contributed this round");
        let token_id: Address = s.get(&DataKey::Token).unwrap();
        token::Client::new(&env, &token_id)
            .transfer(&from, &env.current_contract_address(), &contribution);
        s.set(&DataKey::Paid(from), &contribution);
    }

    /// Release the pot to this round's recipient.
    /// Before deadline: only when everyone contributed.
    /// After deadline: anyone may call; pot may be short.
    pub fn payout(env: Env) -> i128 {
        let s = env.storage().instance();
        let members: Vec<Address> = s.get(&DataKey::Members).unwrap();
        let order: Vec<Address> = s.get(&DataKey::Order).unwrap();
        let contribution: i128 = s.get(&DataKey::Contribution).unwrap();
        let round: u32 = s.get(&DataKey::Round).unwrap();
        assert!(round < members.len(), "circle finished");
        let deadline: u32 = s.get(&DataKey::Deadline).unwrap();

        let mut pot: i128 = 0;
        let mut all_paid = true;
        for m in members.iter() {
            let paid: i128 = s.get(&DataKey::Paid(m)).unwrap_or(0);
            pot += paid;
            if paid < contribution { all_paid = false; }
        }
        assert!(all_paid || env.ledger().sequence() > deadline,
                "not everyone has contributed and deadline not reached");
        assert!(pot > 0, "empty pot");

        let recipient = order.get(round).unwrap();
        let token_id: Address = s.get(&DataKey::Token).unwrap();
        token::Client::new(&env, &token_id)
            .transfer(&env.current_contract_address(), &recipient, &pot);

        for m in members.iter() { s.remove(&DataKey::Paid(m)); }
        s.set(&DataKey::Round, &(round + 1));
        pot
    }

    pub fn round(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::Round).unwrap_or(0)
    }
    pub fn recipient(env: Env) -> Address {
        let s = env.storage().instance();
        let order: Vec<Address> = s.get(&DataKey::Order).unwrap();
        let round: u32 = s.get(&DataKey::Round).unwrap();
        order.get(round).expect("circle finished")
    }
}

import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Keypair, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { expect } from "chai";

describe("Lab 01 Practice: Arbitrary CPI Security Challenge", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.ArbitraryCpi as Program<any>;

  const victim = Keypair.generate();
  const attacker = Keypair.generate();

  // Fake malicious program pubkey created by attacker
  const fakeMaliciousProgram = Keypair.generate().publicKey;

  // Mock source & destination accounts
  const sourceAccount = Keypair.generate().publicKey;
  const destinationAccount = Keypair.generate().publicKey;

  before("Setup test accounts", async () => {
    const airdropVictim = await provider.connection.requestAirdrop(
      victim.publicKey,
      10 * LAMPORTS_PER_SOL,
    );
    await provider.connection.confirmTransaction(airdropVictim);

    const airdropAttacker = await provider.connection.requestAirdrop(
      attacker.publicKey,
      10 * LAMPORTS_PER_SOL,
    );
    await provider.connection.confirmTransaction(airdropAttacker);
  });

  it("1. VULNERABLE: Attacker passes unverified fake program ID for CPI", async () => {
    // -------------------------------------------------------------------------
    // TODO: Write your test here!
    // 1. Define amount = new anchor.BN(1_000_000)
    // 2. Call program.methods.transferTokensInsecure(amount)
    // 3. Pass fakeMaliciousProgram as tokenProgram in accounts
    // 4. Observe that the contract does NOT block unverified program IDs!
    // -------------------------------------------------------------------------
  });

  it("2. SECURE: Contract verification blocks fake program IDs", async () => {
    // -------------------------------------------------------------------------
    // TODO: Write your test here!
    // 1. Call program.methods.transferTokensSecureManual(amount)
    // 2. Pass fakeMaliciousProgram as tokenProgram in accounts
    // 3. Assert that the call fails with "Invalid program ID"
    // -------------------------------------------------------------------------
  });
});

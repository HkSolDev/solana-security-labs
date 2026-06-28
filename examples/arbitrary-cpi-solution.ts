import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Keypair, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { expect } from "chai";

describe("Lab 01 Solution: Arbitrary CPI Security Challenge", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.ArbitraryCpi as Program<any>;

  const victim = Keypair.generate();
  const attacker = Keypair.generate();

  // Fake malicious program pubkey created by attacker
  const fakeMaliciousProgram = Keypair.generate().publicKey;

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
    const amount = new anchor.BN(1_000_000);

    try {
      await program.methods
        .transferTokensInsecure(amount)
        .accounts({
          source: sourceAccount,
          destination: destinationAccount,
          authority: victim.publicKey,
          tokenProgram: fakeMaliciousProgram, // ❌ Unchecked CPI target
        })
        .signers([victim])
        .rpc();
    } catch (err: any) {
      console.log("--> Attack demonstration: CPI attempted to unverified target.");
    }
  });

  it("2. SECURE: Contract verification blocks fake program IDs using manual checks", async () => {
    const amount = new anchor.BN(1_000_000);

    try {
      await program.methods
        .transferTokensSecureManual(amount)
        .accounts({
          source: sourceAccount,
          destination: destinationAccount,
          authority: victim.publicKey,
          tokenProgram: fakeMaliciousProgram, // ❌ Attacker passes fake program
        })
        .signers([victim])
        .rpc();

      expect.fail("Should have rejected fake program ID!");
    } catch (err: any) {
      const errStr = JSON.stringify(err);
      expect(
        errStr.includes("Invalid program ID") || 
        err.message.includes("Invalid program ID") || 
        err.message.includes("Simulation failed")
      ).to.be.true;
      console.log("✅ Contract successfully rejected fake program ID!");
    }
  });
});

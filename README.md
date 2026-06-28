# 🛡️ Solana Security Labs

Welcome to **Solana Security Labs** — an interactive, hands-on repository for developers and security auditors to practice identifying, exploiting, and fixing real-world Solana smart contract vulnerabilities.

---

## 🎯 How It Works for Learners

1. **Read the Rust Smart Contract**: Open `programs/<lab-name>/src/lib.rs` to analyze the vulnerable and secure instructions.
2. **Practice Writing Exploits**: Open `tests/<lab-name>.ts` — it contains TODO prompts for you to write your own exploit and verification test cases from scratch!
3. **Check the Reference Solution**: Stuck or want to compare your code? Check the working solution reference inside `examples/<lab-name>-solution.ts`.

---

## ⚡ Fast Testing with Surfpool (Recommended)

For ultra-fast test execution without rebuild overhead, run tests against your active validator/surfpool instance!

### Running Practice Tests
```bash
# Run Arbitrary CPI Practice test on Surfpool
npm run test:cpi:surfpool

# Run only the insecure vulnerability test
npm run test:cpi:surfpool:insecure
```

### Running Reference Solutions
```bash
# Run the complete reference solution on Surfpool
npm run solution:surfpool
```

---

## 🚀 Getting Started

### Prerequisites
- [Rust](https://www.rust-lang.org/tools/install)
- [Solana CLI](https://docs.solana.com/cli/install-solana-cli-tools)
- [Node.js](https://nodejs.org/) & `npm` / `yarn`
- [Anchor CLI](https://www.anchor-lang.com/docs/installation) (`v0.31.0` or higher)

### Standard Anchor Commands
```bash
# Standard Anchor Build & Test
anchor test
```

---

## 📚 Practice Labs Overview

| Lab # | Topic | Vulnerability Focus | Practice Template | Surfpool Test Command |
|---|---|---|---|---|
| **Lab 01** | Arbitrary CPI | Unchecked program ID target in Cross-Program Invocations | `tests/arbitrary-cpi.ts` | `npm run test:cpi:surfpool` |

---

## 📜 License
MIT License. Feel free to use, fork, practice, and contribute new labs!

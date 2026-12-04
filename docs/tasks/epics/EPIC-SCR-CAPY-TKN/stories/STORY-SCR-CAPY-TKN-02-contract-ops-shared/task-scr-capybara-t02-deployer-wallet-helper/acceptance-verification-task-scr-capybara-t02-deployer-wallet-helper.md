# Acceptance verification — task-scr-capybara-t02-deployer-wallet-helper

- **Result:** PASS
- **Date:** 2026-10-13T12:19:50Z

`getDeployerWallet` builds `ethers.Wallet(normalizePrivateKey(DEPLOYER_PRIVATE_KEY), router.provider)`. A key without `0x` matches `DEPLOYER_ADDRESS`. A wrong address throws `DEPLOYER_ADDRESS mismatch`. Provider is the router provider created from `CAPY_RPC_URL`.

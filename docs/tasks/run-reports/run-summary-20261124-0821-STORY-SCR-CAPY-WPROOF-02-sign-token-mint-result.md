# Run summary — STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result

- **Date:** 2026-11-24T08:21:45Z
- **Package:** pkg-000074-20261124-capy-wproof-02-sign-token-mint-result
- **Phase:** P3 Execute
- **Gate:** PASS
- **npm test:** 474 passing
- **Skill:** javascript-pro
- **Key paths:**
  - `capybara/host/signTokenStore.js` (challenge index · writeOkByChallengeId · fail inject)
  - `capybara/host/signHttp.js` (`POST /sign/mint` · parsePublicBaseUrl)
  - `capybara/host/authHttp.js` (verify → writeOk hook)
  - `capybara/host/server.js` (share signTokens)
  - `capybara/tests/unit/host-sign-mint-result.test.js`
- **Claims from code:** mint 503/401; HTML fail-closed after consume; /result ok precedence; write-fail pending→404
- **Next:** Await OP P4 (not started) · no P8

# HANDOFF — nl-hypotheek-max

- **Status**: `PUBLISHED_UPGRADED` (`v003`, pushed to `origin/main` — https://github.com/peterkuo/nl-hypotheek-max)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All **8/8 gates PASS** via `run-all-gates.mjs nl-hypotheek-max` (0 errors, 0 warnings, 34 independent hand-calculated Oracles, 7 R230 probes, CDP desktop/mobile/print `validMetrics: true`, `overflow: false`)
- **Independent Jury 2.2 Audit**: **PASS — 99/100 (Round 1, 0 P0, 0 P1, 2 P2)**

## T1-URGENT #35 Statutory Fixes (`v003`)
- Rebuilt on `calculator-kit v1.2` single-source-of-truth (`tools/calculator-kit/descriptor.json` -> `calc-descriptor.js` + compiled `calc.js`).
- Added `propertyValueEur` and `loanAmountEur` with exact integer-cent (`HALF_UP`, 2dp) math.
- Enforced 2026 statutory `100%` / `106%` LTV cap (Case 5: `€400,000` -> `€400,000` / `€424,000`).
- Enforced 2026 NHG dual guard (`propertyValueEur <= €470,000` AND `loanAmountEur <= €470,000` / `€498,200` with EBV) and exact 2dp `0.4%` *borgtochtprovisie* (Case 1: `€1,880.00`, Case 2: ineligible, Case 3: `€1,992.80`).
- Preserved all 2026 TRHK energy-label extra borrowing bonuses (`E-G €0` to `A++++ EPG €40,000`, Case 4).

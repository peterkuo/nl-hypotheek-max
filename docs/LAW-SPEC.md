# LAW-SPEC: Netherlands 2026 Mortgage NHG Limit (€470k) & Energy Label Bonus (`nl-hypotheek-max`)

## 1. Metadata & Effective Window
- **App Slug**: `nl-hypotheek-max`
- **Jurisdiction**: Netherlands (NL — Rijksoverheid / Nibud / NHG)
- **Statute / Scheme**: Tijdelijke regeling hypothecair krediet (TRHK 2026) & NHG — 2026 NHG Cap €470,000 (€498,200 With 6% Energy Saving), 0.4% NHG Fee, 100% LTV Cap (106% With EBV), & 2026 Energy-Label Extra Borrowing (€0–€40,000)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Nationale Hypotheek Garantie (NHG.nl) | NHG-grens 2026 (€470.000 standaard / €498.200 met energiebesparende voorzieningen; 0,4% borgtochtprovisie) | https://www.nhg.nl/consument/wat-is-nhg/voorwaarden-en-normen/ |
| S2 | Rijksoverheid / Volkshuisvesting Nederland | Hypotheeknormen 2026 — Extra leenruimte per energielabel (E-G €0; C-D €5k; A-B €10k; A+/A++ €20k; A+++ €25k; A++++ €30k; A++++ EPG €40k) & 100%/106% LTV | https://www.rijksoverheid.nl/onderwerpen/huis-kopen/vraag-en-antwoord/hoeveel-hypotheek-kan-ik-krijgen |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `propertyValueEur` | number | `> 0` | `400000` | Market/appraisal value (*woningwaarde*) in EUR. |
| `withEnergyMeasures` | boolean | `true` \| `false` | `false` | `true` raises LTV cap from `100%` to `106%` and NHG cap from `€470,000` to `€498,200`. |
| `energyLabel` | enum | `EFG` \| `CD` \| `AB` \| `A+A++` \| `A+++` \| `A++++` \| `A++++_EPG` | `AB` | Determines 2026 statutory extra borrowing room on top of Nibud income limit. |
| `loanAmountEur` | number | `>= 0` | `400000` | Requested mortgage amount for NHG eligibility and `0.4%` fee calculation. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **2026 NHG Ceilings**: Standard **`€470,000`**; with energy-saving measures (`+6%`): **`€498,200`**.
2. **NHG One-Time Fee (*borgtochtprovisie*)**: **`0.4%`** (`0.004`) of mortgage amount (tax-deductible).
3. **LTV Cap**: **`100%`** of property value (`106%` if the extra `6%` is spent strictly on energy-saving measures).
4. **2026 Energy-Label Purchase Bonus**: `E/F/G`: `€0`, `C/D`: `€5,000`, `A/B`: `€10,000`, `A+/A++`: `€20,000`, `A+++`: **`€25,000`** (down from €30k in 2025), `A++++`: **`€30,000`** (down from €40k in 2025), `A++++ with 10y EPG`: **`€40,000`** (down from €50k in 2025).

### 3.3 Exact Calculation Algorithm
```text
nhgLimitEur = withEnergyMeasures ? 498200 : 470000
maxLtvEur = round2(propertyValueEur * (withEnergyMeasures ? 1.06 : 1.00))
nhgEligible = (loanAmountEur <= nhgLimitEur) and (propertyValueEur <= 470000)
nhgFeeEur = nhgEligible ? round2(loanAmountEur * 0.004) : 0
labelBonusEur = { EFG:0, CD:5000, AB:10000, 'A+A++':20000, 'A+++':25000, 'A++++':30000, 'A++++_EPG':40000 }[energyLabel]
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Standard purchase €470,000 exact -> NHG eligible, 0.4% fee = €1,880.00)**: `propertyValueEur=470000, loanAmountEur=470000, withEnergyMeasures=false, nhgEligible=true, nhgFeeEur=1880` (S1).
2. **Case 2 (Standard purchase €475,000 -> exceeds 2026 €470,000 NHG cap -> ineligible)**: `propertyValueEur=475000, loanAmountEur=475000, withEnergyMeasures=false, nhgEligible=false, nhgFeeEur=0` (S1).
3. **Case 3 (Purchase €470,000 + 6% energy measures = €498,200 -> NHG eligible, 0.4% fee = €1,992.80)**: `propertyValueEur=470000, loanAmountEur=498200, withEnergyMeasures=true, nhgEligible=true, nhgFeeEur=1992.8` (S1).
4. **Case 4 (2026 Energy label A+++ -> €25,000 extra borrowing; A++++ -> €30,000; A++++_EPG -> €40,000)**: `energyLabel=A+++, labelBonusEur=25000` (S2).
5. **Case 5 (Property value €400,000 -> 100% LTV = €400,000; 106% LTV with EBV = €424,000)**: `propertyValueEur=400000, maxLtv100=400000, maxLtv106=424000` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `HIGH`): `calc.js` (`NHG_RULES[2026]`, `ENERGY_LABELS`) has exact 2026 NHG ceilings (`€470,000` / `€498,200`), `0.4%` fee, and 2026 energy-label bonuses (Case 4 matches), but models an income-only Nibud estimator that lacks `propertyValueEur`, `loanAmountEur`, `100%/106%` LTV cap (Case 5), and `propertyValueEur <= 470000` NHG guard (Cases 1–3), and rounds `nhgFee` to whole EUR (`€1,993` vs `€1,992.80` in Case 3).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Netherlands 2026 Mortgage rules (NHG €470,000/€498,200, 0.4% fee, 100%/106% LTV, 2026 energy-label extra borrowing €0-€40k) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B10 NL | `implementation-bug` | MISMATCH (HIGH): calc.js has 2026 NHG/energy-label constants (Case 4 matches), but omits propertyValueEur, 100%/106% LTV cap (Case 5), and propertyValueEur <= 470000 NHG guard (Cases 1-3). | S1, S2 |

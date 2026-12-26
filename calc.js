'use strict';

// Dutch Nibud maximum mortgage & NHG calculation engine (2025 & 2026 rules).
// All monetary values are in EUR internally.

const RULE_YEARS = [2025, 2026];

const NHG_RULES = Object.freeze({
  2025: { baseCeiling: 450000, ebvCeiling: 477000, feeRate: 0.004 },
  2026: { baseCeiling: 470000, ebvCeiling: 498200, feeRate: 0.004 }
});

const SINGLE_BONUS_MIN_INCOME = 28000;
const SINGLE_BONUS_EUR = 17000;

// Extra borrowing room by Energielabel (Tijdelijke regeling hypothecair krediet).
const ENERGY_LABELS = Object.freeze([
  { code: 'EFG', label: 'E / F / G', bonus2025: 0, bonus2026: 0, ebv2025: 20000, ebv2026: 20000 },
  { code: 'CD', label: 'C / D', bonus2025: 5000, bonus2026: 5000, ebv2025: 15000, ebv2026: 15000 },
  { code: 'AB', label: 'A / B', bonus2025: 10000, bonus2026: 10000, ebv2025: 10000, ebv2026: 10000 },
  { code: 'A12', label: 'A+ / A++', bonus2025: 20000, bonus2026: 20000, ebv2025: 10000, ebv2026: 10000 },
  { code: 'A3', label: 'A+++', bonus2025: 30000, bonus2026: 25000, ebv2025: 10000, ebv2026: 0 },
  { code: 'A4', label: 'A++++', bonus2025: 40000, bonus2026: 30000, ebv2025: 0, ebv2026: 0 },
  { code: 'A4G', label: 'A++++ EPG', bonus2025: 50000, bonus2026: 40000, ebv2025: 0, ebv2026: 0 }
]);

// Calibrated Nibud woonquote (%) anchor table: rows by gross annual income, columns by toetsrente (%).
const RATE_ANCHORS = [2.0, 3.0, 3.5, 4.0, 4.5, 5.0, 6.0];
const INCOME_ANCHORS = [20000, 28000, 35000, 45000, 55000, 65000, 80000, 100000, 125000, 160000];
const WOONQUOTE_2026 = [
  // 2.0%, 3.0%, 3.5%, 4.0%, 4.5%, 5.0%, 6.0%
  [12.5, 13.5, 14.0, 14.5, 15.0, 15.5, 16.5], // 20k
  [16.0, 17.0, 17.5, 18.0, 18.5, 19.0, 19.8], // 28k
  [18.2, 19.2, 19.8, 20.4, 21.0, 21.5, 22.4], // 35k
  [19.5, 20.5, 21.0, 21.6, 22.2, 22.8, 23.6], // 45k
  [20.2, 21.2, 21.7, 22.3, 22.9, 23.5, 24.4], // 55k
  [21.4, 22.5, 23.1, 23.8, 24.4, 25.0, 26.0], // 65k
  [22.6, 23.8, 24.4, 25.2, 26.0, 26.8, 27.9], // 80k
  [23.5, 24.8, 25.4, 26.2, 27.0, 27.8, 29.0], // 100k
  [24.5, 25.8, 26.5, 27.3, 28.2, 29.0, 30.2], // 125k
  [25.5, 26.8, 27.5, 28.4, 29.2, 30.0, 31.2]  // 160k+
];

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const ruleYear = Number(input.ruleYear) === 2025 ? 2025 : 2026;
  const income1 = Math.round(clampNumber(input.income1, 0, 500000, 58000));
  const income2 = Math.round(clampNumber(input.income2, 0, 500000, 32000));
  const interestRate = Math.round(clampNumber(input.interestRate, 1.5, 8.0, 3.8) * 10) / 10;
  const duoMonthly = Math.round(clampNumber(input.duoMonthly, 0, 2000, 0));
  const validLabel = ENERGY_LABELS.some(e => e.code === input.energyLabel);
  const energyLabel = validLabel ? input.energyLabel : 'AB';
  const includeEbv = Boolean(input.includeEbv);
  return { ruleYear, income1, income2, interestRate, duoMonthly, energyLabel, includeEbv };
}

// 30-year annuity monthly payment per 1 EUR of mortgage principal.
function annuityMonthlyFactor(ratePct) {
  const r = ratePct / 100 / 12;
  const n = 360;
  if (r <= 0) return 1 / n;
  return r / (1 - Math.pow(1 + r, -n));
}

// Nibud DUO student loan monthly weighting factor (wegingsfactor) based on mortgage rate.
function duoWeightingFactor(ratePct) {
  if (ratePct < 2.0) return 1.05;
  if (ratePct < 2.5) return 1.10;
  if (ratePct < 3.0) return 1.15;
  if (ratePct < 4.0) return 1.20;
  if (ratePct < 4.5) return 1.25;
  if (ratePct < 5.5) return 1.30;
  if (ratePct < 6.0) return 1.35;
  return 1.40;
}

function interpolateWoonquote(income, ratePct, ruleYear) {
  if (income <= 0) return 0;
  const clampedIncome = Math.min(INCOME_ANCHORS[INCOME_ANCHORS.length - 1], Math.max(INCOME_ANCHORS[0], income));
  const clampedRate = Math.min(RATE_ANCHORS[RATE_ANCHORS.length - 1], Math.max(RATE_ANCHORS[0], ratePct));

  let iIdx = 0;
  while (iIdx < INCOME_ANCHORS.length - 2 && clampedIncome > INCOME_ANCHORS[iIdx + 1]) iIdx++;
  let rIdx = 0;
  while (rIdx < RATE_ANCHORS.length - 2 && clampedRate > RATE_ANCHORS[rIdx + 1]) rIdx++;

  const i0 = INCOME_ANCHORS[iIdx], i1 = INCOME_ANCHORS[iIdx + 1];
  const r0 = RATE_ANCHORS[rIdx], r1 = RATE_ANCHORS[rIdx + 1];
  const ti = i1 === i0 ? 0 : (clampedIncome - i0) / (i1 - i0);
  const tr = r1 === r0 ? 0 : (clampedRate - r0) / (r1 - r0);

  const q00 = WOONQUOTE_2026[iIdx][rIdx];
  const q10 = WOONQUOTE_2026[iIdx + 1][rIdx];
  const q01 = WOONQUOTE_2026[iIdx][rIdx + 1];
  const q11 = WOONQUOTE_2026[iIdx + 1][rIdx + 1];

  const q0 = q00 + (q10 - q00) * ti;
  const q1 = q01 + (q11 - q01) * ti;
  let quote = q0 + (q1 - q0) * tr;

  // 2025 tables had ~0.35% higher nominal quote & rounded to 0.5%; 2026 rounds to 0.1%.
  if (ruleYear === 2025) {
    quote = Math.round((quote + 0.35) * 2) / 2;
  } else {
    quote = Math.round(quote * 10) / 10;
  }
  return quote / 100;
}

function getEnergyMeta(code, ruleYear) {
  const entry = ENERGY_LABELS.find(e => e.code === code) || ENERGY_LABELS[2];
  return {
    code: entry.code,
    label: entry.label,
    bonus: ruleYear === 2025 ? entry.bonus2025 : entry.bonus2026,
    ebvExtra: ruleYear === 2025 ? entry.ebv2025 : entry.ebv2026
  };
}

function computeMortgage(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const { ruleYear, income1, income2, interestRate, duoMonthly, energyLabel, includeEbv } = config;
  const combinedIncome = income1 + income2;
  const isDual = income1 > 0 && income2 > 0;
  const isSingle = !isDual && combinedIncome > 0;

  const annFactor = annuityMonthlyFactor(interestRate);
  const woonquote = combinedIncome >= 15000 ? interpolateWoonquote(combinedIncome, interestRate, ruleYear) : 0;
  const maxGrossMonthly = (combinedIncome * woonquote) / 12;

  const baseIncomeMortgage = combinedIncome >= 15000
    ? Math.max(0, Math.round(maxGrossMonthly / annFactor))
    : 0;

  // Single buyer bonus (+€17k when single and gross income >= €28,000)
  const singleBonus = (isSingle && combinedIncome >= SINGLE_BONUS_MIN_INCOME && baseIncomeMortgage > 0)
    ? SINGLE_BONUS_EUR
    : 0;

  // Energy label purchase bonus
  const energyMeta = getEnergyMeta(energyLabel, ruleYear);
  const energyBonus = baseIncomeMortgage > 0 ? energyMeta.bonus : 0;
  const ebvBudgetBonus = (includeEbv && baseIncomeMortgage > 0) ? energyMeta.ebvExtra : 0;

  // DUO student loan impact (monthly payment * Nibud weighting factor)
  const duoFactor = duoWeightingFactor(interestRate);
  const duoWeightedMonthly = duoMonthly * duoFactor;
  const duoImpact = (duoMonthly > 0 && baseIncomeMortgage > 0)
    ? Math.round(duoWeightedMonthly / annFactor)
    : 0;

  const grossBeforeDuo = baseIncomeMortgage + singleBonus + energyBonus + ebvBudgetBonus;
  const maxMortgage = Math.max(0, grossBeforeDuo - duoImpact);
  const estMonthlyGross = Math.round(maxMortgage * annFactor);

  // NHG evaluation
  const nhgRule = NHG_RULES[ruleYear];
  const effectiveNhgCeiling = includeEbv ? nhgRule.ebvCeiling : nhgRule.baseCeiling;
  let nhgStatus = 'eligible';
  if (maxMortgage === 0) {
    nhgStatus = 'none';
  } else if (maxMortgage <= nhgRule.baseCeiling) {
    nhgStatus = 'eligible';
  } else if (maxMortgage <= nhgRule.ebvCeiling) {
    nhgStatus = includeEbv ? 'ebv' : 'near';
  } else {
    nhgStatus = 'over';
  }

  const nhgHeadroom = effectiveNhgCeiling - maxMortgage;
  const nhgFee = (nhgStatus === 'eligible' || nhgStatus === 'ebv')
    ? Math.round(maxMortgage * nhgRule.feeRate)
    : 0;

  const incomeMultiple = combinedIncome > 0 ? (maxMortgage / combinedIncome) : 0;

  return {
    config,
    combinedIncome,
    isDual,
    isSingle,
    woonquotePct: Math.round(woonquote * 1000) / 10,
    baseIncomeMortgage,
    singleBonus,
    energyBonus,
    ebvBudgetBonus,
    energyMeta,
    duoFactor,
    duoWeightedMonthly: Math.round(duoWeightedMonthly),
    duoImpact,
    grossBeforeDuo,
    maxMortgage,
    estMonthlyGross,
    incomeMultiple,
    nhgRule,
    effectiveNhgCeiling,
    nhgStatus,
    nhgHeadroom,
    nhgFee
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    RULE_YEARS,
    NHG_RULES,
    ENERGY_LABELS,
    SINGLE_BONUS_EUR,
    SINGLE_BONUS_MIN_INCOME,
    normalizeConfig,
    annuityMonthlyFactor,
    duoWeightingFactor,
    interpolateWoonquote,
    getEnergyMeta,
    computeMortgage
  };
}

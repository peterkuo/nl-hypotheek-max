import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="nl"[^>]*\bdata-region="NL"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msMaxLtvVal"/);
  assert.match(html, /id="msNhgFeeVal"/);
  assert.match(html, /id="msLabelBonusVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual nl + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const nlKeys = Object.keys(messages.nl).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, nlKeys);
  assert.deepStrictEqual(zhKeys, nlKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.nl[field], `Missing nl.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.nl[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: 2026 NHG ceilings (€470k/€498.2k), 0.4% exact 2dp fee, 100%/106% LTV & property <= €470k guard', () => {
  // Case 1: Exact €470,000 standard purchase -> NHG eligible, 0.4% fee = €1,880.00
  const c1 = calc.computeNlHypotheekMax({
    propertyValueEur: '470000.00',
    loanAmountEur: '470000.00',
    withEnergyMeasures: 'false',
    energyLabel: 'AB'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(c1.ok, true);
  assert.equal(c1.nhgEligible, true);
  assert.equal(c1.nhgFeeEur, 188000);

  // Case 2: €475,000 -> exceeds €470,000 NHG cap -> ineligible
  const c2 = calc.computeNlHypotheekMax({
    propertyValueEur: '475000.00',
    loanAmountEur: '475000.00',
    withEnergyMeasures: 'false',
    energyLabel: 'AB'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(c2.ok, true);
  assert.equal(c2.nhgEligible, false);
  assert.equal(c2.nhgFeeEur, 0);

  // Case 3: €470k + 6% EBV = €498,200 -> NHG eligible, exact 2dp fee €1,992.80 (not €1,993!)
  const c3 = calc.computeNlHypotheekMax({
    propertyValueEur: '470000.00',
    loanAmountEur: '498200.00',
    withEnergyMeasures: 'true',
    energyLabel: 'AB'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(c3.ok, true);
  assert.equal(c3.nhgLimitEur, 49820000);
  assert.equal(c3.maxLtvEur, 49820000);
  assert.equal(c3.nhgEligible, true);
  assert.equal(c3.nhgFeeEur, 199280);

  // Case 4: 2026 energy-label bonuses A+++ €25k, A++++ €30k, A++++_EPG €40k
  assert.equal(calc.computeNlHypotheekMax({ ...BASE_DEFAULTS, energyLabel: 'A+++' }).labelBonusEur, 2500000);
  assert.equal(calc.computeNlHypotheekMax({ ...BASE_DEFAULTS, energyLabel: 'A++++' }).labelBonusEur, 3000000);
  assert.equal(calc.computeNlHypotheekMax({ ...BASE_DEFAULTS, energyLabel: 'A++++_EPG' }).labelBonusEur, 4000000);

  // Case 5: €400k property -> 100% LTV = €400k; 106% LTV with EBV = €424k
  assert.equal(calc.computeNlHypotheekMax({ ...BASE_DEFAULTS, withEnergyMeasures: 'false' }).maxLtvEur, 40000000);
  assert.equal(calc.computeNlHypotheekMax({ ...BASE_DEFAULTS, withEnergyMeasures: 'true' }).maxLtvEur, 42400000);

  // Property > €470k disqualifies NHG even if loan <= €470k
  const propGuard = calc.computeNlHypotheekMax({
    propertyValueEur: '470000.01',
    loanAmountEur: '400000.00',
    withEnergyMeasures: 'false',
    energyLabel: 'AB'
  });
  assert.equal(propGuard.nhgEligible, false);
  assert.equal(propGuard.nhgFeeEur, 0);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNlHypotheekMax AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNlHypotheekMax(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3dp EUR, zero property, and bad enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, propertyValueEur: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyValueEur: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyValueEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyValueEur: '400,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyValueEur: '400000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyValueEur: '10000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, loanAmountEur: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, loanAmountEur: '400,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, loanAmountEur: '400000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, loanAmountEur: '10600000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, withEnergyMeasures: 'yes' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, energyLabel: 'A' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNlHypotheekMax(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nl-hypotheek-max', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nl-hypotheek-max/');
  assert.equal(shell.getCleanShareUrl('nl-hypotheek-max', { protocol: 'https:', origin: 'https://example.test', pathname: '/nl-hypotheek-max/' }), 'https://example.test/nl-hypotheek-max/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, propertyValueEur: '0' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeNlHypotheekMax(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});

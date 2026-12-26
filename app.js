'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nl-hypotheek-max.language';
const stateKey = 'nl-hypotheek-max.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  ruleYear: 2026,
  income1: 58000,
  income2: 32000,
  interestRate: 3.8,
  duoMonthly: 0,
  energyLabel: 'AB',
  includeEbv: false
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  const locale = currentLang() === 'nl' ? 'nl-NL' : 'en-US';
  return '€' + Math.round(amount).toLocaleString(locale);
}

function formatNum(amount) {
  const locale = currentLang() === 'nl' ? 'nl-NL' : 'en-US';
  return Math.round(amount).toLocaleString(locale);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nl-hypotheek-max', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(res) {
  const svg = el('mortgageSvg');
  if (!svg) return;
  const t = messages[currentLang()];
  const W = 640;
  const H = 168;
  const pad = { top: 30, right: 24, bottom: 26, left: 86 };
  const plotW = W - pad.left - pad.right;

  const maxAxis = Math.max(
    600000,
    Math.ceil(Math.max(res.grossBeforeDuo, res.nhgRule.ebvCeiling, res.maxMortgage) / 100000) * 100000
  );
  const xOf = val => pad.left + (Math.max(0, Math.min(maxAxis, val)) / maxAxis) * plotW;

  const nodes = [];
  const step = maxAxis <= 700000 ? 100000 : 200000;

  // Vertical gridlines & axis ticks
  for (let v = 0; v <= maxAxis; v += step) {
    const x = xOf(v);
    nodes.push(svgEl('line', {
      x1: x, y1: pad.top, x2: x, y2: H - pad.bottom,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, v === 0 ? '€0' : '€' + Math.round(v / 1000) + 'k'));
  }

  // Bar 1: Before DUO (Income base + Extras)
  const y1 = 44;
  const barH = 30;
  nodes.push(svgEl('text', {
    x: pad.left - 8, y: y1 + 19, 'text-anchor': 'end', fill: '#5b665e', 'font-size': 11.5, 'font-weight': 600
  }, t.svgIncomeLine));

  const baseW = Math.max(0, xOf(res.baseIncomeMortgage) - pad.left);
  if (baseW > 0) {
    nodes.push(svgEl('rect', {
      x: pad.left, y: y1, width: baseW, height: barH, rx: 4, fill: '#2f5746'
    }));
  }
  const bonusTotal = res.singleBonus + res.energyBonus + res.ebvBudgetBonus;
  const bonusW = Math.max(0, xOf(res.baseIncomeMortgage + bonusTotal) - xOf(res.baseIncomeMortgage));
  if (bonusW > 0) {
    nodes.push(svgEl('rect', {
      x: xOf(res.baseIncomeMortgage), y: y1, width: bonusW, height: barH, rx: 4, fill: '#6b9a81'
    }));
  }

  // Bar 2: Net max loan + DUO impact segment
  const y2 = 96;
  nodes.push(svgEl('text', {
    x: pad.left - 8, y: y2 + 19, 'text-anchor': 'end', fill: '#252f28', 'font-size': 11.5, 'font-weight': 700
  }, t.svgNetLine));

  const netW = Math.max(0, xOf(res.maxMortgage) - pad.left);
  if (netW > 0) {
    const netColor = res.nhgStatus === 'over' ? '#9a5b13' : '#2f5746';
    nodes.push(svgEl('rect', {
      x: pad.left, y: y2, width: netW, height: barH, rx: 4, fill: netColor
    }));
  }
  if (res.duoImpact > 0 && res.grossBeforeDuo > res.maxMortgage) {
    const duoStart = xOf(res.maxMortgage);
    const duoEnd = xOf(res.grossBeforeDuo);
    nodes.push(svgEl('rect', {
      x: duoStart, y: y2, width: Math.max(2, duoEnd - duoStart), height: barH, rx: 4,
      fill: '#a63429', 'fill-opacity': 0.22, stroke: '#a63429', 'stroke-width': 1, 'stroke-dasharray': '3 2'
    }));
  }

  // NHG Base Ceiling marker
  const nhgX = xOf(res.nhgRule.baseCeiling);
  nodes.push(svgEl('line', {
    x1: nhgX, y1: pad.top - 6, x2: nhgX, y2: H - pad.bottom,
    stroke: '#9a5b13', 'stroke-width': 2, 'stroke-dasharray': '4 3'
  }));
  nodes.push(svgEl('text', {
    x: nhgX - 4, y: 18, 'text-anchor': 'end', fill: '#9a5b13', 'font-size': 11, 'font-weight': 700
  }, t.svgNhgTag.replace('{k}', String(Math.round(res.nhgRule.baseCeiling / 1000)))));

  // NHG + EBV Ceiling marker (when EBV toggle active)
  if (res.config.includeEbv) {
    const ebvX = xOf(res.nhgRule.ebvCeiling);
    nodes.push(svgEl('line', {
      x1: ebvX, y1: pad.top - 6, x2: ebvX, y2: H - pad.bottom,
      stroke: '#2f5746', 'stroke-width': 1.5, 'stroke-dasharray': '2 3'
    }));
    nodes.push(svgEl('text', {
      x: ebvX + 4, y: 18, 'text-anchor': 'start', fill: '#2f5746', 'font-size': 10.5, 'font-weight': 600
    }, t.svgEbvTag.replace('{k}', (res.nhgRule.ebvCeiling / 1000).toFixed(1).replace('.0', ''))));
  }

  svg.replaceChildren(...nodes);
}

function nhgStatusText(res, t) {
  if (res.nhgStatus === 'eligible') return t.nhgStatusEligible;
  if (res.nhgStatus === 'ebv') return t.nhgStatusEbv;
  if (res.nhgStatus === 'near') return t.nhgStatusNear;
  if (res.nhgStatus === 'over') return t.nhgStatusOver;
  return t.nhgStatusNone;
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = computeMortgage(state);
  state = res.config;

  // Hero Card
  const pill = el('nhgPill');
  pill.dataset.status = res.nhgStatus === 'ebv' ? 'eligible' : res.nhgStatus;
  pill.textContent = nhgStatusText(res, t);

  el('maxMortgageValue').textContent = formatEur(res.maxMortgage);
  el('grossMultiple').textContent = res.combinedIncome > 0
    ? t.multipleUnit.replace('{x}', res.incomeMultiple.toFixed(2))
    : t.zeroIncomeHint;

  if (res.nhgStatus === 'none') {
    el('nhgDetailLabel').textContent = t.nhgPrompt.replace('{ceil}', formatNum(res.nhgRule.baseCeiling));
    el('nhgDetailValue').textContent = '€0';
  } else if (res.nhgStatus === 'eligible' || res.nhgStatus === 'ebv') {
    el('nhgDetailLabel').textContent = t.nhgHeadroom
      .replace('{amt}', formatEur(res.nhgHeadroom))
      .replace('{ceil}', formatNum(res.effectiveNhgCeiling))
      .replace('{fee}', formatNum(res.nhgFee));
    el('nhgDetailValue').textContent = '+' + formatEur(res.nhgHeadroom);
  } else if (res.nhgStatus === 'near') {
    el('nhgDetailLabel').textContent = t.nhgEbvRange
      .replace('{ebv}', formatNum(res.nhgRule.ebvCeiling))
      .replace('{ceil}', formatNum(res.nhgRule.baseCeiling))
      .replace('{over}', formatNum(res.maxMortgage - res.nhgRule.baseCeiling));
    el('nhgDetailValue').textContent = '−' + formatEur(res.maxMortgage - res.nhgRule.baseCeiling);
  } else {
    const over = res.maxMortgage - res.effectiveNhgCeiling;
    el('nhgDetailLabel').textContent = t.nhgOverBy
      .replace('{ceil}', formatNum(res.effectiveNhgCeiling))
      .replace('{over}', formatNum(over));
    el('nhgDetailValue').textContent = '−' + formatEur(over);
  }

  // Household badge text
  if (res.combinedIncome === 0) {
    el('householdNote').textContent = t.householdEmpty;
  } else if (res.isDual) {
    el('householdNote').textContent = t.householdDual;
  } else if (res.combinedIncome >= SINGLE_BONUS_MIN_INCOME) {
    el('householdNote').textContent = t.householdSingle;
  } else {
    el('householdNote').textContent = t.householdSingleLow;
  }

  // Year & Rate presets active state
  for (const btn of document.querySelectorAll('[data-year]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.year) === state.ruleYear));
  }
  for (const btn of document.querySelectorAll('[data-rate]')) {
    btn.setAttribute('aria-pressed', String(Math.abs(Number(btn.dataset.rate) - state.interestRate) < 0.01));
  }

  // Energy label buttons & dynamic year bonus text
  for (const btn of document.querySelectorAll('[data-energy]')) {
    const labelCode = btn.dataset.energy;
    const meta = getEnergyMeta(labelCode, state.ruleYear);
    btn.setAttribute('aria-pressed', String(labelCode === state.energyLabel));
    const sub = btn.querySelector('small');
    if (sub) sub.textContent = meta.bonus >= 1000 ? `+€${Math.round(meta.bonus / 1000)}k` : '+€0';
  }

  // EBV checkbox & subtitle
  const ebvCheck = el('ebvCheck');
  ebvCheck.checked = state.includeEbv;
  el('ebvSub').textContent = res.energyMeta.ebvExtra > 0
    ? t.ebvSub
      .replace('{amt}', formatNum(res.energyMeta.ebvExtra))
      .replace('{ebvCeil}', formatNum(res.nhgRule.ebvCeiling))
    : t.ebvSubNone
      .replace('{label}', res.energyMeta.label)
      .replace('{year}', String(state.ruleYear));

  // DUO note
  el('duoNote').textContent = state.duoMonthly > 0
    ? t.duoNoteActive
      .replace('{factor}', res.duoFactor.toFixed(2))
      .replace('{weighted}', formatNum(res.duoWeightedMonthly))
      .replace('{impact}', formatNum(res.duoImpact))
    : t.duoNoteZero.replace('{factor}', res.duoFactor.toFixed(2));

  // Sync numeric inputs (skip active element to avoid caret jumping)
  const inc1El = el('income1');
  if (document.activeElement !== inc1El) inc1El.value = String(state.income1);
  const inc2El = el('income2');
  if (document.activeElement !== inc2El) inc2El.value = String(state.income2);
  const rateEl = el('rate');
  if (document.activeElement !== rateEl) rateEl.value = state.interestRate.toFixed(1);
  const duoEl = el('duo');
  if (document.activeElement !== duoEl) duoEl.value = String(state.duoMonthly);

  // Breakdown grid
  el('bdBaseLabel').textContent = t.bdBaseLabel.replace('{wq}', res.woonquotePct.toFixed(1));
  el('bdBase').textContent = formatEur(res.baseIncomeMortgage);
  const extrasTotal = res.singleBonus + res.energyBonus + res.ebvBudgetBonus;
  el('bdExtras').textContent = '+' + formatEur(extrasTotal);
  el('bdDuo').textContent = res.duoImpact > 0 ? '−' + formatEur(res.duoImpact) : '€0';
  el('bdMonthly').textContent = formatEur(res.estMonthlyGross);

  renderChart(res);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-year]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, ruleYear: Number(btn.dataset.year) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-rate]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, interestRate: Number(btn.dataset.rate) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-energy]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, energyLabel: btn.dataset.energy });
    saveState();
    render();
  };
}

el('ebvCheck').onchange = () => {
  state = normalizeConfig({ ...state, includeEbv: el('ebvCheck').checked });
  saveState();
  render();
};

function updateField(field, val) {
  state = normalizeConfig({ ...state, [field]: val });
  saveState();
  render();
}

el('income1Down').onclick = () => updateField('income1', Math.max(0, state.income1 - 5000));
el('income1Up').onclick = () => updateField('income1', state.income1 + 5000);
el('income1').oninput = () => {
  const v = Number(el('income1').value);
  if (Number.isFinite(v) && v >= 0) updateField('income1', v);
};
el('income1').onblur = () => { el('income1').value = String(state.income1); };

el('income2Down').onclick = () => updateField('income2', Math.max(0, state.income2 - 5000));
el('income2Up').onclick = () => updateField('income2', state.income2 + 5000);
el('income2').oninput = () => {
  const v = Number(el('income2').value);
  if (Number.isFinite(v) && v >= 0) updateField('income2', v);
};
el('income2').onblur = () => { el('income2').value = String(state.income2); };

el('rateDown').onclick = () => updateField('interestRate', Math.max(1.5, state.interestRate - 0.1));
el('rateUp').onclick = () => updateField('interestRate', Math.min(8.0, state.interestRate + 0.1));
el('rate').oninput = () => {
  const v = Number(el('rate').value);
  if (Number.isFinite(v) && v >= 1.5 && v <= 8.0) updateField('interestRate', v);
};
el('rate').onblur = () => { el('rate').value = state.interestRate.toFixed(1); };

el('duoDown').onclick = () => updateField('duoMonthly', Math.max(0, state.duoMonthly - 25));
el('duoUp').onclick = () => updateField('duoMonthly', state.duoMonthly + 25);
el('duo').oninput = () => {
  const v = Number(el('duo').value);
  if (Number.isFinite(v) && v >= 0) updateField('duoMonthly', v);
};
el('duo').onblur = () => { el('duo').value = String(state.duoMonthly); };

function buildSummaryText() {
  const t = messages[currentLang()];
  const res = computeMortgage(state);
  return t.summaryTemplate
    .replace('{year}', String(state.ruleYear))
    .replace('{inc1}', formatNum(state.income1))
    .replace('{inc2}', formatNum(state.income2))
    .replace('{rate}', state.interestRate.toFixed(1))
    .replace('{label}', res.energyMeta.label)
    .replace('{duo}', formatNum(state.duoMonthly))
    .replace('{duoImpact}', formatNum(res.duoImpact))
    .replace('{max}', formatNum(res.maxMortgage))
    .replace('{mult}', res.incomeMultiple.toFixed(2))
    .replace('{nhg}', nhgStatusText(res, t));
}

async function copyText(text, successMsg, failMsg) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    }
  } catch {
    // Fall through to failure toast below.
  }
  showToast(failMsg);
  return false;
}

el('share').onclick = async () => {
  const t = messages[currentLang()];
  const summary = buildSummaryText();
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appTitle, text: summary });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(summary, t.shareCopied, t.shareFailed);
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  await copyText(buildSummaryText(), t.copied, t.copyFallback);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

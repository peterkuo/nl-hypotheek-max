'use strict';

const messages = {
  nl: {
    title: 'NL Hypotheek & NHG 2026',
    skipToMain: 'Ga naar calculator',
    appName: 'NL Hypotheek & NHG 2026',
    appSub: 'NHG €470k / €498,2k · 0,4% · LTV 100%/106% · Energielabel',
    langLabel: 'Taal',
    offlineSave: 'Offline versie',
    offlineTitle: 'Download losse offline HTML-versie',
    about: 'Over',
    close: 'Sluiten',
    lawBadge: 'TRHK & NHG 2026 · Grens €470.000 (€498.200 EBV) · Provisie 0,4% · LTV 100%/106% · Energielabel €0–€40.000',
    msMaxLtv: 'Max LTV',
    msNhgFee: 'NHG 0,4%',
    msLabelBonus: 'Labelbonus',
    inputsHeading: 'Woningwaarde, hypotheek & label (2026)',
    resetBtn: 'Reset',
    presetStd400k: '€400k · A/B',
    presetNhg470k: '€470k · NHG',
    presetEbv498k: '€498,2k · EBV',
    presetHigh650k: '€650k · A++++',
    lblProperty: 'Woningwaarde (€)',
    hintProperty: 'Markt- of taxatiewaarde in euro (zonder duizendtalseparator, > 0). Voor NHG geldt max. €470.000.',
    lblLoan: 'Hypotheekbedrag (€)',
    hintLoan: 'Gewenste hypotheek in euro (0 t/m 10.600.000). Bepaalt LTV-ratio en 0,4% NHG-borgtochtprovisie.',
    lblEbv: 'Energiebesparende voorzieningen (EBV +6%)',
    optEbvNo: 'Nee (100% LTV / €470k)',
    optEbvYes: 'Ja (106% LTV / €498,2k)',
    hintEbv: 'Extra 6% leenruimte uitsluitend voor erkende energiebesparende maatregelen (EBV).',
    lblEnergy: 'Energielabel woning (2026)',
    optLabelEfg: 'E / F / G (+€0)',
    optLabelCd: 'C / D (+€5.000)',
    optLabelAb: 'A / B (+€10.000)',
    optLabelA12: 'A+ / A++ (+€20.000)',
    optLabelA3: 'A+++ (+€25.000)',
    optLabelA4: 'A++++ (+€30.000)',
    optLabelA4g: 'A++++ EPG (+€40.000)',
    hintEnergy: '2026 TRHK extra leenruimte bovenop de Nibud-inkomensnorm (A+++ t/m A++++ EPG verlaagd in 2026).',
    saveToggle: 'Bewaar in deze browser',
    clearSaved: 'Opgeslagen wissen',
    confirmClear: 'Wissen bevestigen',
    cancelBtn: 'Annuleren',
    resultsHeading: '2026 LTV-, NHG- & labeloverzicht',
    copyBtn: 'Kopieer',
    csvBtn: 'CSV',
    shareBtn: 'Deel',
    printBtn: 'A4 Print',
    kpiMaxLtv: 'Max. LTV-hypotheek',
    kpiNhgStatus: 'NHG-geschiktheid (2026)',
    kpiNhgFee: 'NHG-provisie (0,4%)',
    kpiLabelBonus: 'Energielabel extra ruimte',
    breakdownHeading: 'Specificatie LTV, NHG & energielabel (2026)',
    rowProperty: 'Woningwaarde (taxatie)',
    rowLoan: 'Aangevraagde hypotheek',
    rowMaxLtv: 'LTV-plafond (100% / 106%)',
    rowEbvAddon: 'Extra 6% EBV-ruimte op woningwaarde',
    rowLtvRatio: 'Huidige LTV-ratio',
    rowLtvExcess: 'Eigen geld nodig (boven LTV)',
    rowNhgLimit: 'NHG-kostengrens (2026)',
    rowNhgRoom: 'NHG-ruimte / overschrijding',
    rowNhgFee: 'NHG-borgtochtprovisie (0,4%)',
    rowLabelBonus: 'Energielabel extra leenruimte',
    nhgYes: 'NHG-geschikt',
    nhgNo: 'Geen NHG',
    ltvOkTag: 'Binnen LTV',
    ltvOverTag: 'Boven LTV',
    roomPrefix: 'Ruimte',
    overPrefix: 'Boven grens',
    propOverTag: 'Woning > €470.000',
    stOkNhg: 'Binnen LTV-plafond en geschikt voor NHG 2026 (0,4% eenmalige, fiscaal aftrekbare borgtochtprovisie).',
    stOkNonNhgProp: 'Binnen LTV-plafond, maar geen NHG: woningwaarde overschrijdt de 2026 NHG-basisgrens van €470.000.',
    stOkNonNhgLoan: 'Binnen LTV-plafond, maar hypotheekbedrag overschrijdt de 2026 NHG-kostengrens.',
    stOverLtv: 'Let op: aangevraagde hypotheek overschrijdt het wettelijke LTV-plafond — eigen geld nodig voor het verschil.',
    errInvalidInput: 'Controleer het gemarkeerde veld — voer een geldig bedrag zonder komma in (woningwaarde > 0, max. 2 decimalen).',
    sourcesHeading: 'Wettelijke basis (2026) & aandachtspunten',
    caveatText: 'Offline rekenhulp op basis van TRHK & NHG 2026 (NHG-grens €470.000 / €498.200 met 6% EBV, 0,4% borgtochtprovisie, 100%/106% LTV en extra leenruimte per energielabel). Inkomensnorm (Nibud-woonquote), DUO-studieschuld en bijkomende kosten (k.k.) vallen buiten dit overzicht.',
    aboutBody: '100% offline rekenhulp voor de Nederlandse hypotheeknormen 2026 (NHG-grens, LTV-plafond en energielabel-leenruimte). Alle berekeningen draaien lokaal zonder dataverkeer.',
    browserUpdates: 'Automatische browser-updates',
    checkUpdate: 'Controleer updates',
    checking: 'Controleren op updates…',
    latest: 'Je gebruikt al de nieuwste versie.',
    updated: 'Update gereed — herlaad de pagina om toe te passen.',
    updateFailed: 'Update-controle mislukt (offline).',
    fixedVersion: 'Losse offline HTML-snapshot (geen automatische updates).',
    copied: 'Overzicht gekopieerd naar klembord.',
    shared: 'App-link gekopieerd naar klembord.',
    csvDone: 'CSV-bestand gedownload.',
    copyFailed: 'Klembord geblokkeerd — kopieer de tekst hieronder handmatig.',
    manualCopyLabel: 'Klembord geblokkeerd — kopieer de tekst hieronder handmatig:',
    undoNotice: 'Invoer is gewijzigd.',
    undoBtn: 'Ongedaan maken',
    conflictNotice: 'Opgeslagen gegevens zijn in een ander tabblad gewijzigd.',
    reloadLatest: 'Laatste laden',
    overwriteSaved: 'Overschrijven',
    corruptNotice: 'Opgeslagen browsergegevens zijn beschadigd en kunnen niet worden gelezen.',
    recoverDefaults: 'Herstellen',
    clearCorruptOnly: 'Alleen beschadigde data wissen',
    resetInputsToo: 'Wissen en invoer resetten',
    clearFailedNotice: 'Wissen van browseropslag mislukt — probeer opnieuw.',
    retryClear: 'Opnieuw wissen',
    shareApp: "Deel deze app"
  },
  en: {
    title: 'NL Max Mortgage & NHG (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'NL Max Mortgage & NHG 2026',
    appSub: 'NHG €470k / €498.2k · 0.4% Fee · LTV 100%/106% · Energy Label',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'NL TRHK & NHG 2026 · Cap €470,000 (€498,200 EBV) · 0.4% Fee · LTV 100%/106% · Energy Label €0–€40,000',
    msMaxLtv: 'Max LTV',
    msNhgFee: 'NHG 0.4%',
    msLabelBonus: 'Label Bonus',
    inputsHeading: 'Property Value, Loan & Label (2026)',
    resetBtn: 'Reset',
    presetStd400k: '€400k · A/B',
    presetNhg470k: '€470k · NHG',
    presetEbv498k: '€498.2k · EBV',
    presetHigh650k: '€650k · A++++',
    lblProperty: 'Property Value (€)',
    hintProperty: 'Market/appraisal value in EUR (ungrouped, > 0). NHG requires property value ≤ €470,000.',
    lblLoan: 'Requested Mortgage (€)',
    hintLoan: 'Requested mortgage in EUR (0 to 10,600,000). Drives LTV ratio and 0.4% NHG guarantee fee.',
    lblEbv: 'Energy-Saving Measures (EBV +6%)',
    optEbvNo: 'No (100% LTV / €470k)',
    optEbvYes: 'Yes (106% LTV / €498.2k)',
    hintEbv: 'Extra 6% borrowing room strictly for approved energy-saving home improvements (EBV).',
    lblEnergy: 'Property Energy Label (2026)',
    optLabelEfg: 'E / F / G (+€0)',
    optLabelCd: 'C / D (+€5,000)',
    optLabelAb: 'A / B (+€10,000)',
    optLabelA12: 'A+ / A++ (+€20,000)',
    optLabelA3: 'A+++ (+€25,000)',
    optLabelA4: 'A++++ (+€30,000)',
    optLabelA4g: 'A++++ EPG (+€40,000)',
    hintEnergy: '2026 TRHK extra borrowing room above Nibud income cap (A+++ to A++++ EPG lowered in 2026).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear',
    cancelBtn: 'Cancel',
    resultsHeading: '2026 LTV, NHG & Energy Label Result',
    copyBtn: 'Copy',
    csvBtn: 'CSV',
    shareBtn: 'Share',
    printBtn: 'A4 Print',
    kpiMaxLtv: 'Max LTV Mortgage',
    kpiNhgStatus: 'NHG Eligibility (2026)',
    kpiNhgFee: 'NHG Fee (0.4%)',
    kpiLabelBonus: 'Energy Label Bonus',
    breakdownHeading: 'LTV, NHG & Energy Label Breakdown (2026)',
    rowProperty: 'Property value (appraisal)',
    rowLoan: 'Requested mortgage',
    rowMaxLtv: 'Statutory LTV cap (100% / 106%)',
    rowEbvAddon: 'Extra 6% EBV room on property',
    rowLtvRatio: 'Requested LTV ratio',
    rowLtvExcess: 'Own funds needed (above LTV)',
    rowNhgLimit: '2026 NHG ceiling',
    rowNhgRoom: 'NHG headroom / excess',
    rowNhgFee: 'NHG guarantee fee (0.4%)',
    rowLabelBonus: 'Energy label extra borrowing',
    nhgYes: 'NHG Eligible',
    nhgNo: 'Not Eligible',
    ltvOkTag: 'Within LTV',
    ltvOverTag: 'Over LTV',
    roomPrefix: 'Headroom',
    overPrefix: 'Over cap',
    propOverTag: 'Property > €470,000',
    stOkNhg: 'Within statutory LTV cap and eligible for 2026 NHG (0.4% one-time tax-deductible guarantee fee).',
    stOkNonNhgProp: 'Within LTV cap, but ineligible for NHG: property value exceeds the 2026 €470,000 NHG ceiling.',
    stOkNonNhgLoan: 'Within LTV cap, but requested mortgage exceeds the 2026 NHG ceiling.',
    stOverLtv: 'Warning: requested mortgage exceeds the statutory LTV cap — own funds required for the excess.',
    errInvalidInput: 'Check highlighted field — enter an ungrouped EUR amount (property > 0, up to 2 decimal places).',
    sourcesHeading: 'Legal Basis (2026) & Scope',
    caveatText: 'Offline calculator implementing Netherlands 2026 TRHK & NHG rules (€470,000 / €498,200 NHG caps, 0.4% fee, 100%/106% LTV, and 2026 energy-label bonuses). Nibud income affordability (woonquote), DUO student loans, and closing costs are assessed separately by lenders.',
    aboutBody: '100% offline calculator for 2026 Dutch mortgage statutory caps (NHG, LTV, and energy-label extra borrowing). All calculations run locally with zero tracking.',
    browserUpdates: 'Automatic browser updates',
    checkUpdate: 'Check updates',
    checking: 'Checking for updates…',
    latest: 'You are already on the latest version.',
    updated: 'Update ready — reload to apply.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'App link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy the text below manually.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below manually:',
    undoNotice: 'Inputs were changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Load latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Saved browser data is corrupted and could not be read.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Failed to clear browser storage — please retry.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '荷蘭房貸上限與 NHG 估算 (2026)',
    skipToMain: '跳至試算表',
    appName: '荷蘭房貸上限與 NHG 2026',
    appSub: 'NHG €470k / €498.2k · 0.4% · LTV 100%/106% · 能效標籤',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載單一 HTML 離線版本',
    about: '關於',
    close: '關閉',
    lawBadge: '荷蘭 TRHK & NHG 2026 · 上限 €470,000（含節能 €498,200）· 0.4% 手續費 · LTV 100%/106% · 能效加碼 €0–€40,000',
    msMaxLtv: '最高 LTV',
    msNhgFee: 'NHG 0.4%',
    msLabelBonus: '能效加碼',
    inputsHeading: '房屋估值、貸款額與能效標籤 (2026)',
    resetBtn: '重設',
    presetStd400k: '€400k · A/B',
    presetNhg470k: '€470k · NHG',
    presetEbv498k: '€498.2k · 節能',
    presetHigh650k: '€650k · A++++',
    lblProperty: '房屋估值 / 鑑價 (€)',
    hintProperty: '輸入不含千分位逗號之歐元金額（> 0）。申請 NHG 房屋估值須 ≤ €470,000。',
    lblLoan: '申請房貸金額 (€)',
    hintLoan: '輸入欲貸歐元金額（0 至 10,600,000），用於檢核 LTV 成數與 0.4% NHG 保證費。',
    lblEbv: '節能改善措施 (EBV +6%)',
    optEbvNo: '否 (100% LTV / €470k)',
    optEbvYes: '是 (106% LTV / €498.2k)',
    hintEbv: '額外 6% 貸放成數須專款用於核可之住宅節能改造措施（EBV）。',
    lblEnergy: '房屋能效標籤 Energielabel (2026)',
    optLabelEfg: 'E / F / G (+€0)',
    optLabelCd: 'C / D (+€5,000)',
    optLabelAb: 'A / B (+€10,000)',
    optLabelA12: 'A+ / A++ (+€20,000)',
    optLabelA3: 'A+++ (+€25,000)',
    optLabelA4: 'A++++ (+€30,000)',
    optLabelA4g: 'A++++ EPG (+€40,000)',
    hintEnergy: '2026 年 TRHK 規範於 Nibud 所得上限外之能效加碼（A+++ 至 A++++ EPG 已於 2026 下調）。',
    saveToggle: '儲存於此瀏覽器',
    clearSaved: '清除儲存資料',
    confirmClear: '確認清除',
    cancelBtn: '取消',
    resultsHeading: '2026 LTV、NHG 與能效試算結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: 'A4 列印',
    kpiMaxLtv: '最高 LTV 可貸額',
    kpiNhgStatus: 'NHG 資格 (2026)',
    kpiNhgFee: 'NHG 手續費 (0.4%)',
    kpiLabelBonus: '能效標籤額外空間',
    breakdownHeading: 'LTV、NHG 與能效加碼明細 (2026)',
    rowProperty: '房屋市場 / 鑑價估值',
    rowLoan: '申請房貸金額',
    rowMaxLtv: '法定 LTV 上限 (100% / 106%)',
    rowEbvAddon: '6% 節能改善 (EBV) 額外額度',
    rowLtvRatio: '申請貸款 LTV 成數',
    rowLtvExcess: '超額需自備款（超出 LTV）',
    rowNhgLimit: '2026 NHG 保證上限',
    rowNhgRoom: 'NHG 剩餘空間 / 超額',
    rowNhgFee: 'NHG 一次性保證手續費 (0.4%)',
    rowLabelBonus: '能效標籤額外借貸空間',
    nhgYes: '符合 NHG',
    nhgNo: '不符合 NHG',
    ltvOkTag: '符合 LTV',
    ltvOverTag: '超出 LTV',
    roomPrefix: '剩餘空間',
    overPrefix: '超出上限',
    propOverTag: '房價 > €470,000',
    stOkNhg: '符合法定 LTV 上限且具 2026 NHG 資格（0.4% 一次性保證費可申報扣稅）。',
    stOkNonNhgProp: '符合 LTV 上限，但不符合 NHG：房屋估值超過 2026 年 €470,000 基礎門檻。',
    stOkNonNhgLoan: '符合 LTV 上限，但申請房貸金額超過 2026 年 NHG 保證上限。',
    stOverLtv: '注意：申請房貸金額超過法定 LTV 上限，差額須以自備款補足。',
    errInvalidInput: '請檢查標示欄位 — 請輸入不含千分位逗號之有效歐元金額（房價 > 0，最多兩位小數）。',
    sourcesHeading: '法規依據 (2026) 與適用說明',
    caveatText: '本工具依荷蘭 2026 年 TRHK 與 NHG 法定標準（NHG 上限 €470,000／含 6% 節能 €498,200、0.4% 保證費、100%/106% LTV 與能效標籤加碼 €0–€40,000）於本機離線試算；Nibud 所得負擔比、DUO 學貸及過戶稅費須另由承貸銀行核定。',
    aboutBody: '荷蘭 2026 年房貸法定上限（NHG、LTV 與能效標籤加碼）100% 離線試算工具，所有運算皆於本機完成且零追蹤。',
    browserUpdates: '線上自動更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '更新已就緒 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '獨立離線 HTML 快照（不含自動更新）。',
    copied: '已將試算摘要複製至剪貼簿。',
    shared: '已複製應用程式連結。',
    csvDone: '已匯出 CSV 檔案。',
    copyFailed: '剪貼簿被封鎖 — 請於下方手動選取複製。',
    manualCopyLabel: '剪貼簿被封鎖 — 請手動選取下方文字複製：',
    undoNotice: '輸入內容已變更。',
    undoBtn: '復原',
    conflictNotice: '另一個分頁已更新儲存的資料。',
    reloadLatest: '載入最新',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '瀏覽器儲存資料已損毀，無法讀取。',
    recoverDefaults: '復原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '清除瀏覽器儲存失敗 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(code) {
  if (!code) return null;
  const norm = String(code).trim().toLowerCase();
  if (norm === 'nl' || norm.startsWith('nl-')) return 'nl';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  if (norm === 'zh-tw' || norm === 'zh-hk' || norm === 'zh-hant' || norm === 'zh') return 'zh-TW';
  return null;
}

function detectLanguage(langs, fallback) {
  const list = Array.isArray(langs) ? langs : (fallback ? [fallback] : []);
  for (const l of list) {
    const m = matchLanguage(l);
    if (m) return m;
  }
  return 'nl';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}

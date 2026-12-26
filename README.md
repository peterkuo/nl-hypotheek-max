# NL Max Mortgage & NHG (`nl-hypotheek-max`)

**Live App**: https://peterkuo.github.io/nl-hypotheek-max/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Dutch maximum mortgage and NHG ceiling estimator (`NL` region only). Models **Nibud 2025–2026** *Financieringslastnormen* with 100% second income, **+€17,000** single-buyer bonus (≥ €28,000 gross), **NHG** guarantee ceiling (`€450k / €477k EBV` in 2025; `€470k / €498.2k EBV` in 2026; `0.4%` fee), **Energielabel** extra borrowing room (up to `+€50,000` in 2025 / `+€40,000` in 2026), and **DUO** student loan monthly weighting impact (`1.05x–1.40x`).

> **Disclaimer**: For local estimation reference only — not official mortgage, tax, financial, or legal advice. Always verify exact borrowing capacity with a certified Dutch *hypotheekadviseur* or lender.

## Features

- **Single & Dual Income (100% Partner Income)**: Enter primary and partner gross annual income (EUR). Automatically applies the Nibud single-buyer `+€17,000` bonus when buying alone at `≥ €28,000`.
- **2025 vs. 2026 Norm Switch**: Compare 2025 and 2026 Nibud *woonquotes*, NHG ceilings (`€450k` vs. `€470k`), and adjusted top energy-label caps (`A++++ EPG` `€50k` vs. `€40k`).
- **Energy Label & EBV Budget**: Select energy label (`E–G` through `A++++ EPG`) and optionally include the 6% *energiebesparende maatregelen* (EBV) budget, reflected against the NHG ceiling bar chart.
- **DUO Student Loan Impact**: Calculates capacity reduction using the 2024+ *wet-maandlast* method (`monthly payment × rate-dependent Nibud factor`).
- **100% Local & Offline**: All inputs stay in browser `localStorage` on your device. Zero runtime CDN dependencies, zero input tracking.
- **Languages**: Supports Dutch (`nl`) and English (`en`) UI per `(A)`-class region-specific rules (`NL`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nl-hypotheek-max/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)

# nl-hypotheek-max 接手紀錄

## 專案定位與地區標記
- **產品名稱**：荷蘭房貸上限與 NHG 估算（NL Max Mortgage & NHG）
- **Slug / Repo**：`nl-hypotheek-max` / `peterkuo/nl-hypotheek-max`（待建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NL`**（Netherlands，公開清單 `webApps` 標記 `data-region="NL"`）。
- **語系政策**：產品內文 UI 支援荷蘭語（`nl`）與英文（`en`），其餘首選語系自動回退 `en`；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並註明荷蘭地區。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- `node tools/icons.mjs` 產生荷蘭山牆屋與 NHG 上限線極簡圖示（`icons/app-180.png`、`192`、`512`）。
- `node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- `offline.html` 保留 `#moreApps` 與 `#feedback` 兩組精確白名單外部連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-hypotheek-max --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-hypotheek-max
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成功能實作、全套驗收與本機 `git init -b main` 乾淨提交，已登記 Local `catalog.mjs`。
- **發布排程**：**待 GH 發布員統一建倉、推送 `origin/main`、啟用 GitHub Pages（`main` `/` 根目錄）與投遞 `directory-queue`（`data-region="NL"`、`Beta` 標籤）**。
- **預計正式網址**：`https://peterkuo.github.io/nl-hypotheek-max/`

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產生 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` Nibud 雙薪 100%、單身 +€17k、NHG 上限 2025/2026、Energielabel 最高 +€50k、DUO 加權扣減邊界測試；`nl`/`en` 語系回退；18 語系 `directory-names.json`；`#moreApps` 位置與 `offline.html` 白名單；SW 與快取一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-hypotheek-max --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-hypotheek-max`：PASS（5/5 gates，於 `concurrency-gate` 槽位保護下執行並立即釋放）
- 無頭 Edge CDP 深度檢查：`1280x800` 與 `390x844` 各 31 項可見互動控件 0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px；`nl`/`en` 切換、`2025/2026` 規則切換、`Reset + Undo`、`?` 彈窗與 `file://offline.html` 載入運作正常。

## 免責與 2025–2026 官方常數來源
- 主畫面結果區與「？」說明頁均附清晰免責聲明：「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規與常數來源：
  - **Nibud Financieringslastnormen (2025 & 2026)**：雙薪第二份收入 100% 計入、單身購屋（年收 ≥ €28,000）加計 €17,000、2026 年起 woonquote 改採 0.1% 精度。
  - **NHG (Nationale Hypotheek Garantie)**：2025 上限 €450,000（含 6% EBV €477,000）、2026 上限 €470,000（含 6% EBV €498,200）、一次行保證手續費 0.4%。
  - **Tijdelijke regeling hypothecair krediet（Energielabel）**：依能效分級加碼（E–G €0、C/D +€5k、A/B +€10k、A+/A++ +€20k、A+++ +€30k/€25k、A++++ +€40k/€30k、A++++ EPG +€50k in 2025 / +€40k in 2026）。
  - **DUO Studieschuld**：2024+ 實付月繳額 × 依房貸利率級距之 Nibud 加權係數（1.05x–1.40x）。

## 已知限制與下一步
- Nibud 財務負擔比（woonquote）依官方級距錨點雙線性插值校準，與個別銀行針對固定利率 <10 年強制 5.0% *toetsrente* 或特殊津貼認定可能略有差距。
- 待「GH 發布員」統一建倉與上線；轉正式版（移除 `Beta`）前需補齊全 18 語系 UI 翻譯與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T21:41:32.374Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nl-hypotheek-max（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nl-hypotheek-max/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nl-hypotheek-max --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

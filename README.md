# 連璽臻履歷網站

給一般應徵用的履歷網站，開場是一桌散落的紙，往下捲會分類、對齊，收成一個可以操作的平台。

React 19、TypeScript（strict）、SCSS、Vite。

## 開發

```bash
npm install
npm run dev      # 本機預覽
npm run lint
npm test         # 紙張位置的單元測試
npm run build    # 型別檢查＋打包到 dist/
```

## 檔案在哪裡

| 想改什麼 | 檔案 |
| --- | --- |
| 文字、經歷、作品、紙張內容 | `src/data/content.ts` |
| 顏色、字體、材質 | `src/styles/_tokens.scss` |
| 光線與陰影 | `src/styles/_mixins.scss` |
| 紙張開場的位置 | `src/scenes/paperPose.ts` |
| 紙張、布面、油墨貼圖 | `scripts/make-textures.py` |

## 決定

- **不放插畫作品**：這是一般職缺用的版本，連到插畫的外部連結也不放
- **平台畫面是示意**：姓名、分機與檔案都是虛構資料，不可放真實資料
- **減少動態**：系統開啟「減少動態」時改成完整的靜態版
- **部署**：push 到 `main` 後，GitHub Pages 與 Cloudflare（`wrangler.jsonc`）都會更新
- **舊版履歷站**：在 git 歷史的 `9fbc839`，要還原就 revert 換版那一筆

# 黑貓封面生產器

產生《問答RPG 魔法使與黑貓維茲》的 Facebook 與巴哈姆特個人封面。

卡片清單來自 [wikidata-sync](https://nekowiztw.github.io/wikidata-sync/cards/cardData.json)，卡圖來自黑貓維茲 Fandom wiki。

## 開發

需要 Node.js 22.12 以上。`.node-version` 指定 Node 26，用 fnm 的話執行 `fnm use` 即可切換。

```sh
npm install
npm run dev      # 開發伺服器
npm run lint     # ESLint
npm run build    # 輸出到 dist/
npm run preview  # 預覽 dist/
```

## 部署

```sh
npm run deploy
```

建置後把 `dist/` 推到 `gh-pages` 分支。

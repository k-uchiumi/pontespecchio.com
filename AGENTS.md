# pontespecchio.com の運用ルール（AI向け）

Pontespecchio のブランドサイト。扱う製品は Shopify アプリ「Pontespecchio AI Catalog Match」。
Astro の静的サイト。`main` に入ったものが Cloudflare Workers（静的ファイルのみ、設定は `wrangler.jsonc`）で公開される。サイトの文章は英語のみ。

## 作業の流れ

1. 更新案を先に見せ、了承を得てから反映する。
2. `npm ci` → 編集 → `npm run build` → `npm run check`。check が通らないものは push しない。
3. 見た目を変えたら、PC幅（1440px）とスマホ幅（390px）で表示を見る。

## どこを直すか

| 直すもの | ファイル |
|---|---|
| 料金・回数・上限・リンク先 | `src/data/app.mjs`（使い方ページの本文にも同じ値がある。食い違うと check が落ちる） |
| 使い方 | `src/pages/guides/ai-catalog-match.md`（直したら `updated` も変える） |
| トップ | `src/pages/index.astro` |
| ブランドの説明 | `src/pages/about.astro` |
| 橋の絵 | `src/components/Bridge.astro` |
| 色・文字 | `src/styles/global.css` |

ガイドの追加は `src/pages/guides/` に Markdown を置くだけ。frontmatter は既存のものに合わせる。

## 書いてよいこと

- アプリの動作は推測で書かない。リポジトリ `ai-catalog-match` のコードを確認してから書く。
  画面の文言は `app/lib/copy.ts`、上限は `app/lib/limits.server.ts`、判定は `packages/core/src/check.ts`。
- 画面の文言（ボタン名・結果の名前）はアプリの表示と一字一句そろえる。
- 違いは中立に書く。店の間違いとは書かない。
- カタログ側の値（商品名・価格・説明・オプション値）をアプリが表示するとは書かない。表示していない。
- 売上が上がる、AIに選ばれる、商品を直してくれる、とは書かない。
- まだ公開していない機能やプラン（Pro など）は書かない。
- 数字、レビュー、導入店の声を作らない。
- Shopify のロゴは使わない。公式・提携と読める書き方をしない。

## 英語の書き方

- 米国の読者に向けた米国英語。短く言い切る。you / we と短縮形（don’t, you’ll）を使う。
- 見出しは一読で意味が取れるもの。日本語の直訳調、遠回しな前置き、かしこまった言い方は避ける。
- ボタンは「Install free」で統一する。
- 勢いは出しても、上の事実のルールは曲げない（「書いてよいこと」が優先）。

## 変えてはいけないURL

- `/privacy/ai-catalog-match`：App Store の掲載情報から参照されている
- `/demo/ai-catalog-match.mp4`：審査用のデモ動画

プライバシーポリシーの本文は、持ち主の指示があるときだけ変える。解析ツールやフォームを足すときは、
ポリシーの「This website」と合うかを見て、先に持ち主に確認する。

## 計測

- GTM（GA4）は、サイトの手前で動く Worker（リポジトリ `edge-sgtm`）が差し込み、Stape を通して送る。サイト側にタグは書かない。Zaraz は使わない。
- App Storeへのリンクのクリックは `install_click` として `dataLayer` に送る（`src/layouts/Base.astro`）。
  `placement` は、リンクを囲む要素の `data-placement` の値。リンクの置き場所を増やしたら、囲む要素に付ける。

## デザイン

- 絵は「店が並ぶ橋と、水面の鏡像」。鏡像だけ1軒足りない、が製品の説明になっている。
- 全体はアメリカのSaaSサイトの作り。太い大見出し（Libre Franklin）、余白、丸いボタン、締めの黄色い帯。
- 黄色（`--lamp`）は「違い」の印、主ボタン、締めの帯だけに使う。
- フォントは自前配信。外部の読み込みを増やさない。

# pontespecchio.com

Pontespecchio のブランドサイト。Astro + Cloudflare Pages（edgeshap.ing と同じ方式）。英語のみ。

- `/` トップ
- `/guides/ai-catalog-match` 使い方
- `/about` ブランドについて
- `/privacy/ai-catalog-match` プライバシーポリシー（App Store から参照）

運用ルールは `AGENTS.md`。

## 手元で動かす

```
npm install
npm run dev
```

公開前の確認は `npm run build && npm run check`。

## Cloudflare Pages

Build command: `npm run build` / Output directory: `dist` / 環境変数 `NODE_VERSION=22`

## 旧サイトからの切り替え

旧サイトは `ai-catalog-match` リポジトリの `site/`（Worker 名 `pontespecchio-site`）。

1. Pages の仮URLで、4ページとデモ動画を確認する
2. `pontespecchio-site` から pontespecchio.com を外し、Pages のカスタムドメインに付ける
3. `ai-catalog-match` の `.github/workflows/deploy.yml` から「Deploy pontespecchio.com site (static)」を消す
4. 問題がなければ Worker `pontespecchio-site` と `site/public/` を消す（`site/brand/` は掲載用の素材なので残す）

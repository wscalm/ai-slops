# AI Slop Database

生成 AI が大量に吐き出す「どこかで見た」定型表現（AI スロップ）を、種別ごとに収集・分類するデータベース。
各エントリーには、見分け方・なぜそう見えるのか・代わりの選択肢と、HTML/CSS による再現デモを載せる。

現在の収録種別:

| 種別 | 接頭辞 | 場所 |
| --- | --- | --- |
| Web デザイン | `WD` | `src/content/web-design/` |

## 開発

```sh
npm install
npm run dev      # http://localhost:4321/ai-slops/
npm run build    # 型チェック + 静的ビルド（dist/）
```

`main` への push で GitHub Pages にデプロイされる（リポジトリの Settings → Pages → Source を「GitHub Actions」にしておく）。

## エントリーの追加

`src/content/<種別>/<slug>/` にフォルダを作り、2 ファイルを置く。

```
src/content/web-design/purple-gradient-text/
├── index.md    # メタデータ + 解説
└── demo.html   # 再現デモ（任意）
```

### index.md

```md
---
code: WD-015            # 接頭辞 + 3 桁連番
title: 見出し
name: Gradient Text     # デザイン・表現の英語の通称（プロンプトで名指しするときの名前）
components: [Hero Section, CTA Button]  # 現れる UI コンポーネントの一般名
aliases: [別名]
summary: 一行要約
area: component         # color / typography / layout / component / decoration / copy / motion
signs:                  # 見分け方（チェックリスト）
  - …
tags: [タグ]
addedAt: 2026-11-30
demoHeight: 440         # 任意。詳細ページの iframe の高さ
---

## なぜスロップになるのか

## 代わりに
```

スキーマは `src/content.config.ts` にあり、ビルド時に検証される。

### demo.html

- 単体で完結する HTML。外部 CSS・フォント・画像は読み込まない。
- `sandbox=""` の iframe で表示するため **JavaScript は動かない**。動きは CSS で書く。
- 一覧のサムネイルは幅 1200px でレンダリングした上部 720px を縮小表示する。
- 実在の企業・人物・製品を写さない。名前やロゴは架空のものにする。

## 種別の追加

1. `src/content.config.ts` に `baseSchema.extend({...})` でコレクションを追加
2. `src/lib/kinds.ts` の `kinds` に表示名・接頭辞・説明を追加
3. `src/content/<種別>/` にエントリーを書く

一覧・詳細ページは種別に依存しない共通ルート（`src/pages/[kind]/`）で生成される。

## サイト自体のデザイン方針

スロップを並べるサイトがスロップに見えないよう、グラデーション・絵文字・角丸カード・ホバー拡大は使わない。
図鑑／標本カタログの誌面を意識した、紙とインクの配色にしている（`src/styles/global.css`）。

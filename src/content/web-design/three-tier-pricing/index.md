---
code: WD-007
title: 真ん中だけ浮いている 3 段料金表
name: Highlighted Pricing Tier
components: [Pricing Table, Pricing Card, Badge]
aliases: [Most Popular, 3 段料金表]
summary: Starter / Pro / Enterprise の 3 プランが並び、中央だけが拡大・色付け・「Most Popular」バッジで強調されている。
area: component
signs:
  - プラン名が Starter / Pro / Enterprise（または Basic / Pro / Business）
  - 価格は $9 / $29 / Custom
  - 中央のカードだけ枠が色付き、少し大きい、「Most Popular」
  - 機能リストの頭にすべてチェックマーク
tags: [料金表, プラン, カード]
addedAt: 2026-11-30
---

## なぜスロップになるのか

3 段の料金表と「中央をおすすめにする」手法自体は、価格設計の定石として実在します。問題は、**価格も機能も根拠なく埋められる** ことです。

生成物の料金表は、$9 / $29 / Custom のように「それらしい数字」で埋められ、機能リストは上位プランほど行が増えるだけです。何が違うから値段が違うのかを読み取れないので、料金表の役目を果たしていません。

## 代わりに

- 料金体系が決まっていないなら、料金表を作らない。「料金はお問い合わせください」で十分。
- 差分を示すなら、プランを分ける理由（人数、使用量、サポート）を一つの軸で比較する。
- 全プラン共通の機能は表から外し、違う部分だけを並べる。

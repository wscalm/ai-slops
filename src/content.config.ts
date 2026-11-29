import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 全コンテンツ種別で共通のフィールド。
 * 種別を増やすときは baseSchema.extend({...}) で種別固有のフィールドを足す。
 */
const baseSchema = z.object({
  /** カタログ番号（例: WD-001）。種別ごとの接頭辞 + 連番 */
  code: z.string().regex(/^[A-Z]{2,4}-\d{3}$/),
  title: z.string(),
  /** デザイン・表現の英語の通称（例: Gradient Text, Bento Grid）。プロンプトやスキルで名指しするときの名前 */
  name: z.string(),
  /** そのパターンが現れる UI コンポーネントの一般名（例: Hero Section, Pricing Card） */
  components: z.array(z.string()).min(1),
  /** 別名・よく言われる呼び方 */
  aliases: z.array(z.string()).default([]),
  /** 一行要約 */
  summary: z.string(),
  /** 見分け方（チェックリスト） */
  signs: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
  addedAt: z.coerce.date(),
});

/** 各エントリーは <slug>/index.md。ID はフォルダ名 */
const folderEntries = (base: string) =>
  glob({
    pattern: '*/index.md',
    base,
    generateId: ({ entry }) => entry.split('/')[0]!,
  });

const webDesign = defineCollection({
  loader: folderEntries('./src/content/web-design'),
  schema: baseSchema.extend({
    area: z.enum(['color', 'typography', 'layout', 'component', 'decoration', 'copy', 'motion']),
    /** demo.html を表示する iframe の高さ(px) */
    demoHeight: z.number().int().default(440),
  }),
});

export const collections = { 'web-design': webDesign };

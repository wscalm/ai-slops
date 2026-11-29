/**
 * コンテンツ種別の登録簿。
 * 新しい種別を足す手順:
 *   1. src/content.config.ts にコレクションを追加
 *   2. ここに KindMeta を追加
 *   3. src/content/<id>/<slug>/index.md を書く
 */
import type { CollectionKey } from 'astro:content';

export interface KindMeta {
  id: CollectionKey;
  label: string;
  /** カタログ番号の接頭辞 */
  prefix: string;
  description: string;
  /** 種別固有の分類フィールドの表示名 */
  areaLabels?: Record<string, string>;
}

export const kinds: KindMeta[] = [
  {
    id: 'web-design',
    label: 'Web デザイン',
    prefix: 'WD',
    description:
      'LLM に「モダンなランディングページを作って」と頼むと高確率で出てくる、見覚えのありすぎる意匠。',
    areaLabels: {
      color: '色',
      typography: '文字組み',
      layout: 'レイアウト',
      component: 'コンポーネント',
      decoration: '装飾',
      copy: 'コピー',
      motion: '動き',
    },
  },
];

export const getKind = (id: string) => kinds.find((k) => k.id === id);

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

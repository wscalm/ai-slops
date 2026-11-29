/** 各エントリーフォルダの demo.html を生文字列で読み込む */
const files = import.meta.glob<string>('/src/content/*/*/demo.html', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function getDemo(kind: string, slug: string): string | undefined {
  return files[`/src/content/${kind}/${slug}/demo.html`];
}

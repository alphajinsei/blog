// タグ → 分野（色）の対応。ここに書いていないタグは「その他」（灰色）になる。
// 分野は AI／システム／数理／生物／歴史・思想（2026-11-30 に見直し）。

// 使う色はこの6色に限る（色相を約60°ずつ離し、明るさをそろえてある）。
// タグごとではなく分野ごとに色を付けるので、タグが増えても色は増えない。
// 分野を足すときは、残りの色（rose）から選ぶ。7つ目が要るほど分野が増えたら、分け方を見直す合図。
export const PALETTE = {
  blue: '#3a72d8',
  green: '#23955f',
  amber: '#d08a0b',
  purple: '#8455d6',
  rose: '#d4507a',
  teal: '#1593a6',
  gray: '#9aa1ab', // 分野に入れていないタグ
} as const;

export const DOMAINS = {
  ai: { label: 'AI', color: PALETTE.blue },
  sys: { label: 'システム', color: PALETTE.green },
  math: { label: '数理', color: PALETTE.purple },
  bio: { label: '生物', color: PALETTE.teal },
  hist: { label: '歴史・思想', color: PALETTE.amber },
  other: { label: 'その他', color: PALETTE.gray },
} as const;

export type Domain = keyof typeof DOMAINS;

const TAG_DOMAIN: Record<string, Domain> = {
  AI: 'ai',
  skill: 'ai',
  LLM: 'ai',
  インフラ: 'sys',
  設計: 'sys',
  部品化: 'sys',
  テスト: 'sys',
  CLI: 'sys',
  セキュリティ: 'sys',
  数学: 'math',
  物理: 'math',
  暗号: 'math',
  生物学: 'bio',
  神経科学: 'bio',
  医療: 'bio',
  歴史: 'hist',
  思想: 'hist',
  哲学: 'hist',
  社会: 'hist',
  経済: 'hist',
  政治: 'hist',
  ドメイン知識: 'hist',
};

export function domainOf(tag: string): Domain {
  return TAG_DOMAIN[tag] ?? 'other';
}

// 分野の並び順（タグ一覧で使う）。
export const DOMAIN_ORDER: Domain[] = ['ai', 'sys', 'math', 'bio', 'hist', 'other'];

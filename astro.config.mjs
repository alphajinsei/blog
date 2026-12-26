import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkCard from './src/lib/remark-card.mjs';
import remarkLineBreaks from './src/lib/remark-line-breaks.mjs';

export default defineConfig({
  site: 'https://blog.alphajinsei.com',
  markdown: {
    // 本人が書いた文章をそのまま出す。引用符の自動変換（" → ” など）を止める。
    smartypants: false,
    // @[card](URL) を単独の段落に書いたときだけリンクカードにする（src/lib/remark-card.mjs）。
    // 数式を書いたときだけ KaTeX で描画する（$...$、$$...$$）。
    // 段落の中の改行を、表示でも改行にする（src/lib/remark-line-breaks.mjs）。
    remarkPlugins: [remarkMath, remarkCard, remarkLineBreaks],
    rehypePlugins: [rehypeKatex],
    // コードは明るい地に合う配色で。
    shikiConfig: { theme: 'github-light' },
  },
});

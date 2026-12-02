// `@[card](URL)` を1段落に単独で書いたときだけ、リンクカードにする（Zenn と同じ書き方）。
// それ以外のリンク（[テキスト](URL)、文中の URL、URL だけの行）には何もしない。
//
// カードの情報は src/data/cards.json から読む（scripts/fetch-cards.mjs で作る）。
// JSON にない URL は、URL とドメインだけのカードになる。

import cards from '../data/cards.json' with { type: 'json' };

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

// 段落の中身が「@」＋リンク（文字が card）だけなら、その URL を返す。
function cardUrl(node) {
  if (node.type !== 'paragraph') return null;
  const kids = node.children.filter((c) => !(c.type === 'text' && c.value.trim() === ''));
  if (kids.length !== 2) return null;
  const [at, link] = kids;
  if (at.type !== 'text' || at.value.trim() !== '@') return null;
  if (link.type !== 'link' || link.children.length !== 1) return null;
  const label = link.children[0];
  if (label.type !== 'text' || label.value !== 'card') return null;
  return link.url;
}

export function renderCard(url) {
  const c = cards[url];
  const domain = domainOf(url);
  if (c && c.kind === 'book') {
    const pub = [c.publisher, c.year].filter(Boolean).join('、');
    return (
      `<a class="link-card is-book" href="${esc(url)}">` +
      (c.image ? `<span class="link-card-cover"><img src="${esc(c.image)}" alt="" loading="lazy"></span>` : '') +
      `<span class="link-card-body">` +
      `<span class="link-card-kind">書籍</span>` +
      `<span class="link-card-title">${esc(c.title)}</span>` +
      (c.author ? `<span class="link-card-desc">${esc(c.author)}</span>` : '') +
      `<span class="link-card-meta">${esc(pub)}${pub ? ' · ' : ''}${esc(domain)}</span>` +
      `</span></a>`
    );
  }
  const title = c?.title || url;
  const desc = c?.description || '';
  const site = c?.siteName && c.siteName !== domain ? `${c.siteName} · ${domain}` : domain;
  return (
    `<a class="link-card" href="${esc(url)}">` +
    `<span class="link-card-body">` +
    `<span class="link-card-title">${esc(title)}</span>` +
    (desc ? `<span class="link-card-desc">${esc(desc)}</span>` : '') +
    `<span class="link-card-meta">${esc(site)}</span>` +
    `</span>` +
    (c?.image ? `<span class="link-card-img"><img src="${esc(c.image)}" alt="" loading="lazy"></span>` : '') +
    `</a>`
  );
}

export default function remarkCard() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      const url = cardUrl(child);
      if (url) return { type: 'html', value: renderCard(url) };
      walk(child);
      return child;
    });
  };
  return (tree) => walk(tree);
}

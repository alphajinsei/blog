// 記事の中の `@[card](URL)` を探し、カードに出す情報を取ってきて src/data/cards.json にためる。
//
// 使い方：npm run cards（記事に @[card](...) を書いたら、push の前に1回実行してコミットする）
//
// - ビルド（Cloudflare）では外に取りに行かない。ビルドはこの JSON を読むだけ。
//   JSON にない URL は、URL とドメインだけの簡素なカードになる。
// - 書籍（amazon の /dp/ISBN）は国立国会図書館サーチの API から書名・著者・出版社・刊行年を取る。
//   表紙は Amazon の画像サーバーから ISBN で1枚だけ取って public/cards/ に保存する（非公式の URL。
//   1冊につき1回だけの取得に限ることで、常識的な利用の範囲と判断した：2026-12-03）。
//   Amazon の商品ページそのものは取りに行かない。表紙がなければ文字だけのカードになる。
//   手で用意した表紙を使うときは、画像を public/cards/ に置き、JSON の image に /cards/<ファイル名> を書く。
// - それ以外の URL はそのページの OGP を取る。画像は public/cards/ に保存する（直リンクしない）。
// - 一度取った URL は取り直さない。取り直したいときは JSON からその項目を消して再実行する。

import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const POSTS = path.join(ROOT, 'src/content/posts');
const DATA = path.join(ROOT, 'src/data/cards.json');
const IMG_DIR = path.join(ROOT, 'public/cards');
const UA = 'blog.alphajinsei.com link-card fetcher';
const CARD_RE = /^@\[card\]\((\S+?)\)\s*$/gm;

// ---------- 書籍 ----------

// amazon.co.jp/…/dp/4140816589 のような URL から ISBN-10 を取り出す。
export function isbnFromUrl(url) {
  const m = url.match(/amazon\.co\.jp\/(?:.*\/)?(?:dp|gp\/product)\/(\d{9}[\dX])/i);
  return m ? m[1].toUpperCase() : null;
}

function isbn10to13(isbn10) {
  const core = '978' + isbn10.slice(0, 9);
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(core[i]) * (i % 2 ? 3 : 1);
  return core + ((10 - (sum % 10)) % 10);
}

const unxml = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();

async function fetchBook(url, isbn10) {
  const isbn = isbn10to13(isbn10);
  const res = await fetch(`https://ndlsearch.ndl.go.jp/api/opensearch?isbn=${isbn}`, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`NDL ${res.status}`);
  const xml = await res.text();
  const item = xml.split('<item>')[1];
  if (!item) throw new Error('NDL に該当なし');
  const one = (tag) => {
    const m = item.match(new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`));
    return m ? unxml(m[1]) : '';
  };
  const creators = [...item.matchAll(/<dc:creator>([^<]*)<\/dc:creator>/g)].map((m) => unxml(m[1]));
  // <author> は「典拠形の著者名,…,責任表示」の形。最後の典拠形のあとが本に書かれた表記（例：ピーター・ティール, ブレイク・マスターズ 著,関美和 訳）。
  let author = one('author');
  const last = creators.at(-1);
  if (last && author.includes(last + ',')) author = author.slice(author.lastIndexOf(last + ',') + last.length + 1).trim();
  else author = creators.join('、');
  author = author.replace(/,\s*/g, '、').replace(/\s+(著|訳|編|監修)/g, ' $1');
  const issued = one('dcterms:issued');
  const image = await fetchCover(isbn10, isbn).catch(() => '');
  return {
    kind: 'book',
    url,
    title: one('title').replace(/\s*:\s*/, ' ― '),
    author,
    publisher: one('dc:publisher'),
    year: (issued.match(/\d{4}/) || [''])[0],
    isbn,
    image,
  };
}

// Amazon の画像サーバーの表紙。該当がないと 1x1 の透明画像（数十バイト）が返るので、小さすぎるものは捨てる。
async function fetchCover(isbn10, isbn13) {
  const res = await fetch(`https://images-na.ssl-images-amazon.com/images/P/${isbn10}.09.LZZZZZZZ.jpg`, {
    headers: { 'User-Agent': UA },
  });
  if (!res.ok || !(res.headers.get('content-type') || '').startsWith('image/')) return '';
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1000) return '';
  await mkdir(IMG_DIR, { recursive: true });
  await writeFile(path.join(IMG_DIR, `${isbn13}.jpg`), buf);
  return `/cards/${isbn13}.jpg`;
}

// ---------- 一般のページ（OGP） ----------

function metaContent(html, key) {
  // property="og:title" content="…" と content="…" property="og:title" の両方の順に対応する。
  const a = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']*)["']`, 'i'));
  const b = html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${key}["']`, 'i'));
  const v = (a || b || [])[1];
  return v ? unxml(v) : '';
}

async function saveImage(src, pageUrl) {
  const abs = new URL(src, pageUrl).toString();
  const res = await fetch(abs, { headers: { 'User-Agent': UA } });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.startsWith('image/')) return '';
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > 2_000_000) return ''; // 大きすぎる画像は使わない
  const ext = { 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg' }[type.split(';')[0]] || 'jpg';
  const name = createHash('sha1').update(abs).digest('hex').slice(0, 16) + '.' + ext;
  await mkdir(IMG_DIR, { recursive: true });
  await writeFile(path.join(IMG_DIR, name), buf);
  return `/cards/${name}`;
}

async function fetchPage(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'ja,en;q=0.8' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = (await res.text()).slice(0, 500_000);
  const titleTag = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1];
  const title = metaContent(html, 'og:title') || (titleTag ? unxml(titleTag) : '') || url;
  const description = metaContent(html, 'og:description') || metaContent(html, 'description');
  const siteName = metaContent(html, 'og:site_name');
  const imgSrc = metaContent(html, 'og:image');
  let image = '';
  if (imgSrc) {
    try {
      image = await saveImage(imgSrc, res.url || url);
    } catch {
      image = '';
    }
  }
  return { kind: 'page', url, title, description, siteName, image };
}

// ---------- 本体 ----------

async function main() {
  const cache = JSON.parse(await readFile(DATA, 'utf8').catch(() => '{}'));
  const files = (await readdir(POSTS)).filter((f) => f.endsWith('.md'));
  const urls = new Set();
  for (const f of files) {
    const text = await readFile(path.join(POSTS, f), 'utf8');
    for (const m of text.matchAll(CARD_RE)) urls.add(m[1]);
  }

  let changed = false;
  // 記事から消えたカードは JSON からも消す（保存した画像は残るので、気になれば public/cards/ から手で消す）。
  for (const url of Object.keys(cache)) {
    if (!urls.has(url)) {
      delete cache[url];
      console.log(`削除: ${url}`);
      changed = true;
    }
  }
  for (const url of urls) {
    if (cache[url]) continue;
    try {
      const isbn = isbnFromUrl(url);
      cache[url] = isbn ? await fetchBook(url, isbn) : await fetchPage(url);
      console.log(`取得: ${url}\n  → ${cache[url].title}`);
      changed = true;
    } catch (e) {
      console.warn(`失敗: ${url}（${e.message}）。URL だけのカードになります。`);
    }
  }

  if (changed) {
    const sorted = Object.fromEntries(Object.keys(cache).sort().map((k) => [k, cache[k]]));
    await mkdir(path.dirname(DATA), { recursive: true });
    await writeFile(DATA, JSON.stringify(sorted, null, 2) + '\n');
    console.log(`更新: ${path.relative(ROOT, DATA)}`);
  } else {
    console.log(`新しいカードはありません（記事中のカード ${urls.size} 件）。`);
  }
}

main();

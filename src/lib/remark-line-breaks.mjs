// 段落の中で改行したところを、表示でも改行（<br>）にする。文章のテンポを付けるための改行をそのまま出す。
//
// Markdown の構文を解釈し終えたあとの木を受け取り、段落（paragraph）の中の文字だけを見る。
// 空行（段落の区切り）、箇条書きの項目の間、コード、数式、表、見出しの改行は対象にならない。

function split(node) {
  const lines = node.value.split(/\r?\n/);
  return lines.flatMap((value, i) => {
    const text = value ? [{ type: 'text', value }] : [];
    return i === 0 ? text : [{ type: 'break' }, ...text];
  });
}

export default function remarkLineBreaks() {
  const walk = (node, inParagraph) => {
    if (!node.children) return;
    const inside = inParagraph || node.type === 'paragraph';
    node.children = node.children.flatMap((child) => {
      if (inside && child.type === 'text' && child.value.includes('\n')) return split(child);
      walk(child, inside);
      return [child];
    });
  };
  return (tree) => walk(tree, false);
}

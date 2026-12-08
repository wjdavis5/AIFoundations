import katex from 'katex';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Render inline (\(...\)) and display (\[...\]) LaTeX math segments at build time
 * via KaTeX without touching currency symbols like $100.
 */
export function renderMathHtml(input: string): string {
  const pattern = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g;
  let result = '';
  let lastIndex = 0;

  for (const match of input.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += input.slice(lastIndex, idx);
    }
    const token = match[0];
    const isDisplay = token.startsWith('\\[');
    const expr = token.slice(2, -2);
    try {
      result += katex.renderToString(expr, {
        displayMode: isDisplay,
        throwOnError: true,
        strict: 'warn',
      });
    } catch (err) {
      throw new Error(`KaTeX failed to render "${expr}": ${(err as Error).message}`);
    }
    lastIndex = idx + token.length;
  }

  if (lastIndex < input.length) {
    result += input.slice(lastIndex);
  }
  return result;
}

export function renderPlainWithMath(input: string): string {
  const pattern = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g;
  let result = '';
  let lastIndex = 0;

  for (const match of input.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += escapeHtml(input.slice(lastIndex, idx));
    }
    result += renderMathHtml(match[0]);
    lastIndex = idx + match[0].length;
  }

  if (lastIndex < input.length) {
    result += escapeHtml(input.slice(lastIndex));
  }
  return result;
}

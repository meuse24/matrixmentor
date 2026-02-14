import katex from 'katex';

export function renderKatex(math: string, display = false): string {
  return katex.renderToString(math, { displayMode: display, throwOnError: false });
}

/**
 * Render a string that may contain $...$ for inline math and \\\\ for line breaks.
 * If the string has no $ delimiters, it's treated as pure KaTeX.
 */
export function renderMixed(text: string): string {
  if (!text.includes('$')) {
    // Pure KaTeX (e.g. matrix expressions): keep content intact.
    return renderKatex(text, true);
  }

  // Mixed text + inline math: interpret \\\\ as a line break only outside $...$ blocks.
  let result = '';
  let textBuffer = '';
  let mathBuffer = '';
  let inMath = false;

  const flushText = () => {
    if (textBuffer.length === 0) return;
    result += escapeHtml(textBuffer);
    textBuffer = '';
  };

  const flushMath = () => {
    result += renderKatex(mathBuffer, false);
    mathBuffer = '';
  };

  let i = 0;
  while (i < text.length) {
    if (!inMath && text[i] === '\\' && text[i + 1] === '\\') {
      flushText();
      result += '<br/>';
      i += 2;
      continue;
    }

    if (text[i] === '$') {
      if (inMath) {
        flushMath();
        inMath = false;
      } else {
        flushText();
        inMath = true;
      }
      i += 1;
      continue;
    }

    if (inMath) {
      mathBuffer += text[i];
    } else {
      textBuffer += text[i];
    }
    i += 1;
  }

  if (inMath) {
    // Unclosed $...: render as plain text including delimiters.
    result += escapeHtml(`$${mathBuffer}`);
  } else {
    flushText();
  }

  return result;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

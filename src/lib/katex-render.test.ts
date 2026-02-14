import { describe, expect, it } from 'vitest';
import { renderMixed } from './katex-render';

describe('renderMixed', () => {
  it('renders pure matrix KaTeX without parse errors', () => {
    const input = '\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix} = \\;?';
    const html = renderMixed(input);

    expect(html).not.toContain('katex-error');
    expect(html).toContain('katex-display');
  });

  it('handles mixed text and inline math with a text line break', () => {
    const input = 'Welche Dimension hat die Matrix?\\\\$2 \\times 3$';
    const html = renderMixed(input);

    expect(html).toContain('<br/>');
    expect(html).toContain('Welche Dimension hat die Matrix?');
    expect(html).toContain('katex');
    expect(html).not.toContain('katex-error');
  });

  it('does not split matrix row breaks inside $...$', () => {
    const input = 'Welche Dimension hat die folgende Matrix?\\\\$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$';
    const html = renderMixed(input);
    const lineBreaks = html.match(/<br\/>/g) ?? [];

    expect(lineBreaks).toHaveLength(1);
    expect(html).not.toContain('katex-error');
  });

  it('falls back to escaped text when closing $ is missing', () => {
    const input = 'Hinweis: $a_{12} ist gesucht';
    const html = renderMixed(input);

    expect(html).toContain('Hinweis: ');
    expect(html).toContain('$a_{12} ist gesucht');
    expect(html).not.toContain('katex-error');
  });
});

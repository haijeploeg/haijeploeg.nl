import { defineConfig } from 'astro/config';

// Shiki ships no PromQL grammar; this small one covers what posts use: comments, strings, numbers,
// aggregation and set keywords, and function calls. Metric names and labels stay plain.
const promql = {
  name: 'promql',
  scopeName: 'source.promql',
  patterns: [
    { name: 'comment.line.number-sign.promql', match: '#.*$' },
    { name: 'string.quoted.double.promql', match: '"(?:[^"\\\\]|\\\\.)*"' },
    { name: 'string.quoted.single.promql', match: "'(?:[^'\\\\]|\\\\.)*'" },
    { name: 'constant.numeric.promql', match: '\\b\\d+(?:\\.\\d+)?(?:[smhdwy]|ms)?\\b' },
    { name: 'keyword.operator.promql', match: '\\b(?:by|without|on|ignoring|group_left|group_right|and|or|unless|bool|offset)\\b' },
    { name: 'entity.name.function.promql', match: '\\b[a-z_]+(?=\\s*\\()' },
  ],
};

export default defineConfig({
  site: 'https://haijeploeg.nl',
  trailingSlash: 'always',
  markdown: {
    // Shiki with the css-variables theme: token colours come from --astro-code-* in site.css,
    // which map to the site's own syntax tokens, so code follows the graphite + amber palette.
    shikiConfig: { theme: 'css-variables', langs: [promql] },
  },
});

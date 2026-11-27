// Card per post: a 1200x630 PNG in the site's terminal style, rendered at build time.
// It shows something from inside the post rather than its title: the first code block,
// or, for posts without code, the section headings as `grep '^## '` output.
// Used on the home page, in the /writing/ list and as og:image for link previews.
import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const fontFile = (w: number) => join(process.cwd(), `node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff`);
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 800 }[]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([400, 800].map(async (w) => ({ name: 'JetBrains Mono', data: await readFile(fontFile(w)), weight: w as 400 | 800 }))));

// Same values as the terminal and syntax tokens in public/styles/tokens.css (satori cannot read CSS variables).
const C = { bg: '#141518', fg: '#ececea', muted: '#a7a9ae', rule: '#3a3c42', amber: '#f5a524', string: '#9fd0a3' };

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

const EXT: Record<string, string> = { yaml: 'yaml', yml: 'yaml', bash: 'sh', sh: 'sh', shell: 'sh', go: 'go', python: 'py', py: 'py', sql: 'sql', promql: 'promql', json: 'json', hcl: 'tf', terraform: 'tf', ts: 'ts', js: 'js', text: 'txt' };
const MAX_LINES = 11;
const MAX_COLS = 74; // fits the 1056px content width at 22px

type Line = { text: string; kind: 'code' | 'comment' | 'heading' };
type Content = { command: string; lines: Line[] };

// What the card prints: the first fenced code block, else the ## headings, else nothing.
export function cardContent(slug: string, body: string, file?: string): Content | null {
  const fence = body.match(/^```(\w+)?[^\n]*\n([\s\S]*?)^```/m);
  if (fence) {
    const lang = (fence[1] || 'text').toLowerCase();
    const raw = fence[2].replace(/\s+$/, '').split('\n');
    const shown = raw.slice(0, MAX_LINES);
    while (shown.length && !shown[shown.length - 1].trim()) shown.pop();
    const lines: Line[] = shown.map((l) => ({
      text: l.length > MAX_COLS ? l.slice(0, MAX_COLS - 1) + '…' : l,
      kind: /^\s*(#|\/\/|--\s)/.test(l) ? 'comment' : 'code',
    }));
    if (raw.length > MAX_LINES) lines.push({ text: '…', kind: 'comment' });
    return { command: `cat ${file || `snippet.${EXT[lang] ?? lang}`}`, lines };
  }
  const heads = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim()).slice(0, 7);
  if (heads.length) return { command: `grep '^## ' ${slug}.md`, lines: heads.map((h) => ({ text: `## ${h}`, kind: 'heading' })) };
  return null;
}

// YAML keys in amber and quoted strings in green; everything else plain. Enough to read as code at a glance.
const codeSpans = (text: string): Node[] => {
  const key = text.match(/^(\s*-?\s*)([\w.-]+)(:)(.*)$/);
  if (key) return [el('span', {}, key[1]), el('span', { color: C.amber }, key[2]), el('span', {}, key[3]), ...codeSpans(key[4])];
  return text.split(/("[^"]*")/).filter(Boolean).map((part) => el('span', part.startsWith('"') ? { color: C.string } : {}, part));
};

const lineNode = (l: Line): Node => {
  const style = { display: 'flex', whiteSpace: 'pre', height: 34 };
  if (l.kind === 'comment') return el('div', { ...style, color: C.muted }, l.text || ' ');
  if (l.kind === 'heading') return el('div', { ...style, fontSize: 28, height: 46, fontWeight: 800 }, [el('span', { color: C.amber }, '## '), el('span', {}, l.text.slice(3))]);
  return el('div', style, l.text ? codeSpans(l.text) : ' ');
};

export async function renderCard(p: { slug: string; body: string; description: string; topic: string; date: string; file?: string }) {
  // Satori adds padding and border to width/height (content-box), so the box gets the net size: 1200x630 overall.
  const W = 1200 - 2 * 72;
  const H = 630 - 56 - 48 - 12;
  const content = cardContent(p.slug, p.body, p.file);
  const body = content
    ? [
        el('div', { display: 'flex', width: W, fontSize: 22, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden' }, [
          el('span', { color: C.amber, fontWeight: 800, marginRight: 14 }, 'haije@ploeg:~/writing$'),
          el('span', {}, content.command),
        ]),
        el('div', { display: 'flex', flexDirection: 'column', width: W, fontSize: 22 }, content.lines.map(lineNode)),
      ]
    : [el('div', { display: 'block', width: W, fontSize: 30, lineHeight: 1.45, color: C.fg }, p.description)];

  const tree = el('div', { width: W, height: H, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 72px 48px', background: C.bg, color: C.fg, fontFamily: 'JetBrains Mono', borderBottom: `12px solid ${C.amber}` }, [
    el('div', { display: 'flex', flexDirection: 'column', gap: 24, width: W, overflow: 'hidden' }, body),
    el('div', { display: 'flex', width: W, justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 22, borderTop: `2px solid ${C.rule}`, fontSize: 24 }, [
      el('span', { color: C.amber, fontWeight: 800 }, 'haijeploeg.nl'),
      el('div', { display: 'flex', gap: 32, color: C.muted }, [el('span', {}, p.topic), el('span', {}, p.date)]),
    ]),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png().toBuffer();
}

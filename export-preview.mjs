import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project = path.dirname(fileURLToPath(import.meta.url));
const source = name => fs.readFileSync(path.join(project, 'dist', name), 'utf8');
// Branch-based Pages serves the repository root. Keep one content source in dist/.
const entry = source('index.html').replace(
  /(src|href)="\.\/([^"]+)"/g,
  (_, attribute, asset) => `${attribute}="./dist/${asset}"`
);
fs.writeFileSync(path.join(project, 'index.html'), entry);
// Remove the whole import line: font URLs contain semicolons inside url(...).
const css = source('styles.css').replace(/^@import[^\r\n]*(?:\r?\n|$)/gm, '');
if (!css.trimStart().startsWith(':root{')) throw new Error('Missing root palette in exported CSS.');
const script = source('app.js');
const svgURL = name => 'data:image/svg+xml,' + encodeURIComponent(source(name));
const html = source('index.html')
  .replace('<script src="./theme.js"></script>', () => `<script>${source('theme.js')}</script>`)
  .replace('<link rel="stylesheet" href="./styles.css">', () => `<style>${css}</style>`)
  .replace('<script src="./app.js" defer></script>', () => `<script>document.addEventListener('DOMContentLoaded',()=>{\n${script}\n});</script>`)
  .replaceAll('./favicon.svg', () => svgURL('favicon.svg'))
  .replaceAll('./acolhimento.svg', () => svgURL('acolhimento.svg'));
if (/(?:src|href)="\.\//.test(html)) throw new Error('Unresolved local asset in preview.');
fs.mkdirSync(path.join(project, 'exports'), { recursive: true });
fs.writeFileSync(path.join(project, 'exports', 'VNES-Preview.html'), html);
console.log('Root entry and self-contained preview generated with intact root palette.');

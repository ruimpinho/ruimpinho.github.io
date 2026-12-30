// Runs after the build: writes one HTML file per page, with its own title, description and text,
// so search engines and link previews can read every page without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const SITE = 'https://ruimpinho.github.io';
const outDir = resolve('build/.prerender');

await build({
  logLevel: 'warn',
  ssr: { noExternal: true },
  build: { ssr: 'src/prerender.tsx', outDir, emptyOutDir: true, copyPublicDir: false },
});

// The few browser features the pages read while rendering.
globalThis.window = { matchMedia: () => ({ matches: false }) };
globalThis.localStorage = { getItem: () => null };

const { pages, render } = await import(pathToFileURL(`${outDir}/prerender.js`).href);
const template = await readFile('build/index.html', 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Not found in index.html: ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${value}${after}`);
};

const page = ({ path, title, description, hidden }, body) => {
  const values = [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<meta property="og:title" content=")[^"]*(")/, title],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:url" content=")[^"]*(")/, SITE + path],
    [/(<link rel="canonical" href=")[^"]*(")/, SITE + path],
  ];
  let html = values.reduce((text, [pattern, value]) => swap(text, pattern, escape(value)), template);
  if (hidden) html = html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  return swap(html, /(<div id="root">)(<\/div>)/, body);
};

for (const item of pages) {
  const body = render(item.path).replace(/<svg[\s\S]*?<\/svg>/g, '');
  const parent = pages.some(({ path }) => path !== item.path && path.startsWith(`${item.path}/`));
  const file = item.path === '/' ? 'index' : `${item.path.slice(1)}${parent ? '/index' : ''}`;
  await mkdir(dirname(`build/${file}.html`), { recursive: true });
  await writeFile(`build/${file}.html`, page(item, body));
}

// An unknown address opens this file, and the app then goes to the home page.
await writeFile('build/404.html', page({ ...pages[0], hidden: true }, ''));

const urls = pages.filter(({ hidden }) => !hidden).map(({ path }) => `  <url><loc>${SITE}${path}</loc></url>`);
await writeFile('build/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
await rm(outDir, { recursive: true });
console.log(`${pages.length} pages written`);
// React keeps a message channel open, which would stop the script from ending.
process.exit(0);

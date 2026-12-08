import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(rootDir, 'dist');
const BASE_PREFIX = '/AIFoundations';

const requiredFiles = [
  'index.html',
  'examples/index.html',
  'problem-sets/index.html',
  'labs/index.html',
  'playground/index.html',
  'exams/index.html',
  'capstone/index.html',
  'aima-map/index.html',
  '404.html',
  '.nojekyll',
  'docs/AI201_Foundations_of_AI_Systems_Edition.pdf',
  'docs/AI201_Foundations_of_AI_Systems_Edition.tex',
  'pagefind/pagefind.js',
  ...Array.from({ length: 16 }, (_, w) => `weeks/week-${String(w).padStart(2, '0')}/index.html`),
];

for (const rel of requiredFiles) {
  const full = join(distDir, rel);
  if (!existsSync(full)) {
    throw new Error(`Missing required dist output: ${rel}`);
  }
}

function walkHtml(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function resolveDistTarget(urlPath) {
  const cleanPath = urlPath.split('#')[0].split('?')[0];
  let rel = cleanPath.slice(BASE_PREFIX.length);
  if (rel.startsWith('/')) rel = rel.slice(1);
  if (!rel) return existsSync(join(distDir, 'index.html'));
  const direct = join(distDir, rel);
  if (existsSync(direct) && statSync(direct).isFile()) return true;
  if (existsSync(join(direct, 'index.html'))) return true;
  return false;
}

const htmlFiles = walkHtml(distDir);
if (htmlFiles.length < 20) {
  throw new Error(`Expected >= 20 built HTML files, found ${htmlFiles.length}`);
}

function resolveRelativeDistTarget(fromHtmlFile, target) {
  const cleanTarget = target.split('#')[0].split('?')[0];
  if (!cleanTarget) return true;
  const resolved = resolve(dirname(fromHtmlFile), cleanTarget);
  if (!resolved.startsWith(distDir)) return false;
  if (existsSync(resolved) && statSync(resolved).isFile()) return true;
  if (existsSync(join(resolved, 'index.html'))) return true;
  return false;
}
const forbiddenCdns = [
  'cdn.tailwindcss.com',
  'unpkg.com',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
];

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');

  if (!/<html[^>]*\blang="en"/i.test(html)) {
    throw new Error(`Missing lang="en" on <html> in ${file}`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    throw new Error(`Missing or empty <title> in ${file}`);
  }

  const mainMatches = html.match(/<main\b/gi) || [];
  if (mainMatches.length !== 1) {
    throw new Error(`Expected exactly 1 <main> landmark, found ${mainMatches.length} in ${file}`);
  }

  if (!html.includes('id="main-content"') || !html.includes('href="#main-content"')) {
    throw new Error(`Missing skip link or #main-content target in ${file}`);
  }

  if (!/<h1\b/i.test(html)) {
    throw new Error(`Missing <h1> heading in ${file}`);
  }

  const svgMatches = html.match(/<svg\b[^>]*>/gi) || [];
  for (const svgTag of svgMatches) {
    if (/\brole="img"/i.test(svgTag) && !/\baria-label="/i.test(svgTag)) {
      throw new Error(`<svg role="img"> without aria-label in ${file}: ${svgTag}`);
    }
  }

  for (const cdn of forbiddenCdns) {
    if (html.includes(cdn)) {
      throw new Error(`Forbidden external CDN reference (${cdn}) in ${file}`);
    }
  }

  if (html.includes('katex-error')) {
    throw new Error(`KaTeX render error found in ${file}`);
  }

  // Strip script/style/pre/code/annotation before checking for unrendered LaTeX
  const visibleHtml = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '')
    .replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/gi, '');
  const visibleText = visibleHtml.replace(/<[^>]+>/g, ' ');
  if (/\\\(|\\\[|\$\$/.test(visibleText)) {
    throw new Error(`Unrendered LaTeX math delimiter found in ${file}`);
  }

  const linkHtml = html
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, '<script$1></script>')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');

  for (const match of linkHtml.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('data:') ||
      target.startsWith('#')
    ) {
      continue;
    }

    if (target.startsWith('/')) {
      if (!target.startsWith(`${BASE_PREFIX}/`) && target !== BASE_PREFIX) {
        throw new Error(`Bare root-relative link "${target}" breaks GitHub Pages subpath in ${file}`);
      }
      if (!resolveDistTarget(target)) {
        throw new Error(`Broken internal link "${target}" in ${file}`);
      }
    } else if (!resolveRelativeDistTarget(file, target)) {
      throw new Error(`Broken relative link "${target}" in ${file}`);
    }
  }
}

const weekHtmlPages = Array.from(
  { length: 16 },
  (_, w) => `weeks/week-${String(w).padStart(2, '0')}/index.html`
);

for (const katexPage of ['examples/index.html', 'problem-sets/index.html', 'exams/index.html', ...weekHtmlPages]) {
  const content = readFileSync(join(distDir, katexPage), 'utf8');
  if (!content.includes('class="katex"')) {
    throw new Error(`Expected KaTeX-rendered math in ${katexPage}`);
  }
}

for (const weekPage of weekHtmlPages) {
  const content = readFileSync(join(distDir, weekPage), 'utf8');
  if (!content.includes('data-quick-check')) {
    throw new Error(`Expected QuickCheck quiz in ${weekPage}`);
  }
}

console.log(`Verified ${htmlFiles.length} built HTML pages, subpath links, assets, and KaTeX output.`);

import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDocsDir = resolve(rootDir, 'docs');
const publicDir = resolve(rootDir, 'public');
const destDocsDir = resolve(publicDir, 'docs');

const files = [
  'AI201_Foundations_of_AI_Systems_Edition.pdf',
  'AI201_Foundations_of_AI_Systems_Edition.tex',
];

mkdirSync(destDocsDir, { recursive: true });

for (const file of files) {
  const src = resolve(srcDocsDir, file);
  const dest = resolve(destDocsDir, file);
  if (!existsSync(src)) {
    throw new Error(`Missing source document: ${src}`);
  }
  copyFileSync(src, dest);
}

const nojekyllPath = resolve(publicDir, '.nojekyll');
if (!existsSync(nojekyllPath)) {
  writeFileSync(nojekyllPath, '', 'utf8');
}

console.log(`Synced ${files.length} workbook files to public/docs/`);

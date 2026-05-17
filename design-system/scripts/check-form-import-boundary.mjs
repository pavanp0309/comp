import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(scriptDir, '..');
const formRoot = path.join(packageRoot, 'modules', 'form');
const fileExtensions = new Set(['.ts', '.tsx']);

const blockedImportPatterns = [
  /@\/components\/form/g,
  /['"]\.\.\/.*components\/form/g,
  /['"]\.\/.*components\/form/g,
];

async function collectSourceFiles(dir, acc = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectSourceFiles(fullPath, acc);
      continue;
    }

    if (!fileExtensions.has(path.extname(entry.name))) {
      continue;
    }

    acc.push(fullPath);
  }
  return acc;
}

function getLineColumn(text, index) {
  const lines = text.slice(0, index).split('\n');
  const line = lines.length;
  const column = lines[lines.length - 1].length + 1;
  return { line, column };
}

async function main() {
  const files = await collectSourceFiles(formRoot);
  const violations = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    for (const pattern of blockedImportPatterns) {
      pattern.lastIndex = 0;
      for (const match of content.matchAll(pattern)) {
        const index = match.index ?? 0;
        const { line, column } = getLineColumn(content, index);
        violations.push({
          file: path.relative(packageRoot, file),
          line,
          column,
          value: match[0],
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error('Form import-boundary guard failed. modules/form cannot import components/form:');
    for (const violation of violations) {
      console.error(
        `- ${violation.file}:${violation.line}:${violation.column} -> ${violation.value}`
      );
    }
    process.exit(1);
  }

  console.log('Form import-boundary guard passed.');
}

await main();

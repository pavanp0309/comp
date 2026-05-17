import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(scriptDir, '..');
const scanRoots = [path.join(packageRoot, 'components'), path.join(packageRoot, 'modules')];

const fileExtensions = new Set(['.ts', '.tsx']);
const ignoredFilePatterns = [/\.stories\.tsx?$/, /\.test\.tsx?$/];

const rawPalettePatterns = [
  /\b(?:bg|text|border|fill|stroke|ring|from|via|to)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g,
  /\b(?:bg|text|border)-(?:white|black)\b/g,
  /\b(?:bg|text|border)-(?:white|black)\/\d+\b/g,
  /\b(?:bg|text|border|fill|stroke|ring)-(?:primary|brand|destructive|success|warning|error|info|ring|background|card|popover|inverse|overlay|muted|accent|border|input|default|soft|subtle|dim|rating-\d)\/\d+\b/g,
];

const shouldIgnoreFile = (filePath) =>
  ignoredFilePatterns.some((pattern) => pattern.test(filePath));

async function collectSourceFiles(dir, acc = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectSourceFiles(fullPath, acc);
      continue;
    }

    const ext = path.extname(entry.name);
    if (!fileExtensions.has(ext)) {
      continue;
    }

    if (shouldIgnoreFile(fullPath)) {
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
  const files = [];
  for (const root of scanRoots) {
    await collectSourceFiles(root, files);
  }

  const violations = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');

    for (const pattern of rawPalettePatterns) {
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
    console.error('Raw palette utility classes are not allowed in production source:');
    for (const violation of violations) {
      console.error(
        `- ${violation.file}:${violation.line}:${violation.column} -> ${violation.value}`
      );
    }
    process.exit(1);
  }

  console.log('Raw palette guard passed.');
}

await main();

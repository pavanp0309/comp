import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(scriptDir, '..');
const sourceRoots = [
  path.join(packageRoot, 'components'),
  path.join(packageRoot, 'modules'),
  path.join(packageRoot, 'utils'),
  path.join(packageRoot, 'hooks'),
];

const fileExtensions = new Set(['.ts', '.tsx']);

const blockedPatterns = [
  { name: 'dangerouslySetInnerHTML', regex: /\bdangerouslySetInnerHTML\s*=/g },
  { name: 'innerHTML assignment', regex: /\binnerHTML\s*=/g },
  { name: 'outerHTML assignment', regex: /\bouterHTML\s*=/g },
  { name: 'insertAdjacentHTML', regex: /\binsertAdjacentHTML\s*\(/g },
  { name: 'createContextualFragment', regex: /\bcreateContextualFragment\s*\(/g },
  { name: 'DOMParser', regex: /\bnew\s+DOMParser\s*\(/g },
];

function isIgnoredFile(filePath) {
  return (
    filePath.endsWith('.stories.ts') ||
    filePath.endsWith('.stories.tsx') ||
    filePath.endsWith('.test.ts') ||
    filePath.endsWith('.test.tsx')
  );
}

async function collectSourceFiles(dir, acc = []) {
  try {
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

      if (isIgnoredFile(fullPath)) {
        continue;
      }

      acc.push(fullPath);
    }
  } catch {
    // Skip missing roots.
  }
  return acc;
}

function getLineColumn(text, index) {
  const lines = text.slice(0, index).split('\n');
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1,
  };
}

async function main() {
  const files = [];
  for (const root of sourceRoots) {
    await collectSourceFiles(root, files);
  }

  const violations = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    for (const { name, regex } of blockedPatterns) {
      regex.lastIndex = 0;
      for (const match of content.matchAll(regex)) {
        const index = match.index ?? 0;
        const { line, column } = getLineColumn(content, index);
        violations.push({
          file: path.relative(packageRoot, file),
          line,
          column,
          rule: name,
          value: match[0],
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error('HTML safety guard failed. Raw HTML APIs are blocked in production source:');
    for (const violation of violations) {
      console.error(
        `- ${violation.file}:${violation.line}:${violation.column} [${violation.rule}] -> ${violation.value}`
      );
    }
    console.error(
      '\nUse validated content and safe render paths. Do not use raw HTML injection APIs in source components.'
    );
    process.exit(1);
  }

  console.log('HTML safety guard passed.');
}

await main();

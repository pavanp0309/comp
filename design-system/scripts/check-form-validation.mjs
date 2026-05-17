import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(scriptDir, '..');
const sourceRoots = [path.join(packageRoot, 'components'), path.join(packageRoot, 'modules')];
const fileExtensions = new Set(['.ts', '.tsx']);

const allowedFormHosts = new Set([path.normalize('modules/form/ui/Form.tsx')]);
const formPatterns = [
  { name: '<form>', regex: /<\s*form\b/g },
  { name: '<AriaForm>', regex: /<\s*AriaForm\b/g },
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
    const relativePath = path.normalize(path.relative(packageRoot, file));
    const isAllowedHost = allowedFormHosts.has(relativePath);
    const content = await fs.readFile(file, 'utf8');

    for (const { name, regex } of formPatterns) {
      regex.lastIndex = 0;
      for (const match of content.matchAll(regex)) {
        if (isAllowedHost) {
          continue;
        }

        const index = match.index ?? 0;
        const { line, column } = getLineColumn(content, index);
        violations.push({
          file: relativePath,
          line,
          column,
          rule: name,
          value: match[0],
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error('Form validation guard failed.');
    console.error(
      'Forms must go through modules/form runtime so validation and submit policies stay consistent.'
    );
    for (const violation of violations) {
      console.error(
        `- ${violation.file}:${violation.line}:${violation.column} [${violation.rule}] -> ${violation.value}`
      );
    }
    console.error('\nAllowed host: modules/form/ui/Form.tsx');
    process.exit(1);
  }

  console.log('Form validation guard passed.');
}

await main();

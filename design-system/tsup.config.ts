import path from 'node:path';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'index.ts',
    'components/core/index': 'components/core/index.ts',
    'modules/form/index': 'modules/form/index.ts',
    'modules/form/runtime/index': 'modules/form/runtime/index.ts',
    'modules/form/primitives/index': 'modules/form/primitives/index.ts',
    'modules/form/types/index': 'modules/form/types/index.ts',
    'components/disclosure/index': 'components/disclosure/index.ts',
    'components/navigation/index': 'components/navigation/index.ts',
    'components/overlays/index': 'components/overlays/index.ts',
    'components/layout/index': 'components/layout/index.ts',
    'modules/app-shell/index': 'modules/app-shell/index.ts',
    'modules/data-table/index': 'modules/data-table/index.ts',
    'modules/data-table/simple/index': 'modules/data-table/simple/index.ts',
    'components/data-display/index': 'components/data-display/index.ts',
    'components/date-time/index': 'components/date-time/index.ts',
    'components/feedback-status/index': 'components/feedback-status/index.ts',
    'components/media/index': 'components/media/index.ts',
    'components/sliders-pickers/index': 'components/sliders-pickers/index.ts',
    'utils/index': 'utils/index.ts',
    'hooks/index': 'hooks/index.ts',
    'types/index': 'types/index.ts',
    'constants/index': 'constants/index.ts',
  },

  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  treeshake: true,
  sourcemap: true,
  clean: true,
  target: 'es2022',

  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@tanstack/react-table',
    'zustand',
    '@internationalized/date',
    'react-aria-components',
    'lucide-react',
    'clsx',
    'tailwind-merge',
    'vlitejs',
    '@splidejs/react-splide',
    '@splidejs/splide',
    '@splidejs/splide-extension-auto-scroll',
  ],

  noExternal: [],

  esbuildOptions(options) {
    options.jsx = 'automatic';
    options.jsxImportSource = 'react';
    options.alias = {
      '@': path.resolve(__dirname, '.'),
    };
    options.loader = { ...options.loader, '.css': 'text' };
  },

  onSuccess: async () => {
    const fs = await import('node:fs/promises');

    // Copy design token CSS files to dist/tokens/
    const copyTokenDirectory = async (relativeDir = '') => {
      const sourceDir = path.join('./tokens', relativeDir);
      const targetDir = path.join('./dist/tokens', relativeDir);
      const entries = await fs.readdir(sourceDir, { withFileTypes: true });
      await fs.mkdir(targetDir, { recursive: true });
      for (const entry of entries) {
        const childRelativePath = path.join(relativeDir, entry.name);
        if (entry.isDirectory()) {
          await copyTokenDirectory(childRelativePath);
        } else if (entry.name.endsWith('.css')) {
          await fs.copyFile(
            path.join('./tokens', childRelativePath),
            path.join('./dist/tokens', childRelativePath)
          );
        }
      }
    };
    await copyTokenDirectory();
    console.log('CSS tokens copied to dist/tokens/');
  },
});

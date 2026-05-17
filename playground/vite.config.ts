import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

const workspaceRoot = fileURLToPath(new URL('..', import.meta.url));
const designSystemRoot = resolve(workspaceRoot, 'design-system');

export default defineConfig({
  resolve: {
    alias: [
      // Resolve internal design-system source aliases like "@/utils".
      { find: /^@\//, replacement: `${designSystemRoot}/` },
      // Source-level aliases for workspace development (true HMR, no dist rebuild required).
      {
        find: '@d4ai/x1compoenents/core',
        replacement: resolve(designSystemRoot, 'components/core/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/data-display',
        replacement: resolve(designSystemRoot, 'components/data-display/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/date-time',
        replacement: resolve(designSystemRoot, 'components/date-time/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/navigation',
        replacement: resolve(designSystemRoot, 'components/navigation/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/overlays',
        replacement: resolve(designSystemRoot, 'components/overlays/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/disclosure',
        replacement: resolve(designSystemRoot, 'components/disclosure/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/sliders-pickers',
        replacement: resolve(designSystemRoot, 'components/sliders-pickers/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/feedback-status',
        replacement: resolve(designSystemRoot, 'components/feedback-status/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/layout',
        replacement: resolve(designSystemRoot, 'components/layout/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/media',
        replacement: resolve(designSystemRoot, 'components/media/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/app-shell',
        replacement: resolve(designSystemRoot, 'modules/app-shell/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/form',
        replacement: resolve(designSystemRoot, 'modules/form/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/form/runtime',
        replacement: resolve(designSystemRoot, 'modules/form/runtime/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/form/primitives',
        replacement: resolve(designSystemRoot, 'modules/form/primitives/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/form/types',
        replacement: resolve(designSystemRoot, 'modules/form/types/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/data-table/simple',
        replacement: resolve(designSystemRoot, 'modules/data-table/simple/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/data-table',
        replacement: resolve(designSystemRoot, 'modules/data-table/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/utils',
        replacement: resolve(designSystemRoot, 'utils/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/hooks',
        replacement: resolve(designSystemRoot, 'hooks/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/types',
        replacement: resolve(designSystemRoot, 'types/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/constants',
        replacement: resolve(designSystemRoot, 'constants/index.ts'),
      },
      {
        find: '@d4ai/x1compoenents/tokens',
        replacement: resolve(designSystemRoot, 'tokens/index.css'),
      },
      { find: '@d4ai/x1compoenents', replacement: resolve(designSystemRoot, 'index.ts') },
    ],
  },
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  optimizeDeps: {
    // Keep workspace package out of prebundle so source edits are hot-reloaded.
    exclude: ['@d4ai/x1compoenents'],
  },
  ssr: {
    // Ensure SSR dev/build also processes all local package subpaths through Vite.
    noExternal: [/^@D4AI\/design-system(?:\/.*)?$/],
  },
  server: {
    fs: {
      // Allow serving workspace sibling package during local development
      allow: ['..', '../design-system'],
    },
    // Windows + monorepo sibling folders can miss native file events; polling makes HMR consistent.
    watch: {
      usePolling: true,
      interval: 120,
    },
  },
});

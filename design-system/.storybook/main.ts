import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(dirname, '..');

const config: StorybookConfig = {
  stories: [
    '../tokens/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../modules/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../blocks/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  core: {
    disableTelemetry: true,
  },
  framework: '@storybook/react-vite',
  async viteFinal(baseConfig) {
    const existingPlugins = Array.isArray(baseConfig.plugins)
      ? baseConfig.plugins
      : baseConfig.plugins
        ? [baseConfig.plugins]
        : [];

    const existingAlias = baseConfig.resolve?.alias;
    const alias = Array.isArray(existingAlias)
      ? [...existingAlias, { find: '@', replacement: projectRoot }]
      : { ...(existingAlias ?? {}), '@': projectRoot };

    return {
      ...baseConfig,
      plugins: [...existingPlugins, tailwindcss()],
      resolve: {
        ...baseConfig.resolve,
        alias,
      },
    };
  },
};

export default config;

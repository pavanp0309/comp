import type { Preview } from '@storybook/react-vite';
import './preview.css';

const preview: Preview = {
  tags: ['test'],
  globalTypes: {
    themeMode: {
      name: 'Theme',
      description: 'Preview mode for token theme scopes',
      defaultValue: 'light',
      toolbar: {
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const mode = context.globals.themeMode;
      if (typeof document !== 'undefined') {
        const root = document.documentElement;
        root.classList.remove('theme-dark');
        if (mode === 'dark') {
          root.classList.add('theme-dark');
        }
      }
      return Story();
    },
  ],
  parameters: {
    options: {
      storySort: {
        order: [
          'Welcome',
          'Getting Started',
          'Foundations',
          [
            'Accessibility',
            'Colors',
            'Theming',
            'Motion',
            'Radii',
            'Shadows',
            'Spacing',
            'Typography',
          ],
          'Core',
          'DataTable',
          'Form',
          'Navigation',
          'Overlays',
          'Layout',
          'Data Display',
          'Patterns',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;

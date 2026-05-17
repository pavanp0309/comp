import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import './manager.css';

addons.setConfig({
  theme: create({
    brandTitle: 'X1 Design System',
    brandTarget: '_self',
  }),
});

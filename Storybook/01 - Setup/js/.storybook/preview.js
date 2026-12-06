import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

// Every story file imports this preview to create its meta
export default definePreview({
  addons: [addonA11y(), addonDocs()]
});

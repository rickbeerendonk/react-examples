import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  // Where Storybook finds the stories
  stories: ['../src/**/*.stories.js'],
  // docs: the Docs page per component; a11y: the Accessibility panel
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite'
});

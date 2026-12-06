/*! European Union Public License version 1.2 !*/
/*! Copyright © 2025 Rick Beerendonk          !*/

import preview from '../../.storybook/preview';
import Greeting from './Greeting';

// 1. meta: the component that all stories in this file show
const meta = preview.meta({
  title: 'Components/Greeting',
  component: Greeting,
  // Adds a Docs page with a props table
  tags: ['autodocs']
});

// 2. A story: the component with one set of props (args)
export const WithName = meta.story({
  args: {
    name: 'Storybook'
  }
});

// 3. Without a name, Greeting renders nothing
export const WithoutName = meta.story({});

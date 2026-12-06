/*! European Union Public License version 1.2 !*/
/*! Copyright © 2021 Rick Beerendonk          !*/

import preview from '../../.storybook/preview';
import { GreetingEditor } from './GreetingEditor';

const meta = preview.meta({
  title: 'Containers/GreetingEditor',
  component: GreetingEditor,
  tags: ['autodocs']
});

// No args: GreetingEditor has no props and keeps its own state
export const Default = meta.story({});

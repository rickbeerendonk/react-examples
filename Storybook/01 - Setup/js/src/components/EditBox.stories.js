/*! European Union Public License version 1.2 !*/
/*! Copyright © 2025 Rick Beerendonk          !*/

import { fn } from 'storybook/test';

import preview from '../../.storybook/preview';
import EditBox from './EditBox';

const meta = preview.meta({
  title: 'Components/EditBox',
  component: EditBox,
  tags: ['autodocs']
});

// fn(): a spy; each call shows in the Actions panel
export const WithValue = meta.story({
  args: {
    value: 'Storybook',
    onChange: fn()
  }
});

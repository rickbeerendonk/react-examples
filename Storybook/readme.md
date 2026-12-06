# Storybook

[Storybook](https://storybook.js.org) 11 shows one component at a time, outside the app, in every state you write a story for.

## Examples

- `01 - Setup`: three components with stories in Component Story Format 4 (`preview.meta()` and `meta.story()`), a Docs page per component (`addon-docs`), and the Accessibility panel (`addon-a11y`).

## Run

Install the dependencies once in the repository root (`npm install`), then start the example with the default build task, or in its folder:

- `npm run storybook`: Storybook on http://localhost:6006
- `npm run app`: the app itself, without Storybook

## New Project

Run `npm create storybook@latest` in the root folder of a Vite project. It adds the configuration in `.storybook/`, example stories, and the `storybook` script.

## Licence

European Union Public Licence version 1.2

## Copyright

Copyright © 2017-2026 Rick Beerendonk

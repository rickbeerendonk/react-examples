/*! European Union Public License version 1.2 !*/
/*! Copyright © 2019 Rick Beerendonk          !*/

import { useEffect, useLayoutEffect, useState } from 'react';
import type { ChangeEvent } from 'react';

function GreetingEditor() {
  const [name, setName] = useState('World');
  useLayoutEffect(function LayoutEffectError() {
    if (name === 'layoutEffectError') {
      throw new Error('layoutEffectError');
    }

    return () => {
      if (name === 'cleanLayoutEffectError') {
        throw new Error('cleanLayoutEffectError');
      }
    };
  });

  useEffect(function EffectError() {
    // 1. Effect: throws after React has updated the screen
    if (name === 'effectError') {
      throw new Error('effectError');
    }

    return () => {
      // 2. Cleanup: throws before the next Effect runs
      if (name === 'cleanEffectError') {
        throw new Error('cleanEffectError');
      }
    };
  });

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    //throw Error('wrong!');
    setName(e.target.value);
  }

  // 3. Render: throws while React calls the component
  if (name === 'renderException') {
    throw new Error('render exception');
  }

  return (
    <>
      <input onChange={handleChange} value={name} />
      <h1>Hello {name}!</h1>
      <ul style={{ color: 'darkgrey' }}>
        <li>layoutEffectError</li>
        <li>cleanLayoutEffectError [during next render]</li>
        <li>effectError</li>
        <li>cleanEffectError [during next render]</li>
        <li>renderException</li>
      </ul>
    </>
  );
}

export default GreetingEditor;

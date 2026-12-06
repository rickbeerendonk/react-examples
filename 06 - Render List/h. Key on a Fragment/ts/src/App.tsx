/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

/// <reference lib="es2023.array" />

import { Fragment, useState } from 'react';

const stops = [
  { id: 'nl-ut', city: 'Utrecht', platform: '5' },
  { id: 'nl-dt', city: 'Delft', platform: '2' }
];

export default function App() {
  const [reversed, setReversed] = useState(false);
  const shown = reversed ? stops.toReversed() : stops;

  return (
    <>
      <button onClick={() => setReversed(r => !r)}>Reverse</button>
      <dl>
        {shown.map(stop => (
          // 1. Two elements per stop: the short form <></> takes no key
          // 2. <Fragment key> groups them and carries the key
          <Fragment key={stop.id}>
            <dt>{stop.city}</dt>
            <dd>
              Platform {stop.platform} <input placeholder="Note" />
            </dd>
          </Fragment>
        ))}
      </dl>
    </>
  );
}

// Result: after Reverse, each note stays with its city; no extra DOM element

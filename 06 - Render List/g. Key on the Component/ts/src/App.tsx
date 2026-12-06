/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

/// <reference lib="es2023.array" />

import { useState } from 'react';

const stops = [
  { id: 'nl-ut', city: 'Utrecht' },
  { id: 'nl-dt', city: 'Delft' }
];

type StopProps = { city: string };

// 1. No key on the <li>: Stop is not the item of the array
function Stop({ city }: StopProps) {
  return (
    <li>
      {city} <input placeholder="Note" />
    </li>
  );
}

export default function App() {
  const [reversed, setReversed] = useState(false);
  const shown = reversed ? stops.toReversed() : stops;

  return (
    <>
      <button onClick={() => setReversed(r => !r)}>Reverse</button>
      <ul>
        {shown.map(stop => (
          // 2. The key goes on the element that map() returns
          <Stop key={stop.id} city={stop.city} />
        ))}
      </ul>
    </>
  );
}

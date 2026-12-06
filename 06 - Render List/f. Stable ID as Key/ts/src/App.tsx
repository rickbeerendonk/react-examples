/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

import { useState } from 'react';

// 1. Make the ID once, when the item is created
function createStop(city: string) {
  return { id: crypto.randomUUID(), city };
}

const firstStops = [createStop('Utrecht'), createStop('Delft')];

export default function App() {
  const [stops, setStops] = useState(firstStops);

  function addAtTop() {
    // 2. A new stop gets a new ID; the others keep theirs
    setStops(s => [createStop('Amsterdam'), ...s]);
  }

  return (
    <>
      <button onClick={addAtTop}>Add Amsterdam at Top</button>
      <ul>
        {stops.map(stop => (
          // 3. The key is the stop's own ID, not its position
          <li key={stop.id}>
            {stop.city} <input placeholder="Note" />
          </li>
        ))}
      </ul>
    </>
  );
}

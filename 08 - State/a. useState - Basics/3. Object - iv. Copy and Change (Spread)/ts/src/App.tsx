/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

import { useState } from 'react';
import type { ChangeEvent } from 'react';

export default function App() {
  // 1. One object with two fields
  const [person, setPerson] = useState({ name: 'Anna', city: 'Utrecht' });

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    // 2. Copy every field with ..., then change one
    setPerson({ ...person, name: e.target.value });
  }

  return (
    <>
      <input onChange={handleChange} value={person.name} />
      <h1>
        {person.name} lives in {person.city}
      </h1>
    </>
  );
}

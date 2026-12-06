/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

import type { ChangeEvent } from 'react';

export default function App() {
  let name = 'React';

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    name = e.target.value;
    console.log(name);
  }

  return (
    <>
      <input onChange={handleChange} />
      <h1>Hello {name}!</h1>
    </>
  );
}

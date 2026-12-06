/*! European Union Public License version 1.2 !*/
/*! Copyright © 2018 Rick Beerendonk          !*/

import { useLayoutEffect, useRef, useState } from 'react';

function GreetingEditor() {
  // 1. An empty box: { current: null }
  const inputRef = useRef(null);
  const [name, setName] = useState('World');

  // 3. After the commit, before the paint: select the text
  useLayoutEffect(() => inputRef.current.select(), [] /* Only run on mount */);

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <>
      {/* 2. React puts the <input> node in the box */}
      <input onChange={handleChange} ref={inputRef} value={name} />
      {name && <h1>Hello {name}!</h1>}
    </>
  );
}

export default GreetingEditor;

/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

function Sum({ first, second = 1 }) {
  return (
    <h1>
      {first} + {second} = {first + second}
    </h1>
  );
}

export default Sum;

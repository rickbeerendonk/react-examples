/*! European Union Public License version 1.2 !*/
/*! Copyright © 2019 Rick Beerendonk          !*/

export default function App() {
  const names = ['Anna', 'Ben', 'Clara'];

  return (
    <>
      <h1>Greetings</h1>
      <ul>
        {
          // Prefer map (instead of for-loops):
          (function () {
            const result = [];
            for (const name of names) {
              result.push(<li key={name}>Hello {name}</li>);
            }
            return result;
          })()
        }
      </ul>
    </>
  );
}

/*! European Union Public License version 1.2 !*/
/*! Copyright © 2020 Rick Beerendonk          !*/

export default function App() {
  const names = ['Anna', 'Ben', 'Clara'];

  return (
    <>
      <h1>Greetings</h1>
      <ol>
        {
          // Prefer map (instead of for-loops):
          names.map((name, index) => (
            <li key={name} value={index}>
              Hello {name}
            </li>
          ))
        }
      </ol>
    </>
  );
}

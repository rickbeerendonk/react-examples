/*! European Union Public License version 1.2 !*/
/*! Copyright © 2020 Rick Beerendonk          !*/

export default function App() {
  const names = new Set(['Anna', 'Ben', 'Clara']);

  return (
    <>
      <h1>List</h1>
      <ul>
        {Array.from(names, name => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
}

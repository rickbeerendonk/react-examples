/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

export default function App() {
  const count = 0;

  return (
    <>
      <h1>Cart</h1>
      {/* A boolean on the left: false shows nothing */}
      {count > 0 && <p>You have {count} items</p>}
    </>
  );
}

/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

interface GreetingProps {
  name: string;
}

function Greeting(props: GreetingProps) {
  // Uncaught TypeError: Cannot assign to read only property 'name'
  props.name = 'Anna';

  return <h1>Hello {props.name}!</h1>;
}

export default Greeting;

/*! European Union Public License version 1.2 !*/
/*! Copyright © 2020 Rick Beerendonk          !*/

import React, { Children, cloneElement } from 'react';

import { GreetingProps } from './Greeting';

interface ListProps {
  children:
    React.ReactElement<GreetingProps> | React.ReactElement<GreetingProps>[];
  greet?: string;
}

function List(props: ListProps) {
  return (
    <ul>
      {/* 1. Walk over the children */}
      {Children.map(props.children, (child, i) => (
        <li key={i}>
          {child.props.greet
            ? // 2. A child with its own greet stays as it is
              child
            : // 3. A child is read-only: clone it to change its props.
              //    New props (2nd argument) overwrite existing props.
              cloneElement(child, { greet: props.greet })}
        </li>
      ))}
    </ul>
  );
}

export default List;

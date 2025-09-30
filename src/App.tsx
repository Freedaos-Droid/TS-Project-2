import { useState } from 'react'
import React from "react";




// Step 1: Define a type for the props
// 'name' is expected to be a string, so we declare that explicitly
type GreetingProps = {
  name: string;
};

// Step 2: Add the props type to the component definition
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;



import React, { Component } from "react";





// Step 1: Define types for props and state
// Props: no props are passed, so we'll use an empty object {}
// State: has a single key 'count' which is a number
type CounterProps = {};
type CounterState = {
  count: number;
};

// Step 2: Add the generic types <Props, State> to Component
class Counter extends Component<CounterProps, CounterState> {
  // Step 3: Initialize state with the correct type
  state: CounterState = {
    count: 0,
  };

  // Step 4: Ensure increment method respects type safety
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;


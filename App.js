import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>React Counter</h1>
      <div className="counter-display">
        <span className="count">{count}</span>
      </div>
      <div className="button-group">
        <button onClick={decrement} className="btn decrement">
          -
        </button>
        <button onClick={reset} className="btn reset">
          Reset
        </button>
        <button onClick={increment} className="btn increment">
          +
        </button>
      </div>
    </div>
  );
}

export default App;

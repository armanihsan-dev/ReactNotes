import React, { useState } from 'react';

const Counter = ({ name }) => {
  const [counterValue, setCounterValue] = useState(0);
  return (
    <>
      <h1 className="mt-6">{name}</h1>
      <div className="flex gap-4 items-center">
        <button
          className="bg-indigo-400 px-4 py-1 rounded"
          onClick={() => setCounterValue(counterValue + 1)}
        >
          +
        </button>
        <h1>Counter value : {counterValue}</h1>
        <button
          className="bg-indigo-400 px-4 py-1 rounded"
          onClick={() => setCounterValue(counterValue - 1)}
        >
          -
        </button>
      </div>
    </>
  );
};

export default Counter;

import { useState } from 'react';

export const ReactCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>React: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
    </div>
  );
};

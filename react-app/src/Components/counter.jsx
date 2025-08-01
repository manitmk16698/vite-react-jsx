import { useState, useEffect } from "react";

const  Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count updated to", count);
  }, [count]);

  return (
    <div className="border p-4">
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;

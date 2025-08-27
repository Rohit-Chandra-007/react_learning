import {useState, useEffect} from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("🔄 Count updated:", count);
  }, [count]); // runs whenever "count" changes

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default Counter;

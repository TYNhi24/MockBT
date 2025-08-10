import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const tang = () => {
    setCount(count + 1);
  };

  const giam = () => {
    setCount(count - 1);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h2>Counter</h2>
      <h1>{count}</h1>
      <button style={{ marginRight: "10px" }} onClick={giam}>
        -
      </button>
      <button onClick={tang}>+</button>
    </div>
  );
}

export default Counter;

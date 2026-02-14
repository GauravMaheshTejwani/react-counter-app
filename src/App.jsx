import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2>You have clicked {count} times</h2>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click me
      </button>
    </div>
  );
}

export default App;

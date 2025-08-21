import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function updateCount() {
    console.log("update count");
    setCount(count + 1);
  }

  return (
    <div>
      <p>Klik: {count}</p>
      <button onClick={updateCount}>Hvor mange gange har du klikket?</button>
    </div>
  );
}

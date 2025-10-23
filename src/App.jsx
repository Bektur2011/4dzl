import { useEffect, useState } from "react";


function App() {
const [count, setCount] = useState(0);

  useEffect(() => {
    if (count <= 0) return;

    const timer = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <>
          <h1>{count}</h1>
        <button onClick={() => setCount(prev => prev + 1)}>+1</button>

    </>
  )
}

export default App

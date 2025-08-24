import { useContext } from "react";
import { CounterContext } from "../context/sampleContext";

function Counter() {
  const { count, setCount } = useContext(CounterContext);

  return (
    <button onClick={() => setCount((count) => count + 1)}>
      count is {count}
    </button>
  );
}

export default Counter;

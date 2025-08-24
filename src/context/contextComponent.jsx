import { useState } from "react";
import { CounterContext } from "./sampleContext.js";

function ContextComponent({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
}

export default ContextComponent;

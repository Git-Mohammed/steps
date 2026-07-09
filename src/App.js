import { useState } from "react";

export default function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <div>
      <div className="step">
        <button onClick={() => setStep((s) => s - 1)}>-</button>
        <span>Step: {step} </span>
        <button onClick={() => setStep((s) => s + 1)}>+</button>
      </div>

      <div className="counter">
        <button onClick={() => setCount((c) => c - step)}>-</button>
        <span>Counter: {count} </span>
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>

      <p>
        <span>
          {count === 0 ? "Today is " : `${count} days from today is `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}

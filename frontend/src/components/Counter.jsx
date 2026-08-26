  import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
  setCount(prevCount => Math.max(0, prevCount - 1));
};

  return (
      <div className="mx-auto text-center p-6 border rounded-xl shadow-md bg-white w-full max-w-sm space-y-4">
      <h1 className="text-xl font-bold text-gray-800">
        Counter: <span className="text-blue-600">{count}</span>
      </h1>
      <div className="flex gap-2">
        <button
          onClick={increase}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium transition"
        >
          Increase
        </button>
        <button
          onClick={decrease}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm font-medium transition"
        >
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Counter;
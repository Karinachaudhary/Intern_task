import { useState } from "react";

function InputHandler() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
<div className="mx-auto text-center p-6 border rounded-xl shadow-md bg-white w-full max-w-md space-y-4">z
      <h2 className="text-xl font-bold text-gray-800">Live Input Handler</h2>
      {/* Input */}
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {/* Readonly Textarea */}
      <textarea
        value={text}
        readOnly
        rows="4"
        className="w-full border p-2 rounded bg-gray-50 text-gray-700 resize-none"
      />
      <p className="text-sm font-medium text-gray-600">
        You typed: <span className="font-bold text-gray-900">{text || "..."}</span>
      </p>
    </div>
  )
}

export default InputHandler;
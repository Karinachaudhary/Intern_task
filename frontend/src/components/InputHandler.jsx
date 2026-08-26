import { useState } from "react";

function InputHandler() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <h2>Live Input</h2>

      <input className="border rounded-lg p-2 shadow"
        type="text"
        placeholder="Type here"
        value={text}
        onChange={handleChange}
      />

      <textarea
        value={text}
        readOnly
        rows="5"
        cols="40"
      />

      <p>You typed: {text}</p>
    </div>
  );
}

export default InputHandler;
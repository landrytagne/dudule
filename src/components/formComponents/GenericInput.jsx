import React from "react";

export default function GenericInput({ constante, callback, title, type }) {
  return (
    <div>
      <label htmlFor={constante} className="block mb-2">
        {title}: {""}
      </label>
      <input
        type={type}
        id={constante}
        value={constante}
        onChange={(e) => callback(e.target.value)}
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
    </div>
  );
}

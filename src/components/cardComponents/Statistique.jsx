import React, { useState } from "react";

export default function Statistique({ stat, value, unit }) {
  const [statvalue, setvStatvalue] = useState(value);

  return (
    <div className="flex justify-between">
      <p className="font-bold">{stat}</p>
      <div className="flex">
        <div
          className="cursor-pointer"
          onClick={() => setvStatvalue(statvalue - 2)}
        >
          🔽
        </div>
        <p>
          {statvalue} {unit}
        </p>
        <div
          className="cursor-pointer"
          onClick={() => setvStatvalue(statvalue + 2)}
        >
          🔼
        </div>
      </div>
    </div>
  );
}

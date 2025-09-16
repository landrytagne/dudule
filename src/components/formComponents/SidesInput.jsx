import React, { useEffect, useState } from "react";
import { useFetchers } from "react-router-dom";

export default function SidesInput({ side, setSide }) {
  const url = "https://la-taverne.ducompagnon.fr/api/classes";
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchSides();
  }, []);

  async function fetchSides() {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error, status: ${response.status}`);
      }
      const data = await response.json();
      // console.log(data);
      setClasses(data);
    } catch (error) {
      console.error("Error fetching sides :", error);
    }
  }
  return (
    <div>
      <label htmlFor="side" className="block mb-2">
        Coté de la force {""}
      </label>
      <select
        name="side"
        id="side"
        value={side}
        onChange={(e) => setSide(e.target.value)}
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      >
        <option value="">🔽Choisisez un coté🔽</option>
        {classes.map((classes) => (
          <option key={classes.id} value={classes.side}>
            {""}
            {classes.side}
          </option>
        ))}
      </select>
    </div>
  );
}

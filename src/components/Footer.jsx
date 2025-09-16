//imports
import React, { useContext } from "react";
import { CharactersContext } from "../context/CharactersContext";

export default function Footer() {
  // la logique

  const { valeurTest } = useContext(CharactersContext);

  return (
    // la vue retournée
    <footer className="p-4 mt-3 border-2 border-t-2 customShadow">
      <div className="container mx-auto text-center">
        <p>Footer de mon projet taverne des Fighters !!!</p>
        <p>Valeur Test : {valeurTest}</p>
      </div>
    </footer>
  );
}

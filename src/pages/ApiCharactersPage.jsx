import React, { useEffect, useState,useContext } from "react";
import Card from "../components/Card";
import { CharactersContext } from "../context/CharactersContext";

export default function ApiCharactersPage() {
  const { apiCharacters } = useContext(CharactersContext);
  const [bateau, setBateau] = useState(0);
  

  return (  
    <div>
      <h1 className="mb-6 text-4xl text-center">Tous les Personnages</h1>
      <p
        className="cursor-pointer"
        onClick={() => {
          setBateau(bateau + 1);
        }}
      >
        Valeur bateau = {bateau}
      </p>
      <div className="flex flex-wrap justify-center gap-8">
        {apiCharacters.map((oneCharacter) => (
          <Card key={oneCharacter.id} Character={oneCharacter} />
        ))}
      </div>
    </div>
  );
}

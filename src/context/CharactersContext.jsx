// CharactersContext.js
import { nanoid } from "nanoid";
import React, { createContext, useState, useEffect } from "react";

export const CharactersContext = createContext();

const CharactersContextProvider = ({ children }) => {
  const [valeurTest, setValeurTest] = useState(128);

  function doubleValeurTest() {
    setValeurTest(valeurTest * 2);
  }

  const [hardCharacters, setHardCharacters] = useState([]);
  const [apiCharacters, setApiCharacters] = useState([]);
  const [localCharacters, setLocalCharacters] = useState([]);

  const pathImg = "src/assets/images/personnages/";

  function addHardCharacters() {
    setHardCharacters([
      {
        id: nanoid(6),
        image: pathImg + "heros.jpg",
        name: "Kikisan",
        health: 50,
        magic: 40,
        power: 30,
        from: "manualDatas",
        side: "light",
      },
      {
        id: nanoid(6),
        image: pathImg + "magicienne.jpg",
        name: "Dudulle",
        health: 60,
        magic: 50,
        power: 35,
        from: "manualDatas",
        side: "light",
      },
    ]);
  }

  async function addApiCharacters() {
    const url = "https://la-taverne.ducompagnon.fr/api/personnages";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`probleme de connexion au http : ${response.status}`);
      }
      const data = await response.json();
      console.log(data);
      setApiCharacters(data);

      const characterswithImgPath = data.map((character) => ({
        ...character,
        image: `${pathImg}${character.image}`,
        from: "apiDatas",
        side: character.side_name,
        id: nanoid(6),
      }));
      setApiCharacters(characterswithImgPath);
    } catch (error) {
      console.error("Erreur lors de la récupération des données : ", error);
    }
  }

  function addLocalCharacters() {
    setLocalCharacters(JSON.parse(localStorage.getItem("characters")) || []);
  }

  useEffect(() => {
    addHardCharacters();
    addApiCharacters();
    addLocalCharacters();
  }, []);

  return (
    <CharactersContext.Provider
      value={{
        valeurTest,
        setValeurTest,
        doubleValeurTest,
        hardCharacters,
        setHardCharacters,
        apiCharacters,
        setApiCharacters,
        localCharacters,
        setLocalCharacters,
      }}
    >
      {children}
    </CharactersContext.Provider>
  );
};

export default CharactersContextProvider;

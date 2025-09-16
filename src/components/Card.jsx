import React, { useState } from "react";
import Statistique from "./cardComponents/Statistique";
import { Value } from "sass";
import Buttons from "./Buttons";

export default function Card({ Character }) {
  console.table({ Character });
  const allstat = [
    { stat: "Santé", value: Character.health, unit: "Pv" },
    { stat: "Magie", value: Character.magic, unit: "PM" },
    { stat: "Puissance", value: Character.power, unit: "Atk" },
  ];
  return (
    <div className={`flex flex-col border-2 border-neutral-500 w-[250px] h-[400px] rounded-xl overflow-hidden ${Character.side}Shadow`}>
      <div className="w-[250px] h-[250px] overflow-hidden">
        <img
          src={Character.image}
          alt={Character.name}
          className="object-cover duration-300 hover:scale-105"
        />
      </div>

      <div className="p-2">
        <div className="flex justify-between items-center">
          <div className="w-6"></div>{/* Placeholder for future use */}
          <p className="text-xl text-center font-bold">{Character.name}</p>
          <p className="text-xs text-gray-400 opacity-80">{Character.from}</p>
        </div>
        <div className="flex flex-col">
          {allstat.map((oneStat, index) => (
            <Statistique
              key={index}
              stat={oneStat.stat}
              value={oneStat.value}
              unit={oneStat.unit}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <Buttons color="bg-blue-500">Attaquer</Buttons>
          <Buttons color="bg-orange-500">Défendre</Buttons>
        </div>
      </div>
    </div>
  );
}

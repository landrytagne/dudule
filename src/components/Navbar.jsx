import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navItems = [
    { text: "Accueil", path: "/" },
    { text: "ApiCombattants", path: "/ApiCombattants" },
    { text: "Combattants Locaux", path: "/combattants.locaux" },
  ];
  return (
    <nav className="p-4 mb-3 border-2 border-b customShadow">
      <div className="container flex justify-between mx-auto">
        <Link to="/">La taverne des Combattants</Link>
        <div className="flex gap-3">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `text-xl ${isActive ? "underline font-bold" : ""}`
              }
            >
              {item.text}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

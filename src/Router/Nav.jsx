import React from "react";
import { NavLink } from "react-router";

const Nav = () => {
  return (
    <div  className="w-full h-20 bg-gradient-to-r from-slate-800 via-green-900 to-slate-800 shadow-lg px-10 flex justify-between items-center">
      <h1 className="text-3xl font-extrabold text-white tracking-wide italic">Recipes</h1>
      <nav className="flex gap-10 text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition-colors duration-300 ${
              isActive
                ? "text-white font-semibold border-b-2 border-cyan-400 pb-1"
                : "text-white hover:text-green-400"
            }`
          }
        >
          Home{" "}
        </NavLink>

        <NavLink
          to="/chef"
          className={({ isActive }) =>
            `transition-colors duration-300 ${
              isActive
                ? "text-white font-semibold border-b-2 border-cyan-400 pb-1"
                : "text-gray-300 hover:text-green-400"
            }`
          }
        >
          Chef{" "}
        </NavLink>

        <NavLink
          to="/add"
          className={({ isActive }) =>
            `transition-colors duration-300 ${
              isActive
                ? "text-white font-semibold border-b-2 border-cyan-400 pb-1"
                : "text-gray-300 hover:text-green-400"
            }`
          }
        >
          Add Recipe{" "}
        </NavLink>
      </nav>

      <div>
        <p className="text-white">Singin</p>
      </div>
    </div>
  );
};

export default Nav;

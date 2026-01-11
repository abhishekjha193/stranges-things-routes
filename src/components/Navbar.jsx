import React from "react";
import { Link, Links, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black border-b-2 border-red-400 shadow-[0_0_20px_rgba(220,38,38,0.6)] absolute w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-7 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-widest text-red-600 font-serif">
          <NavLink to="/">
            {" "}
            ST<span className="text-white">H</span>{" "}
          </NavLink>
        </h1>

        <ul className="hidden md:flex space-x-8 text-gray-300 font-semibold">
          <li className="hover:text-red-600 transition duration-300 cursor-pointer">
            <NavLink to="/">Home</NavLink>
          </li>
          <li className="hover:text-red-600 transition duration-300 cursor-pointer">
            <NavLink to="/Characters">Characters</NavLink>
          </li>
          <li className="hover:text-red-600 transition duration-300 cursor-pointer">
            <NavLink to="/episodes">Episodes</NavLink>
          </li>
          <li className="hover:text-red-600 transition duration-300 cursor-pointer">
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>

        <div className="md:hidden text-red-400 text-2xl cursor-pointer">☰</div>
      </div>
    </nav>
  );
};

export default Navbar;

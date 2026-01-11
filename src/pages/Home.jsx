import React from "react";
import Navbar from "../components/Navbar";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div className="relative h-screen">
      <Navbar />

      <video
        src="net.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-red-400/60 backdrop-blur-xl z-10"></div>

      <div className="absolute inset-0 z-[15] flex flex-col items-center justify-center text-center px-4 md:px-0">
        <h1 className="text-6xl md:text-8xl font-extrabold font-serif tracking-widest drop-shadow-lg text-red-600">
          STRANGER <span className="text-white drop-shadow-lg">THINGS</span>
        </h1>

        <h4 className="mt-6 text-lg md:text-2xl text-white/90 font-mono drop-shadow-[0_0_15px_rgba(0,0,0,0.7)] animate-fadeIn">
          Welcome to the Upside Down, where things get strange
        </h4>

        <button className="mt-10 px-8 py-3 bg-black/70 text-white rounded-md shadow-lg hover:bg-red-800 transition duration-300">
          <NavLink to="/Characters"> Explore More</NavLink>
        </button>
      </div>
    </div>
  );
};

export default Home;

import React from "react";
import Navbar from "../components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-36">
        <Navbar/>
      <h1 className="relative text-6xl md:text-7xl font-extrabold text-red-600 mb-12 text-center tracking-wider 
                     drop-shadow-[0_0_20px_rgba(255,0,0,0.8)] animate-flicker">
        About This Website
      </h1>


      <div className="max-w-4xl mx-auto space-y-6 text-gray-200 text-lg md:text-xl">
        <p>
          Welcome to this <span className="text-red-500 font-semibold">Stranger Things</span> fan page! 
          This website is dedicated to everything related to the hit Netflix series "Stranger Things," 
          from its characters, seasons, episodes, and all the strange happenings in Hawkins, Indiana.
        </p>

        <p>
          Here, you can explore detailed lists of all seasons and episodes, see character profiles, 
          and dive deeper into the mysterious world of the Upside Down.
        </p>

        <p>
          The website is created and maintained by <span className="text-yellow-400 font-bold">Abhishek Jha</span>. 
          You can follow me on Instagram for more updates and personal projects:{" "}
          <a 
            href="https://www.instagram.com/thecode_director/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-pink-500 hover:text-pink-700 font-semibold underline"
          >
            @abhishek_jha
          </a>
        </p>

        <p>
          All content here is inspired by the Stranger Things series available on Netflix. 
          This site is meant for fans to explore the story, characters, and episodes in one place. 
        </p>

        <p>
          Enjoy exploring the Upside Down, discovering secrets, and reliving the adventures of Eleven, 
          Mike, Dustin, Will, and the rest of the Hawkins crew!
        </p>
      </div>
    </div>
  );
};

export default About;

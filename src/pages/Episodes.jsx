import React from 'react';
import Navbar from '../components/Navbar';

const episodesData = [
  {
    season: 1,
    episodes: [
      'Chapter One: The Vanishing of Will Byers',
      'Chapter Two: The Weirdo on Maple Street',
      'Chapter Three: Holly, Jolly',
      'Chapter Four: The Body',
      'Chapter Five: The Flea and the Acrobat',
      'Chapter Six: The Monster',
      'Chapter Seven: The Bathtub',
      'Chapter Eight: The Upside Down'
    ]
  },
  {
    season: 2,
    episodes: [
      'Chapter One: MADMAX',
      'Chapter Two: Trick or Treat, Freak',
      'Chapter Three: The Pollywog',
      'Chapter Four: Will the Wise',
      'Chapter Five: Dig Dug',
      'Chapter Six: The Spy',
      'Chapter Seven: The Lost Sister',
      'Chapter Eight: The Mind Flayer',
      'Chapter Nine: The Gate'
    ]
  },
  {
    season: 3,
    episodes: [
      'Chapter One: Suzie, Do You Copy?',
      'Chapter Two: The Mall Rats',
      'Chapter Three: The Case of the Missing Lifeguard',
      'Chapter Four: The Sauna Test',
      'Chapter Five: The Flayed',
      'Chapter Six: E Pluribus Unum',
      'Chapter Seven: The Bite',
      'Chapter Eight: The Battle of Starcourt'
    ]
  },
  {
    season: 4,
    episodes: [
      'Chapter One: The Hellfire Club',
      'Chapter Two: Vecna’s Curse',
      'Chapter Three: The Monster and the Superhero',
      'Chapter Four: Dear Billy',
      'Chapter Five: The Nina Project',
      'Chapter Six: The Dive',
      'Chapter Seven: The Massacre at Hawkins Lab',
      'Chapter Eight: Papa',
      'Chapter Nine: The Piggyback'
    ]
  },
  {
    season: 5,
    episodes: [
      'Chapter One: The Crawl',
      'Chapter Two: The Vanishing of Holly Wheeler',
      'Chapter Three: The Turnbow Trap',
      'Chapter Four: Sorcerer',
      'Chapter Five: Shock Jock',
      'Chapter Six: Escape From Camazotz',
      'Chapter Seven: The Bridge',
      'Chapter Eight: The Rightside Up'
    ]
  }
];

const Episodes = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white px-60 py-40">
      <Navbar />

      {episodesData.map((season) => (
        <div key={season.season} className="mb-12">
          <h2 className="text-3xl md:text-4xl text-red-500 font-bold mb-4">
            Season {season.season}
          </h2>
          <ul className="space-y-3">
            {season.episodes.map((ep, i) => (
              <li
                key={i}
                className="flex justify-between items-center bg-gray-800 p-4 rounded shadow-md hover:bg-gray-700 transition"
              >
                <span>{ep}</span>
                <a
                  href="https://www.netflix.com/title/80057281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-red-600 hover:bg-red-800 rounded shadow-sm transition"
                >
                  See on Netflix
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Episodes;

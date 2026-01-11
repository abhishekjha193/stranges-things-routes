import React, { useEffect, useState } from "react";

const Will = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden mt-20">
      <img
        src="vec.jpg"
        alt="Vecna"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="absolute inset-0 z-10"
        style={
          hover
            ? {
                WebkitMaskImage: `radial-gradient(180px at ${pos.x}px ${pos.y}px, transparent 0%, black 65%)`,
                maskImage: `radial-gradient(180px at ${pos.x}px ${pos.y}px, transparent 0%, black 65%)`,
              }
            : {}
        }
      >
        <img src="will.png" alt="Will" className="w-full h-full object-cover" />

        <div className="absolute top-46 left-16 text-white max-w-md bg-gray-900/60 p-6 rounded-lg shadow-md">
          <h1 className="text-4xl font-bold text-red-500">WILL BYERS</h1>

          <p className="mt-2 text-white/90">
            A sensitive and artistic boy who shares a deep connection with the
            Upside Down.
          </p>

          <p className="mt-2 text-white/80">
            Survived the Upside Down and occasionally experiences visions of it.
          </p>

          <p className="mt-2 text-white/80">
            Loves drawing and Dungeons & Dragons, showing his creative side.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Will;

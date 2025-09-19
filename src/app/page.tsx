import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
    {/* Left: Text */}
    <div>
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
        Reach New Heights
      </h1>
      <p className="text-lg text-gray-300 mb-6">
        Skyline delivers powerful digital experiences, crafted with innovation  
        and designed to stand out.
      </p>
      <button className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg shadow hover:bg-cyan-300 transition">
        Get Started
      </button>
    </div>

    {/* Right: Image */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <Image
        src="/skyline-hero.jpg"
        alt="Skyline city"
        width={600}
        height={400}
        className="object-cover"
        priority
      />
    </div>
  </main>
);

export default Home;

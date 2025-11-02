// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Icons
import Navbar from "./Navbar";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-white bg-gradient-to-br from-[#0d0d2b] via-[#1a1a40] to-[#0d0d2b] overflow-hidden">
      {/* Navbar (optional) */}
      {/* <Navbar /> */}

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 md:px-12 py-12 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          Analyze And Explain <br />
          Your Data With Beautiful Visualizations.
        </h1>

        <p className="max-w-2xl text-gray-300 mb-4 text-sm sm:text-base md:text-lg">
          A platform to automate the complete data analysis life-cycle. Upload your raw data,
          create summary analysis and explain through world-class visuals. Customize,
          personalize, and download in multiple formats.
        </p>

        <p className="font-semibold text-yellow-400 mb-8 text-sm sm:text-base md:text-lg">
          No Code | No Installation | Just a Browser
        </p>

        <Link
          to="/data-analyzer"
          className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold px-8 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-cyan-400/50 transition-transform duration-300 text-sm sm:text-base"
        >
          Start Data Analyzer
        </Link>

        <p className="mt-6 text-xs sm:text-sm md:text-base text-gray-400 max-w-md">
          Create personalized interactive visualizations with unmatched flexibility.
        </p>
      </main>

      {/* Visualization Section */}
      <section className="w-full px-6 sm:px-10 md:px-16 mb-20">
        <h2 className="text-center text-2xl sm:text-3xl font-bold mb-10 text-cyan-300">
          Explore Visualization Types
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { icon: "📊", label: "Bar Chart" },
            { icon: "📈", label: "Line Chart" },
            { icon: "📉", label: "Area Chart" },
            { icon: "🥧", label: "Pie Chart" },
            { icon: "📌", label: "Geo Map" },
            { icon: "📟", label: "Dashboard" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gray-800/70 rounded-2xl h-40 sm:h-44 flex flex-col items-center justify-center 
              shadow-md hover:shadow-cyan-400/30 hover:-translate-y-2 transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              <span className="text-4xl sm:text-5xl mb-2">{item.icon}</span>
              <p className="text-gray-300 text-sm sm:text-base">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0b1f] py-6 text-center text-gray-500 text-sm border-t border-gray-700/50">
        © {new Date().getFullYear()} DataViz Platform. All rights reserved.
      </footer>
    </div>
  );
}

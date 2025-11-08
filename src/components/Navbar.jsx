/*  import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md fixed w-full z-50">
      <h1 className="text-2xl font-bold text-blue-600">Deligent</h1>
      <div className="space-x-6">
        {["Home", "Services", "Our Work", "Testimonials", "Contact Us"].map((item) => (
          <a href={`#${item.replace(" ", "").toLowerCase()}`} key={item} className="text-gray-600 hover:text-blue-600 font-medium">
            {item}
          </a>
        ))}
      </div>
      <Button>Get Started</Button>
    </nav>
  );
}  */
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = ["Home", "Services", "Our Work", "Testimonials", "Contact Us"];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-purple-800/40 border-b border-purple-500/20 shadow-[0_0_25px_rgba(168,85,247,0.2)]">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-400 drop-shadow-md">
          Deligent
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.replace(" ", "").toLowerCase()}`}
              className="relative text-gray-200 hover:text-purple-300 font-medium transition-all duration-300 group"
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-purple-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Get Started Button */}
        <div className="hidden md:block">
          <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:shadow-[0_0_25px_rgba(168,85,247,0.9)] transition-all duration-500">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-purple-200 hover:text-purple-400 transition-colors"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-purple-950/70 via-indigo-950/60 to-black/70 backdrop-blur-xl shadow-lg border-t border-purple-600/30 flex flex-col items-center space-y-5 py-6 animate-fade-in">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.replace(" ", "").toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-gray-200 hover:text-purple-300 font-medium transition-all duration-300"
            >
              {item}
            </a>
          ))}

          <Button
            onClick={() => setIsOpen(false)}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.6)] hover:shadow-[0_0_35px_rgba(168,85,247,0.9)] transition-all duration-500"
          >
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}

"use client";
import { motion } from "framer-motion";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope, FaRobot, FaCloud, FaLaptopCode, FaChartLine } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-950 via-purple-950 to-black text-white py-12 text-center overflow-hidden">
      {/* Glowing ambient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-800/40 via-indigo-900/30 to-purple-700/30 blur-3xl -z-10" />

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        
        {/* 🌐 Company & Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-purple-300 mb-4">Deligent</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering businesses with next-gen AI, IT, and software solutions.  
              We blend innovation and expertise to build digital success stories.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-purple-300 mb-3">Our Services</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-center space-x-2 hover:text-purple-400 transition">
                <FaRobot /> <span>AI & Machine Learning</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-purple-400 transition">
                <FaCloud /> <span>Cloud & IT Infrastructure</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-purple-400 transition">
                <FaLaptopCode /> <span>Software Development</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-purple-400 transition">
                <FaChartLine /> <span>Data Analytics & Automation</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-purple-300 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#home" className="hover:text-purple-400 transition">Home</a></li>
              <li><a href="#services" className="hover:text-purple-400 transition">Services</a></li>
              <li><a href="#ourwork" className="hover:text-purple-400 transition">Our Work</a></li>
              <li><a href="#testimonials" className="hover:text-purple-400 transition">Testimonials</a></li>
              <li><a href="#contactus" className="hover:text-purple-400 transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-lg font-semibold text-purple-300 mb-3">Connect With Us</h3>
            <div className="flex space-x-6 justify-center sm:justify-start">
              {[
                { icon: <FaLinkedin />, link: "#" },
                { icon: <FaTwitter />, link: "#" },
                { icon: <FaGithub />, link: "#" },
                { icon: <FaEnvelope />, link: "mailto:info@deligent.com" },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  whileHover={{ scale: 1.2, textShadow: "0 0 10px #a855f7", boxShadow: "0 0 15px #a855f7" }}
                  className="text-2xl text-purple-300 hover:text-purple-400 transition"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-700/30 my-8" />

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} <span className="text-purple-300 font-semibold">Deligent</span>.  
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center text-center md:text-left px-8 md:px-16 py-20 overflow-hidden"
    >
      {/* 🔮 Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-950 to-black -z-20"></div>

      {/* 🌌 Floating Glow Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <motion.div
          className="absolute w-96 h-96 bg-purple-700/30 rounded-full blur-3xl top-20 left-10"
          animate={{
            y: [0, 40, 0],
            x: [0, 30, 0],
          }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-600/30 rounded-full blur-3xl bottom-10 right-10"
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
          }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        />
      </div>

      {/* 🧠 Text Section */}
      <div className="flex-1 z-10">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-300 via-blue-400 to-purple-500 text-transparent bg-clip-text leading-tight"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Transforming Businesses with{" "}
          <span className="text-purple-400">AI</span>,{" "}
          <span className="text-blue-400">IT</span> &{" "}
          <span className="text-purple-300">Software</span> Excellence
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto md:mx-0 leading-relaxed mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          At <span className="text-purple-400 font-semibold">Deligent</span>, we
          craft scalable, intelligent, and future-ready digital solutions —
          combining AI innovation, deep technical expertise, and creativity.
        </motion.p>

        <motion.div
          className="flex justify-center md:justify-start space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.a
            href="#ourwork"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(168,85,247,0.6)" }}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-white shadow-lg transition-all duration-300"
          >
            Explore Our Work
          </motion.a>

          <motion.a
            href="#contactus"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(147,197,253,0.6)" }}
            className="px-6 py-3 border border-purple-400 text-purple-300 rounded-full font-semibold hover:bg-purple-700/30 transition-all duration-300"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>

      {/* 💻 Image Section */}
      <motion.img
        src="/images/pexels-tima-miroshnichenko-5380664.jpg"
        alt="AI Team Collaboration"
        className="flex-1 w-full md:w-1/2 mt-10 md:mt-0 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.4)] object-cover"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />
    </section>
  );
}

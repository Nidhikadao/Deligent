"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const companies = [
  {
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    name: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  {
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "SAP",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
  },
  
];

export default function TrustedCompanies() {
  const controls = useAnimation();

  // Smooth infinite scroll
  useEffect(() => {
    controls.start({
      x: ["0%", "-50%"],
      transition: { repeat: Infinity, duration: 25, ease: "linear" },
    });
  }, [controls]);

  return (
    <section className="relative py-20 overflow-hidden text-center bg-gradient-to-b from-purple-950 via-gray-950 to-black">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-800/30 via-blue-800/20 to-purple-800/30 blur-3xl -z-10"></div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-14 text-purple-300 tracking-wide"
      >
        Trusted by Global Innovators
      </motion.h2>

      {/* Moving Carousel */}
      <motion.div
        className="flex w-[200%] items-center justify-around"
        animate={controls}
      >
        {[...companies, ...companies].map((company, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.15 }}
            className="flex flex-col items-center justify-center px-10 md:px-16 py-6"
          >
            <motion.img
              src={company.logo}
              alt={company.name}
              className="h-16 md:h-20 w-auto object-contain mb-3 
                         transition-all duration-500 
                         drop-shadow-[0_0_12px_rgba(168,85,247,0.7)] 
                         hover:drop-shadow-[0_0_25px_rgba(168,85,247,1)]"
            />
            <p className="text-gray-300 text-sm md:text-base font-medium mt-2">
              {company.name}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-gray-400 mt-14 max-w-3xl mx-auto text-base md:text-lg"
      >
        We collaborate with world-leading enterprises to build next-generation
        AI, ML, and cloud-driven solutions that drive innovation, efficiency,
        and digital transformation across industries.
      </motion.p>
    </section>
  );
}

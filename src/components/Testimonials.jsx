/*  import { motion } from "framer-motion";

const testimonials = [
  { name: "John Smith, CEO - AlphaTech", text: "Deligent's AI solutions transformed our productivity!" },
  { name: "Sophia Chen, CTO - InnovateX", text: "Their team delivered an outstanding IT infrastructure." },
  { name: "Raj Mehta, Manager - Cloudify", text: "Reliable, fast, and innovative—highly recommend Deligent!" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white text-center">
      <h2 className="text-4xl font-bold mb-10 text-gray-800">What Our Clients Say</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-4">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="p-6 border rounded-lg shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <p className="italic mb-4 text-gray-600">"{t.text}"</p>
            <h4 className="font-semibold text-blue-600">{t.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
} */
"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "John Smith, CEO - AlphaTech",
    text: "Deligent's AI solutions transformed our productivity! Their data-driven automation platform reduced manual workloads by 40% and improved overall business efficiency.",
  },
  {
    name: "Sophia Chen, CTO - InnovateX",
    text: "Deligent delivered an outstanding IT infrastructure overhaul for our organization Their cloud migration expertise helped us save costs and improve our deployment speed significantly.",
  },
  {
    name: "Raj Mehta, Manager - Cloudify",
    text: "Reliable, fast, and innovative—highly recommend Deligent! Their team implemented an intelligent monitoring dashboard. They combine technical precision with genuine support.",
  },
  {
    name: "Emily Rodriguez, Product Head - DataPulse",
    text: "Working with Deligent has been a game-changer. Their deep tech expertise and responsive communication made our vision a reality. The custom analytics dashboard they developed provided actionable insights.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-20 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-center overflow-hidden"
    >
      {/* ✨ Ambient Glow Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-purple-700/30 blur-3xl" />

      {/* 🌟 Section Heading */}
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white drop-shadow-lg">
        What Our Clients Say
      </h2>

      {/* 💬 Testimonials Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 sm:px-8 md:px-10">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="relative p-8 rounded-2xl bg-white/10 border border-purple-400/30 
                       shadow-[0_0_25px_rgba(168,85,247,0.25)] backdrop-blur-xl 
                       hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] hover:-translate-y-2 
                       transition-all duration-500"
          >
            {/* Glowing Accent Layer */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-700/30 via-transparent to-indigo-800/30 blur-2xl opacity-60 -z-10" />

            <p className="italic mb-6 text-gray-200 text-base sm:text-lg leading-relaxed">
              “{t.text}”
            </p>
            <h4 className="font-semibold text-purple-300 text-sm sm:text-base">
              {t.name}
            </h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

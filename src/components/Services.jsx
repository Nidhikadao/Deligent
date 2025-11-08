/*  import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  { title: "AI Solutions", desc: "Smart automation, data analytics, and machine learning expertise." },
  { title: "IT Consulting", desc: "End-to-end IT infrastructure and cloud solutions for digital growth." },
  { title: "Software Development", desc: "Custom software and app development with trusted engineers." },
  { title: "Advertising & Branding", desc: "Creative digital marketing and brand growth strategies." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold mb-12 text-gray-800">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <Card className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-semibold text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mt-2">{service.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
} */
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    title: "AI Solutions",
    desc: "Smart automation, data analytics, and machine learning expertise.",
  },
  {
    title: "IT Consulting",
    desc: "End-to-end IT infrastructure and cloud solutions for digital growth.",
  },
  {
    title: "Software Development",
    desc: "Custom software and app development with trusted engineers.",
  },
  {
    title: "Advertising & Branding",
    desc: "Creative digital marketing and brand growth strategies.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-20 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-center overflow-hidden"
    >
      {/* Soft ambient glow background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-purple-700/30 blur-3xl" />

      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white drop-shadow-lg">
        Our Services
      </h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6 sm:px-8 md:px-10">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <Card
              className="relative h-full bg-white/10 border border-purple-400/30 rounded-2xl 
                         shadow-[0_0_20px_rgba(168,85,247,0.2)] backdrop-blur-xl 
                         transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]"
            >
              {/* Constant dark purple glow behind card */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/30 via-transparent to-indigo-700/30 blur-2xl opacity-60 -z-10" />

              <CardHeader className="text-center">
                <CardTitle className="text-lg sm:text-xl md:text-2xl font-semibold text-purple-200">
                  {service.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-gray-300 text-sm sm:text-base mt-2 leading-relaxed">
                  {service.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

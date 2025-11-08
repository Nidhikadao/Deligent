"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// 📊 Company growth data (4 years)
const growthData = [
  { year: "2020", value: 1000 },
  { year: "2021", value: 1500 },
  { year: "2022", value: 4000 },
  { year: "2023", value: 5500 },
];

// 🌟 Stats cards data
const stats = [
  {
    title: "Projects Completed",
    value: "1200+",
    desc: "Across AI, IT, and software domains.",
    img: "/images/pexels-artempodrez-5716001.jpg",
  },
  {
    title: "Happy Clients",
    value: "800+",
    desc: "Trusted by companies worldwide.",
    img: "/images/pexels-ketut-subiyanto-4963433.jpg",
  },
  {
    title: "AI Solutions Delivered",
    value: "3500+",
    desc: "Innovative products powered by intelligence.",
    img: "/images/pexels-bertellifotografia-16027824.jpg",
  },
  {
    title: "Global Reach",
    value: "10+ Countries",
    desc: "Helping enterprises across continents.",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
  },
];

export default function OurWork() {
  return (
    <section
      id="ourwork"
      className="relative py-20 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-center overflow-hidden"
    >
      {/* ✨ Purple ambient glow background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-purple-700/30 blur-3xl" />

      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white drop-shadow-lg">
        Our Work & Achievements
      </h2>

      {/* 🌍 Stats Cards Section (Improved design + even shape) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6 sm:px-8 md:px-10 mb-16">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative flex flex-col items-center justify-between 
                       bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-purple-800/30 
                       border border-purple-500/30 backdrop-blur-md rounded-2xl 
                       shadow-[0_0_25px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] 
                       transition-all duration-500 hover:-translate-y-2 overflow-hidden 
                       h-80 sm:h-72 md:h-80"
          >
            {/* Glow layer */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-transparent to-indigo-700/20 blur-2xl opacity-60 -z-10" />

            {/* Image */}
            <img
              src={stat.img}
              alt={stat.title}
              className="h-36 w-full object-cover rounded-t-2xl opacity-90"
            />

            {/* Content */}
            <div className="flex flex-col items-center justify-center flex-1 px-4 py-3 text-center">
              <CardTitle className="text-2xl md:text-3xl font-bold text-purple-200 mb-2 drop-shadow-lg">
                {stat.value}
              </CardTitle>
              <p className="text-gray-300 text-sm md:text-base font-medium">
                {stat.title}
              </p>
              <p className="text-gray-400 text-xs md:text-sm mt-2">{stat.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🎠 Carousel Section (same as before) */}
      <div className="max-w-6xl mx-auto px-4">
        <Carousel className="w-full">
          <CarouselContent>
            {/* 1️⃣ Slide 1 - Company Growth */}
            <CarouselItem>
              <Card
                className="relative bg-white/10 border border-purple-400/30 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.25)] 
                           backdrop-blur-xl flex flex-col md:flex-row items-center justify-between overflow-hidden 
                           h-auto md:h-[500px] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-500"
              >
                <motion.img
                  src="/images/pexels-fauxels-3183183.jpg"
                  alt="Company growth"
                  className="w-full md:w-1/2 h-64 md:h-full object-cover opacity-90"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-6 md:p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-purple-200 mb-4">
                    Company Growth Over 4 Years
                  </CardTitle>
                  <div className="h-56 md:h-64 mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthData}>
                        <XAxis dataKey="year" stroke="#a78bfa" />
                        <YAxis stroke="#a78bfa" />
                        <Tooltip contentStyle={{ backgroundColor: "#1f1f2e", border: "none", color: "#fff" }} />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#a78bfa"
                          strokeWidth={3}
                          dot={{ fill: "#a78bfa", r: 5 }}
                          activeDot={{ r: 8 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    From our humble beginnings in 2020 to exponential growth by
                    2023, Deligent has consistently delivered AI, IT, and
                    software innovations that empower organizations worldwide.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>

            {/* 2️⃣ Slide 2 - AI Chatbot */}
            <CarouselItem>
              <Card
                className="relative bg-white/10 border border-purple-400/30 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.25)] 
                           backdrop-blur-xl flex flex-col md:flex-row items-center justify-between overflow-hidden 
                           h-auto md:h-[500px] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-500"
              >
                <motion.img
                  src="/images/pexels-andrew-15863066.jpg"
                  alt="AI Chatbot"
                  className="w-full md:w-1/2 h-64 md:h-full object-cover opacity-90"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-6 md:p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-purple-200 mb-4">
                    AI Chatbot for Customer Engagement
                  </CardTitle>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    Our intelligent chatbot solution helps enterprises enhance
                    customer support through real-time automation and
                    personalized assistance. Powered by advanced NLP and ML
                    models, it ensures natural, human-like conversations that
                    improve satisfaction and reduce operational costs.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>

            {/* 3️⃣ Slide 3 - Software Solutions */}
            <CarouselItem>
              <Card
                className="relative bg-white/10 border border-purple-400/30 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.25)] 
                           backdrop-blur-xl flex flex-col md:flex-row items-center justify-between overflow-hidden 
                           h-auto md:h-[500px] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-500"
              >
                <motion.img
                  src="/images/3195378.jpg"
                  alt="Software development"
                  className="w-full md:w-1/2 h-64 md:h-full object-cover opacity-90"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-6 md:p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-purple-200 mb-4">
                    Software Solutions by Trusted Engineers
                  </CardTitle>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    Deligent’s experienced engineers and developers deliver
                    scalable, high-performance applications tailored for
                    businesses. From AI integration and backend optimization to
                    full-stack development, our solutions drive efficiency and
                    digital transformation.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

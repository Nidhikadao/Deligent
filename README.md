# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row justify-center items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center md:text-left px-6 py-20"
    >
      <div className="flex-1">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Transforming Businesses with AI, IT & Software Expertise
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto md:mx-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          At Deligent, we deliver smart, scalable, and high-performance solutions
          powered by skilled engineers and innovation-driven minds.
        </motion.p>
      </div>

      <motion.img
        src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80"
        alt="Team working with technology"
        className="flex-1 w-full md:w-1/2 mt-10 md:mt-0 rounded-lg shadow-xl object-cover"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />
    </section>
  );
}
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
  { year: "2020", value: 50 },
  { year: "2021", value: 120 },
  { year: "2022", value: 200 },
  { year: "2023", value: 350 },
];

// 📈 Stats cards
const stats = [
  { title: "Projects Completed", value: "120+", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80" },
  { title: "Happy Clients", value: "80+", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
  { title: "AI Solutions Delivered", value: "35+", img: "https://images.unsplash.com/photo-1639762681159-cff9a697f440?auto=format&fit=crop&w=400&q=80" },
  { title: "Global Reach", value: "10+ Countries", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80" },
];

export default function OurWork() {
  return (
    <section id="ourwork" className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold mb-12 text-gray-800">
        Our Work & Achievements
      </h2> */

      {/* 🌍 Stats Cards */}
     /*   <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto px-4 mb-16">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <Card className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
              <img src={stat.img} alt={stat.title} className="h-40 w-full object-cover" />
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-gray-800">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{stat.title}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div> 

      {/* 🎠 Carousel Section */}
       <div className="max-w-6xl mx-auto px-4">
        <Carousel className="w-full">
          <CarouselContent> 

            {/* 1️⃣ Slide 1 - Company Growth */}
            <CarouselItem>
              <Card className="h-[600px] bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between overflow-hidden">
                <motion.img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
                  alt="Company growth"
                  className="w-full md:w-1/2 h-full object-cover"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-gray-800 mb-4">
                    Company Growth Over 4 Years
                  </CardTitle>
                  <div className="h-64 mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthData}>
                        <XAxis dataKey="year" stroke="#6b7280" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#4f46e5"
                          strokeWidth={3}
                          dot={{ fill: "#4f46e5", r: 5 }}
                          activeDot={{ r: 8 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-gray-600">
                    From our humble beginnings in 2020 to exponential growth by 2023,
                    Deligent has consistently delivered AI, IT, and software innovations
                    that empower organizations worldwide.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>

            {/* 2️⃣ Slide 2 - AI Chatbot */}
            <CarouselItem>
              <Card className="h-[600px] bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between overflow-hidden">
                <motion.img
                  src="https://images.unsplash.com/photo-1688648598476-4668f2c4d632?auto=format&fit=crop&w=800&q=80"
                  alt="AI Chatbot"
                  className="w-full md:w-1/2 h-full object-cover"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-gray-800 mb-4">
                    AI Chatbot for Customer Engagement
                  </CardTitle>
                  <p className="text-gray-600 leading-relaxed">
                    Our intelligent chatbot solution helps enterprises enhance
                    customer support through real-time automation and personalized
                    assistance. Powered by advanced NLP and ML models, it ensures
                    natural, human-like conversations that improve satisfaction and
                    reduce operational costs.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>

            {/* 3️⃣ Slide 3 - Software Solutions */}
            <CarouselItem>
              <Card className="h-[600px] bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between overflow-hidden">
                <motion.img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                  alt="Software development"
                  className="w-full md:w-1/2 h-full object-cover"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                />
                <CardContent className="p-8 md:w-1/2 text-left flex flex-col justify-center">
                  <CardTitle className="text-2xl font-bold text-gray-800 mb-4">
                    Software Solutions by Trusted Engineers
                  </CardTitle>
                  <p className="text-gray-600 leading-relaxed">
                    Deligent’s experienced engineers and developers deliver scalable,
                    high-performance applications tailored for businesses. From AI
                    integration and backend optimization to full-stack development,
                    our solutions drive efficiency and digital transformation.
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
{/* 1️⃣ Slide 1 - Company Growth */}
            <CarouselItem>
              <Card
                className="relative bg-white/10 border border-purple-400/30 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.25)] 
                           backdrop-blur-xl flex flex-col md:flex-row items-center justify-between overflow-hidden 
                           h-auto md:h-[500px] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-500"
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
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
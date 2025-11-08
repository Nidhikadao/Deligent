"use client";

import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Aarav Sharma",
    role: "Lead AI Engineer",
    expertise: "Artificial Intelligence, NLP, Deep Learning",
    projects: "Developed an AI chatbot for enterprise HR automation and document summarization.",
    img: "/images/pexels-olly-3785110.jpg",
  },
  {
    name: "Sophia Mehta",
    role: "Machine Learning Specialist",
    expertise: "Predictive Analytics, Neural Networks, Data Science",
    projects: "Built ML models for predictive maintenance and real-time analytics dashboards.",
    img: "/images/pexels-shkrabaanthony-5467573.jpg",
  },
  {
    name: "Ravi Patel",
    role: "Cloud Solutions Architect",
    expertise: "AWS, Azure, DevOps, Cloud Security",
    projects: "Designed scalable hybrid cloud infrastructure for a fintech client.",
    img: "/images/pexels-silverkblack-23496906.jpg",
  },
  {
    name: "Ishita Rao",
    role: "SAP Consultant",
    expertise: "SAP HANA, Business Process Optimization, ERP Integration",
    projects: "Implemented SAP solutions for supply chain automation across multiple industries.",
    img: "/images/pexels-mart-production-7709291.jpg",
  },
  {
    name: "Karan Verma",
    role: "Full Stack Developer",
    expertise: "React, Node.js, Django, API Development",
    projects: "Led development of an event management web platform with real-time collaboration tools.",
    img: "/images/pexels-silverkblack-23496901.jpg",
  },
  {
    name: "Andrew Nelson",
    role: "Data Scientist",
    expertise: "Data Visualization, Statistical Modeling, Big Data",
    projects: "Created data pipelines and visualization dashboards for strategic decision-making.",
    img: "/images/pexels-tima-miroshnichenko-5439431.jpg",
  },
];

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative py-20 bg-gradient-to-b from-gray-900 via-black to-gray-950 text-center text-white overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-purple-700/30 blur-3xl" />

      <h2 className="text-4xl md:text-5xl font-bold mb-12 drop-shadow-lg">
        Meet Our Expert Team
      </h2>
      <p className="text-gray-300 max-w-2xl mx-auto mb-16">
        Our team of professionals brings expertise across AI, Machine Learning, Cloud Computing, and Enterprise Solutions — building impactful projects that transform businesses.
      </p>

      {/* Team grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            className="relative bg-white/10 border border-purple-400/30 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.25)] backdrop-blur-xl p-6 hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Image */}
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-purple-500/40 shadow-[0_0_25px_rgba(168,85,247,0.4)]">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text Content */}
            <h3 className="text-2xl font-semibold text-purple-200 mb-2">{member.name}</h3>
            <p className="text-purple-400 font-medium mb-3">{member.role}</p>
            <p className="text-gray-300 text-sm mb-3">
              <span className="font-semibold text-purple-300">Expertise: </span>
              {member.expertise}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              <span className="font-semibold text-purple-300">Project Highlight: </span>
              {member.projects}
            </p>

            {/* Glow Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-700/30 via-transparent to-indigo-800/30 blur-2xl opacity-0 hover:opacity-60 transition-opacity duration-500 rounded-2xl -z-10"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

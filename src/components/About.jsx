import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen  px-6 py-20 bg-indigo-100 flex items-center justify-center">
      <motion.div
        className="bg-white max-w-6xl w-full p-8 rounded-2xl shadow-xl text-center transition-transform duration-300 ease-in-out hover:scale-103 hover:shadow-lg hover:shadow-blue-400"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">About Me</h2>
        <p className="text-md md:text-xl md:font-semibold text-black leading-relaxed">
          I'm a passionate B.Tech Computer Science Engineering graduate from VVIT (2022–2026) with strong skills in Core Java, SQL, and
full-stack web development. Experienced in building real-world applications using React, Tailwind CSS, HTML5, CSS3,
JavaScript, Firebase, and MySQL, with the ability to design clean UI. Skilled in problem solving, data structures,
debugging, API integration, and responsive UI development. Adaptable, consistent, and quick to learn new technologies,
with a proven record of delivering quality projects and collaborating effectively in team environments.
        </p>
      </motion.div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaCode,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaPython,
  FaDatabase,
  FaAws,
  FaBrain,
  FaLanguage,
  FaRobot,
  FaTerminal,
  FaEye,
  FaServer,
  FaProjectDiagram,
  FaCubes,
  FaPlug,
  FaBug,
  FaSyncAlt
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMysql,
  SiFirebase,
  SiVercel,
  SiMongodb,
  SiPostman,
  SiGithubpages,
  SiC,
  SiFastapi
} from "react-icons/si";
import { BsFillPaletteFill } from "react-icons/bs";

const skillCategories = [
  {
    title: "Languages & Tools",
    skills: [
      { name: "Java", icon: <FaJava className="text-red-600" /> },
      { name: "Python", icon: <FaPython className="text-blue-500" /> },
      { name: "C", icon: <SiC className="text-blue-700" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "SQL", icon: <FaDatabase className="text-indigo-500" /> },
      { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-gray-800" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "VS Code", icon: <FaCode className="text-blue-500" /> }
    ]
  },
  {
    title: "Web Tech & Databases",
    skills: [
      { name: "React", icon: <FaReact className="text-blue-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
      { name: "HTML", icon: <FaHtml5 className="text-orange-600" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-600" /> },
      { name: "REST APIs", icon: <FaServer className="text-emerald-600" /> },
      { name: "FastAPI", icon: <SiFastapi className="text-teal-500" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-700" /> }
    ]
  },
  {
    title: "AI & ML",
    skills: [
      { name: "Machine Learning Fundamentals", icon: <FaBrain className="text-purple-600" /> },
      { name: "NLP Basics", icon: <FaLanguage className="text-indigo-500" /> },
      { name: "LLM APIs", icon: <FaRobot className="text-blue-600" /> },
      { name: "Prompt Engineering", icon: <FaTerminal className="text-gray-700" /> },
      { name: "Explainable AI", icon: <FaEye className="text-teal-600" /> }
    ]
  },
  {
    title: "Cloud, Design & Hosting",
    skills: [
      { name: "AWS (Cloud Foundations – Basic)", icon: <FaAws className="text-orange-500" /> },
      { name: "Vercel", icon: <SiVercel className="text-black" /> },
      { name: "Firebase Hosting", icon: <SiFirebase className="text-yellow-500" /> },
      { name: "GitHub Pages", icon: <SiGithubpages className="text-gray-800" /> },
      { name: "Figma", icon: <FaFigma className="text-pink-600" /> },
      { name: "Canva", icon: <BsFillPaletteFill className="text-violet-500" /> }
    ]
  },
  {
    title: "Concepts",
    skills: [
      { name: "Data Structures & Algorithms", icon: <FaProjectDiagram className="text-blue-600" /> },
      { name: "OOPs", icon: <FaCubes className="text-amber-600" /> },
      { name: "DBMS", icon: <FaDatabase className="text-slate-600" /> },
      { name: "API Integration", icon: <FaPlug className="text-green-600" /> },
      { name: "Debugging", icon: <FaBug className="text-red-500" /> },
      { name: "SDLC", icon: <FaSyncAlt className="text-cyan-600" /> }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-20 bg-indigo-200">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-indigo-700 mb-10 text-center">Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-purple-50 p-6 rounded-xl shadow transition-transform duration-300 ease-in-out hover:scale-103 hover:shadow-lg hover:shadow-blue-400">
              <h3 className="text-xl font-semibold text-indigo-800 mb-6 text-center">{category.title}</h3>
              <div className="grid grid-cols-3 gap-6 place-items-center">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex flex-col items-center text-center space-y-2">
                    <div className="text-5xl md:text-6xl ">{skill.icon}</div>
                    <span className="text-md font-semibold text-gray-900">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}



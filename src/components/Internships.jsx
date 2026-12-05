import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Google AI/ML Virtual Intern",
    company: "AICTE",
    duration: "3 Months",
    description: "Completed scenario-based training on workplace communication, email etiquette, conflict resolution, and professional collaboration.",
  },
  {
    title: "AWS Cloud Virtual Intern",
    company: "AICTE",
    duration: "3 Months",
    description: "Completed scenario-based training on workplace communication, email etiquette, conflict resolution, and professional collaboration.",
  },
  {
    title: "Employability Skills Intern",
    company: "AICTE",
    duration: "3 Months",
    description: "Completed scenario-based training on workplace communication, email etiquette, conflict resolution, and professional collaboration.",
  },
  
  {
    title: "Web Developer Intern",
    company: "Codsoft",
    duration: "1 Month",
    description: "Built responsive web pages using HTML, CSS, JavaScript. Integrated basic forms and handled client-side validation and DOM manipulation.",
  },
  {
    title: "Java Developer Intern",
    company: "Oasis Infobyte",
    duration: "1 Month",
    description: "Worked on Java-based programming tasks and implemented mini-projects focused on object-oriented principles and file handling.",
  },
];

export default function Internships() {
  return (
    <section id="internships" className="min-h-screen px-6 py-20 bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center">
      <motion.div
        className="max-w-4xl w-full"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-indigo-700 text-center mb-10">Internships</h2>
        <div className="grid md:grid-cols-2 gap-6 ">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-indigo-50 p-6 rounded-xl shadow-md transition-transform duration-300 ease-in-out hover:scale-103 hover:shadow-lg hover:shadow-blue-400">
              <h3 className="text-lg md:text-xl font-semibold text-indigo-800">{exp.title}</h3>
              <p className="text-sm md:text-lg font-semibold text-purple-800">{exp.company} ({exp.duration})</p>
              <p className="text-sm font-semibold md:text-lg text-gray-600 mt-2">{exp.description}</p>
              
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

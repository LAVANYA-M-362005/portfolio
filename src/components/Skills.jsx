import React from "react";
import { motion } from "framer-motion";
import { skillsData } from "../data/data.jsx";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gradient-to-br from-[#00313a] to-[#005b63] text-white"
    >
      <div className="container mx-auto">
        <h2 className="text-3xl text-gray-300 font-bold text-center mb-2">
          My <span className="text-teal-400">Skills</span>
        </h2>

        <p className="text-slate-300 text-center mx-auto mb-12 text-sm">
          The tools and technologies I use to bring ideas to life
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              whileHover={{
                rotateX: 10,
                rotateY: 10,
                scale: 1.02,
                backgroundColor: "rgba(255,255,255,0.03)",
                borderColor: "#14b8a6",
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md"
            >
              <h3 className="text-xl font-semibold mb-4 text-teal-300">{category.title}</h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{
                      
                      rotateY: 10,
                      scale: 1.05,
                      backgroundColor: "rgba(20,184,166,0.15)",
                      borderColor: "#14b8a6",
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex items-center gap-2 px-3 py-2 bg-black/40 
                               border border-white/10 rounded-lg cursor-pointer"
                  >
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-sm text-gray-300">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

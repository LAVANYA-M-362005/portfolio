import React from "react";
import { projects } from "../data/data.jsx";

const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="py-20 px-6 bg-gradient-to-br from-[#005b63] to-[#00313a] text-white"
    >
      <div className="container mx-auto">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          My <span className="text-teal-300">Portfolio</span>
        </h2>
        <p className="text-gray-300 text-center mb-12">
          The tools and technologies I use to bring ideas to life
        </p>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden hover:-translate-y-1 transition-transform"
            >
              {/* Image */}
              <div className="h-40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>

                {/* Buttons */}
                <div className="flex justify-between mt-4">
                  <a
                    href={item.demo}
                    target="_blank"
                    className="bg-teal-500 hover:bg-teal-600 text-white py-1 px-4 rounded-md text-sm"
                  >
                    Live Demo
                  </a>

                  <a
                    href={item.github}
                    target="_blank"
                    className="bg-gray-800 hover:bg-gray-900 text-white py-1 px-4 rounded-md text-sm"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;

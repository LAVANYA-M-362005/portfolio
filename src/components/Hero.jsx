import React, { Fragment } from "react";
import AnimatedTitles from "./utils/AnimatedTitles";

// ICON IMPORTS ⬇⬇
import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";

const Hero = () => {
  return (
    <Fragment>
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16 pb-20 overflow-hidden"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00313a] to-[#005b63]"></div>

        {/* Profile Image */}
        <div
          className="
            absolute right-40
            top-[60%] -translate-y-1/2
            h-96 w-80
            rounded-[100%]
            overflow-hidden
            z-10
            shadow-xl shadow-teal-300/40
          "
        >
          <img
            src="/proofile (2).jpg"
            alt="profile"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Left Content */}
        <div className="relative z-20 pl-12 text-white max-w-xl">
          <h1 className="text-2xl md:text-5xl font-semibold mb-3 leading-tight text-size-120">
              Hi, I'm <span className="text-teal-300 font-bold">LAVANYA M</span>
          </h1>


          {/* Animated Titles */}
          <AnimatedTitles />

          <p className="mt-4 text-gray-300 max-w-xl">
            I create beautiful , functional website and applications with
            modern technologies and have core knowledge of problem solving
            and operating systems.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-gray-400">
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">
              Frontend Developer
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">
              Web Development
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">
              Full Stack Developer
            </span>
          </div>

          <div className="flex gap-5 mt-8 justify-center md:justify-start">
            <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
              <FaInstagram />
            </button>

            <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
              <FaLinkedinIn />
            </button>

            <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
              <FaGithub />
            </button>

            <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
              <BsWhatsapp />
            </button>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="px-6 cursor-pointer py-1 text-sm rounded-full bg-gradient-to-r from-teal-400 to-teal-700 font-light text-white hover:opacity-70 transition-opacity">
              My Projects
            </button>
            <button className="px-6 cursor-pointer py-3 text-sm border-2 border-teal-400 text-teal-400 font-semibold rounded-md hover:bg-teal-400 hover:text-black transition-colors">
              Download CV
            </button>
          </div>
        </div>
      </section>
    </Fragment>
  );
};

export default Hero;

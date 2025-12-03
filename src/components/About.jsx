import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-br from-[#005b63] to-[#00313a] text-white"
    >
      <div className="container mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          About <span className="text-teal-300">Me</span>
        </h2>
        <p className="text-gray-300 text-center mb-12">
          Get to know more about my background and experience.
        </p>

        {/* Glass Container */}
        <div className="bg-white/5 border border-white/15 rounded-2xl p-10 backdrop-blur-md max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Who am I?</h3>

            <p className="text-gray-300 mb-6">
              I'm a passionate web developer with experience creating modern,
              responsive, and visually appealing applications. I enjoy working
              with React, Node.js, and UI design principles to build impactful
              digital experiences.
            </p>

            <p className="text-gray-300 mb-8">
              I believe in functionality and simplicity. I continuously learn
              new technologies to stay ahead and improve.
            </p>

            {/* Info Grid like screenshot */}
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              <div>
                <p className="text-gray-400">Name:</p>
                <p className="font-medium text-white">Lavanya M</p>
              </div>
              <div>
                <p className="text-gray-400">E-mail:</p>
                <p className="font-medium text-white">
                  lavanyamatad0306@gmail.com
                </p>
              </div>
              <div>
                <p className="text-gray-400">Phone:</p>
                <p className="font-medium text-white">8073580086</p>
              </div>
              <div>
                <p className="text-gray-400">Availability:</p>
                <p className="font-medium text-white">Full Time / Freelance</p>
              </div>
            </div>
          </div>

          {/* Right Side - Experience Cards */}
          <div>
            <h3 className="text-xl font-semibold mb-6">My Experience</h3>

            <div className="space-y-4">

              {/* Card 1 */}
              <div className="bg-white/10 backdrop-blur-xl p-4 rounded-lg border border-white/15 flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-white">Frontend Developer</h4>
                  <p className="text-gray-400 text-sm">
                    Tech Solutions Pvt. Ltd.
                  </p>
                </div>
                <span className="text-teal-300 text-sm font-medium">
                  2022-2023
                </span>
              </div>

              {/* Card 2 */}
              <div className="bg-white/10 backdrop-blur-xl p-4 rounded-lg border border-white/15 flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-white">Full Stack Developer</h4>
                  <p className="text-gray-400 text-sm">
                    Sofi Tech Innovations
                  </p>
                </div>
                <span className="text-teal-300 text-sm font-medium">
                  2023-2024
                </span>
              </div>

              {/* Card 3 */}
              <div className="bg-white/10 backdrop-blur-xl p-4 rounded-lg border border-white/15 flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-white">Backend Developer</h4>
                  <p className="text-gray-400 text-sm">
                    FinTech Services
                  </p>
                </div>
                <span className="text-teal-300 text-sm font-medium">
                  2024-Present
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

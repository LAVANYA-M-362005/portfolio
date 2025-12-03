import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-br from-[#005b63] to-[#00313a] text-white"
    >
      <div className="container mx-auto">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Get In <span className="text-teal-300">Touch</span>
        </h2>
        <p className="text-gray-300 text-center mb-12">
          The tools and technologies I use to bring idea to life.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Left Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Contact Details</h3>

            <div className="space-y-4 text-gray-300">
              
              {/* Location */}
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-teal-300 text-xl" />
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p>Bengaluru , India</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-teal-300 text-xl" />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p>lavanyamatad0306@gmail.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <FaPhone className="text-teal-300 text-xl" />
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p>+91 8073580086</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <p className="text-white font-medium mb-2">Follow Me</p>
                
                <div className="flex items-center gap-4">
                  <a href="#" className="hover:text-teal-300"><FaGithub size={22} /></a>
                  <a href="#" className="hover:text-teal-300"><FaLinkedin size={22} /></a>
                  <a href="#" className="hover:text-teal-300"><FaTwitter size={22} /></a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Card - Form */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Send me a message</h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 outline-none text-white"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 outline-none text-white"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 outline-none text-white"
              />
              <textarea
                rows="4"
                placeholder="Message"
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 outline-none text-white"
              ></textarea>

              <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md transition">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

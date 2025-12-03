import React, { useEffect, useState, Fragment } from "react";
import { navItems } from "../data/data";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 100) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Fragment>
      <nav className="fixed bg-transparent top-0 w-full z-50 bg-black shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          
          {/* Logo */}
          <div className="text-2xl font-bold text-white">Coder</div>

          {/* Nav Items */}
          <ul className="hidden sm:flex space-x-10 text-white text-sm font-medium uppercase">
            {navItems.map((item) => (
              <li
  key={item.id}
  className={`hover:text-teal-500 transition-colors cursor-pointer ${activeSection === item.id ? "text-teal-400" : ""}`}
>
  {item.label}
</li>

            ))}
          </ul>

          {/* Hire Me Button */}
          <button className="ml-4 px-6 py-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-700 hover:opacity-90 text-white font-medium transition-all">
            Hire me
          </button>

        </div>
      </nav>
    </Fragment>
  );
};

export default Navbar;
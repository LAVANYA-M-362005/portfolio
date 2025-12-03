import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#00313a] to-[#001d22] text-gray-300 py-8">
      <div className="container mx-auto px-6 text-center">

        {/* Your Name or Logo */}
        <h2 className="text-xl font-semibold text-white mb-2">Lavanya M</h2>
        <p className="text-sm mb-4"> Developer</p>

        {/* Divider line */}
        <div className="h-[1px] w-full bg-white/10 mb-4"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Lavanya Matada. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;

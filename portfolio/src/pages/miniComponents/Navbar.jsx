import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setIsOpen(false);
  };

  const navLinks = [
    { name: "ABOUT", href: "#about" },
    { name: "EXPERIENCE", href: "#timeline" },
    { name: "SKILLS", href: "#skills" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-[100] w-[80%] bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] rounded-3xl sm:rounded-full transition-all duration-300">
      <div className="flex flex-col md:flex-row items-center justify-between py-2.5 px-6 sm:px-8">
        {/* Logo & Toggle */}
        <div className="flex w-full md:w-auto items-center justify-between">
          <Link
            to="/"
            onClick={scrollToTop}
            className="flex items-center cursor-pointer"
          >
            <img
              src="/images.png"
              alt="My Logo"
              className="h-10 sm:h-11 w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
            />
          </Link>

          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-300 hover:text-emerald-400 transition-colors p-1"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Links */}
        <ul
          className={`${
            isOpen
              ? "max-h-[350px] opacity-100 mt-4 mb-2"
              : "max-h-0 opacity-0 mt-0"
          } md:mt-0 flex w-full flex-col items-center md:items-start text-sm md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-1 lg:space-x-2 md:opacity-100 transition-all duration-300 ease-in-out overflow-hidden md:overflow-visible`}
        >
          {navLinks.map((link, index) => (
            <li key={index} className="w-full md:w-auto">
              <a
                className="block w-full text-center px-3 lg:px-4 py-2.5 rounded-full text-gray-300 font-medium tracking-wide text-xs sm:text-sm hover:text-white hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300"
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

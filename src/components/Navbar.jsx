import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiUser, FiCpu, FiBriefcase, FiMail, FiCode, FiAward } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: "Home", path: "/", icon: <FiUser /> },
    { name: "About", path: "/about", icon: <FiUser /> },
    { name: "Skills", path: "/skills", icon: <FiCpu /> },
    { name: "Projects", path: "/projects", icon: <FiBriefcase /> },
    { name: "Experience", path: "/experience", icon: <FiAward /> },
    { name: "Coding Profiles", path: "/coding-profiles", icon: <FiCode /> },
    { name: "Contact", path: "/contact", icon: <FiMail /> },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-darkBg/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center space-x-2 group">
          <span className="text-xl font-bold bg-gradient-to-r from-cyanAccent to-indigoAccent bg-clip-text text-transparent transition-all duration-300 font-sans">
            {portfolioData.personalInfo.name}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 ${
                  isActive
                    ? "bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="text-xs">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Hire Me Button (Desktop) */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-cyanAccent to-indigoAccent text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-300 hover:text-white p-2 rounded-md hover:bg-white/5 transition-all"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-darkBg/95 backdrop-blur-lg border-b border-white/5 px-6 pb-6 overflow-hidden"
          >
            <div className="flex flex-col space-y-3 pt-3">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-all flex items-center space-x-3 ${
                      isActive
                        ? "bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/20"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <Link
                to="/contact"
                className="w-full text-center py-3 rounded-xl text-base font-semibold bg-gradient-to-r from-cyanAccent to-indigoAccent text-white inline-block shadow-md mt-3"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
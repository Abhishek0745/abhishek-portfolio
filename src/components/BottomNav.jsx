import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiUser, FiBriefcase, FiMail } from "react-icons/fi";
import { motion } from "framer-motion";

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: <FiHome size={20} /> },
    { name: "About", path: "/about", icon: <FiUser size={20} /> },
    { name: "Work", path: "/projects", icon: <FiBriefcase size={20} /> },
    { name: "Contact", path: "/contact", icon: <FiMail size={20} /> },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="glass-panel px-6 py-3 rounded-full flex items-center space-x-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10"
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 relative ${
                isActive ? "text-cyanAccent" : "text-gray-400 hover:text-white"
              }`}
            >
              {/* Active Dot */}
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -bottom-3 w-1.5 h-1.5 bg-cyanAccent rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                />
              )}
              <div className={isActive ? "transform -translate-y-1 transition-transform" : "transition-transform"}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium font-sans">
                {item.name}
              </span>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
};

export default BottomNav;

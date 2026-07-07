import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCpu, FiLayout, FiDatabase, FiSettings, FiGrid, FiTerminal } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Skills = () => {
  const allSkills = portfolioData.skills;
  const [activeTab, setActiveTab] = useState("all");

  const categories = [
    { id: "all", name: "All Skills", icon: <FiGrid /> },
    { id: "backend", name: "Backend Development", icon: <FiCpu /> },
    { id: "frontend", name: "Frontend / UI", icon: <FiLayout /> },
    { id: "database", name: "Databases", icon: <FiDatabase /> },
    { id: "tools", name: "Dev Tools", icon: <FiSettings /> },
    { id: "concepts", name: "Core Concepts", icon: <FiTerminal /> },
  ];

  const getSkillsToDisplay = () => {
    if (activeTab === "all") {
      return Object.keys(allSkills).flatMap((cat) =>
        allSkills[cat].map((skill) => ({ ...skill, category: cat }))
      );
    }
    return allSkills[activeTab].map((skill) => ({ ...skill, category: activeTab }));
  };

  const skillsToDisplay = getSkillsToDisplay();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
    },
  };

  const cardVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case "backend":
        return "text-cyanAccent bg-cyanAccent/10 border-cyanAccent/20";
      case "frontend":
        return "text-indigoAccent bg-indigoAccent/10 border-indigoAccent/20";
      case "database":
        return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
      case "tools":
        return "text-amber-400 bg-amber-400/10 border-amber-400/20";
      default:
        return "text-purple-400 bg-purple-400/10 border-purple-400/20";
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case "backend":
        return <FiCpu className="text-cyanAccent text-lg" />;
      case "frontend":
        return <FiLayout className="text-indigoAccent text-lg" />;
      case "database":
        return <FiDatabase className="text-emerald-400 text-lg" />;
      case "tools":
        return <FiSettings className="text-amber-400 text-lg" />;
      default:
        return <FiTerminal className="text-purple-400 text-lg" />;
    }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      {/* Background radial glowing gradients */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full aurora-blob-2 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full aurora-blob-3 -z-10 animate-aurora-reverse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
            My Tech Stack
          </h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
            Skills & Core Competencies
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10 p-2 bg-white/5 rounded-3xl border border-white/5 max-w-5xl mx-auto lg:mx-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-semibold font-mono tracking-wide transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid without proficiency levels */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {skillsToDisplay.map((skill) => {
              const skillCategory = skill.category || activeTab;
              return (
                <motion.div
                  key={`${skillCategory}-${skill.name}`}
                  variants={cardVariants}
                  layout
                  className="glass-panel-interactive p-4.5 rounded-2xl relative overflow-hidden group border border-white/5 flex items-center space-x-3"
                >
                  {/* Glowing background card element on hover */}
                  <div className="absolute -inset-px bg-gradient-to-r from-cyanAccent/10 to-indigoAccent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none" />

                  {/* Icon */}
                  <div className="shrink-0 p-2 rounded-xl bg-white/5 border border-white/5">
                    {getCategoryIcon(skillCategory)}
                  </div>

                  {/* Name and Tag */}
                  <div className="space-y-0.5 min-w-0 flex-grow">
                    <h3 className="text-sm font-bold text-white group-hover:text-cyanAccent transition-colors truncate">
                      {skill.name}
                    </h3>
                    <span
                      className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block"
                    >
                      {skillCategory}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;

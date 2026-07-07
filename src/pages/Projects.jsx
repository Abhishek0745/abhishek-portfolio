import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder, FiCheckCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Projects = () => {
  const projects = portfolioData.projects;
  const [filter, setFilter] = useState("all"); // 'all', 'fullstack', 'backend'

  // Map database categories to UI filters
  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "fullstack") return p.category === "Full Stack";
    if (filter === "backend") return p.category === "Backend Focus";
    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  // Render a CSS dashboard mockup inside the card to look like a premium SaaS preview
  const renderMockup = (projectId) => {
    switch (projectId) {
      case "hiresense-ai":
        return (
          <div className="w-full h-40 bg-slate-950/80 rounded-t-2xl border-b border-white/5 p-4 flex flex-col justify-between overflow-hidden relative font-mono text-[9px] text-cyanAccent select-none">
            {/* Header bar */}
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-white font-bold">&lt;HireSense.AI /&gt;</span>
              <span className="bg-cyanAccent/10 text-cyanAccent px-1.5 py-0.5 rounded text-[8px]">Active Filter</span>
            </div>
            {/* Mock layout columns */}
            <div className="grid grid-cols-3 gap-2 py-2">
              <div className="bg-white/5 border border-white/10 rounded p-1.5 space-y-1">
                <span className="text-[7px] text-gray-500">RESUME MATCH</span>
                <p className="text-white font-bold">92%</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded p-1.5 space-y-1">
                <span className="text-[7px] text-gray-500">KEYWORDS</span>
                <p className="text-white font-bold">Java, Spring</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded p-1.5 space-y-1">
                <span className="text-[7px] text-gray-500">STATUS</span>
                <p className="text-emerald-400 font-bold">Screened</p>
              </div>
            </div>
            <div className="bg-white/5 p-1.5 rounded border border-white/10 text-gray-400 text-[8px] flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent animate-pulse" />
              <span>Query: "Full Stack Engineer" - Found 45 applications...</span>
            </div>
            {/* Floating particle */}
            <div className="absolute top-1/2 left-2/3 w-28 h-28 bg-cyanAccent/10 rounded-full filter blur-xl pointer-events-none" />
          </div>
        );
      case "votezy":
        return (
          <div className="w-full h-40 bg-slate-950/80 rounded-t-2xl border-b border-white/5 p-4 flex flex-col justify-between overflow-hidden relative font-mono text-[9px] text-indigoAccent select-none">
            {/* Header bar */}
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-white font-bold">VOTEZY SECURE PORTAL</span>
              <span className="bg-indigoAccent/20 text-indigoAccent px-1.5 py-0.5 rounded text-[8px] border border-indigoAccent/30">AES-256</span>
            </div>
            {/* Ballot mock data */}
            <div className="py-2 space-y-1.5">
              <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded px-2 py-1">
                <span className="text-white">Candidate A (Spring Developer)</span>
                <span className="text-indigoAccent font-bold">48% [✓]</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded px-2 py-1">
                <span className="text-gray-400">Candidate B (Python Developer)</span>
                <span className="text-gray-400 font-bold">32%</span>
              </div>
            </div>
            <div className="text-[7px] text-gray-500 flex justify-between border-t border-white/10 pt-2">
              <span>Token: JWT.Header.Payload.Signature</span>
              <span className="text-emerald-400 font-bold">VOTE SIGNED</span>
            </div>
            {/* Ambient light blob */}
            <div className="absolute bottom-0 left-10 w-24 h-24 bg-indigoAccent/10 rounded-full filter blur-xl pointer-events-none" />
          </div>
        );
      case "apnidukaan":
        return (
          <div className="w-full h-40 bg-slate-950/80 rounded-t-2xl border-b border-white/5 p-4 flex flex-col justify-between overflow-hidden relative font-mono text-[9px] text-emerald-400 select-none">
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-white font-bold">ApniDukaan E-Shop</span>
              <span className="text-emerald-400">React Frontend</span>
            </div>
            {/* Shop item list */}
            <div className="grid grid-cols-2 gap-2 py-2">
              <div className="bg-white/5 border border-white/5 rounded p-1.5 flex flex-col justify-between">
                <span className="text-white text-[8px]">Mechanical Keyboard</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-emerald-400 font-bold">$99.00</span>
                  <span className="bg-emerald-400/10 text-emerald-400 px-1 rounded text-[7px]">+ Add</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 rounded p-1.5 flex flex-col justify-between">
                <span className="text-white text-[8px]">Developer Headset</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-emerald-400 font-bold">$149.00</span>
                  <span className="bg-emerald-400/10 text-emerald-400 px-1 rounded text-[7px]">+ Add</span>
                </div>
              </div>
            </div>
            {/* Cart summary */}
            <div className="flex justify-between items-center bg-white/5 px-2 py-1 rounded text-[8px] text-gray-400">
              <span>Cart: 2 items</span>
              <span className="text-white font-bold">Total: $248.00</span>
            </div>
            <div className="absolute top-1/3 left-1/2 w-24 h-24 bg-emerald-400/5 rounded-full filter blur-xl pointer-events-none" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] rounded-full aurora-blob-3 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full aurora-blob-1 -z-10 animate-aurora-reverse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Page Heading */}
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
            My Portfolio
          </h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
            Featured Projects
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex items-center justify-center md:justify-start space-x-2 p-1 bg-white/5 rounded-2xl border border-white/5 max-w-sm mb-10 mx-auto md:mx-0">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 font-mono ${
              filter === "all"
                ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            All Work
          </button>
          <button
            onClick={() => setFilter("fullstack")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 font-mono ${
              filter === "fullstack"
                ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Full Stack
          </button>
          <button
            onClick={() => setFilter("backend")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 font-mono ${
              filter === "backend"
                ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Backend
          </button>
        </div>

        {/* Projects Grid */}
        <motion.div
          key={filter}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                layout
                className="glass-panel rounded-3xl overflow-hidden relative group border border-white/5 flex flex-col h-full hover:border-cyanAccent/30 hover:shadow-[0_10px_35px_rgba(6,182,212,0.1)] transition-all duration-300"
              >
                {/* Tech preview mockup panel at top */}
                {renderMockup(project.id)}

                {/* Body Content */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  {/* Category & Title */}
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-1.5">
                      <FiFolder className="text-cyanAccent text-sm" />
                      <span className="text-[10px] font-semibold font-mono uppercase tracking-wider text-cyanAccent">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyanAccent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      {project.description}
                    </p>
                  </div>

                  {/* Highlights checklist */}
                  <div className="space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest mb-1.5">
                      Core Features
                    </h5>
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-[11px] text-gray-300">
                        <FiCheckCircle className="text-indigoAccent shrink-0 mt-0.5 text-xs" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-semibold font-mono bg-white/5 border border-white/5 text-gray-300"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Links Action Row */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      <FiGithub className="mr-1.5" size={14} />
                      Source Code
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_10px_rgba(6,182,212,0.15)] hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
                    >
                      <FiExternalLink className="mr-1.5" size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;

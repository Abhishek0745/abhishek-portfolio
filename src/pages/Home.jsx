import React, { useState, useEffect } from "react";
import myPic from "../assets/myPic.jpg";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiDownload, FiMessageSquare, FiGithub, FiLinkedin, FiMonitor, FiServer, FiLayout, FiCpu, FiExternalLink } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

// ================================================================
const LEETCODE_USERNAME = portfolioData.codingProfiles.leetcode.username;
const GFG_USERNAME = portfolioData.codingProfiles.gfg.username;
const GDRIVE_PROFILE_IMG = portfolioData.personalInfo.directProfileImg;
// ================================================================

const Home = () => {
  const { name, resumeUrl, socials } = portfolioData.personalInfo;
  
  // State for Live Stats
  const [lcData, setLcData] = useState(null);
  const [gfgData, setGfgData] = useState(null);

  useEffect(() => {
    // Fetch LeetCode Solved Stats
    fetch(`https://alfa-leetcode-api.onrender.com/${LEETCODE_USERNAME}/solved`)
      .then(r => r.json())
      .then(data => setLcData(data))
      .catch(() => setLcData(null));
      
    // Fetch GFG (Using static fallback if API not available)
    setGfgData(portfolioData.codingProfiles.gfg);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="relative min-h-screen pt-12 pb-32 flex flex-col items-center z-10 overflow-hidden text-center w-full">
      {/* Background aurora grids */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full aurora-blob-1 -z-10 animate-aurora-slow opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full aurora-blob-2 -z-10 animate-aurora-reverse opacity-40" />

      <div className="max-w-6xl mx-auto px-6 w-full flex flex-col items-center">
        
        {/* --- 1. HERO SECTION --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center w-full"
        >
          {/* Top Pill */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-cyanAccent/30 bg-darkBg shadow-[0_0_15px_rgba(0,242,254,0.15)]">
              <span className="w-2 h-2 rounded-full bg-cyanAccent mr-2 animate-pulse" />
              <span className="text-[11px] font-mono text-cyanAccent uppercase tracking-widest font-bold">
                {name} • Open to work
              </span>
            </div>
          </motion.div>

          {/* Avatar */}
          <motion.div variants={itemVariants} className="relative w-40 h-40 md:w-48 md:h-48 mb-6">
            <div className="absolute inset-0 rounded-full border border-dashed border-cyanAccent/40 animate-spin-slow pointer-events-none" />
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyanAccent/20 to-neonGreen/20 blur-xl pointer-events-none" />
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-2xl relative z-10 p-1 bg-darkBg">
              <img
                src={myPic}
                alt={name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://ui-avatars.com/api/?name=Abhishek+Yadav&background=0D0D12&color=00f2fe&size=200";
                }}
              />
            </div>
            {/* Tech tag floating */}
            <div className="absolute -bottom-2 -right-4 px-3 py-1 bg-darkBg border border-white/10 rounded-full text-[10px] font-mono text-gray-300 shadow-lg z-20 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-neonOrange mr-1.5" />
              Java • Spring Boot
            </div>
          </motion.div>

          {/* Opportunities Badge */}
          <motion.div variants={itemVariants} className="mb-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-neonGreen/10 text-neonGreen border border-neonGreen/20 flex items-center shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <FiZap className="mr-1.5" /> Available for new opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-cyanAccent to-neonOrange bg-clip-text text-transparent">{name}</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-gray-400 text-lg md:text-xl font-medium mb-8 max-w-2xl">
            Backend Developer specializing in <span className="text-neonGreen font-semibold">Java & Spring Boot</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-6">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 rounded-full text-sm font-bold bg-cyanAccent text-darkBg hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] transition-all transform hover:scale-105"
            >
              <FiDownload className="mr-2" size={16} /> Download Resume
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 rounded-full text-sm font-bold glass-panel text-white hover:border-white/30 transition-all transform hover:scale-105"
            >
              <FiMessageSquare className="mr-2" size={16} /> Let's Talk
            </Link>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-20">
            <a href={socials.github} target="_blank" rel="noopener" className="p-2.5 rounded-full glass-panel text-gray-300 hover:text-white hover:border-cyanAccent transition-all"><FiGithub size={18} /></a>
            <a href={socials.linkedin} target="_blank" rel="noopener" className="p-2.5 rounded-full glass-panel text-gray-300 hover:text-white hover:border-cyanAccent transition-all"><FiLinkedin size={18} /></a>
            <a href={socials.leetcode} target="_blank" rel="noopener" className="p-2.5 rounded-full glass-panel text-gray-300 hover:text-white hover:border-cyanAccent transition-all font-mono font-bold text-xs">LC</a>
            <a href={socials.gfg} target="_blank" rel="noopener" className="p-2.5 rounded-full glass-panel text-gray-300 hover:text-white hover:border-cyanAccent transition-all font-mono font-bold text-xs">GFG</a>
          </motion.div>
        </motion.div>

        {/* --- 2. TECHNICAL SKILLS SECTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="w-full mb-24 text-left"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white mb-2">Technical Skills</h2>
            <p className="text-sm text-gray-400 font-mono">Technologies and concepts I work with</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Programming Languages */}
            <div className="glass-panel p-6 rounded-2xl border-t border-t-cyanAccent/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyanAccent/10 blur-2xl rounded-full" />
              <div className="flex items-center mb-6">
                <div className="p-2 rounded-lg bg-cyanAccent/10 text-cyanAccent mr-3"><FiMonitor size={20} /></div>
                <h3 className="font-bold text-white">Programming Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Java", "C", "C++", "JavaScript", "HTML", "Python"].map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] text-gray-300">{skill}</span>
                ))}
              </div>
              <div className="space-y-4">
                <SkillBar name="Java" progress="85%" color="bg-cyanAccent" />
                <SkillBar name="C++" progress="75%" color="bg-cyanAccent" />
                <SkillBar name="JavaScript" progress="75%" color="bg-cyanAccent" />
                <SkillBar name="Python" progress="50%" color="bg-cyanAccent" />
              </div>
            </div>

            {/* Backend Development */}
            <div className="glass-panel p-6 rounded-2xl border-t border-t-neonGreen/50 relative overflow-hidden group md:col-span-1 lg:col-span-2 xl:col-span-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonGreen/10 blur-2xl rounded-full" />
              <div className="flex items-center mb-6">
                <div className="p-2 rounded-lg bg-neonGreen/10 text-neonGreen mr-3"><FiServer size={20} /></div>
                <h3 className="font-bold text-white">Backend Development</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Spring Boot", "Spring Security", "Spring Data JPA", "MySQL"].map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] text-gray-300">{skill}</span>
                ))}
              </div>
              <div className="space-y-4">
                <SkillBar name="Spring Boot" progress="75%" color="bg-neonGreen" />
                <SkillBar name="Spring Security" progress="75%" color="bg-neonGreen" />
                <SkillBar name="Spring Data JPA" progress="80%" color="bg-neonGreen" />
                <SkillBar name="MySQL" progress="85%" color="bg-neonGreen" />
              </div>
            </div>

            {/* Frontend Development */}
            <div className="glass-panel p-6 rounded-2xl border-t border-t-neonMagenta/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonMagenta/10 blur-2xl rounded-full" />
              <div className="flex items-center mb-6">
                <div className="p-2 rounded-lg bg-neonMagenta/10 text-neonMagenta mr-3"><FiLayout size={20} /></div>
                <h3 className="font-bold text-white">Frontend Development</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {["React.js", "Tailwind CSS", "HTML5", "CSS3"].map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] text-gray-300">{skill}</span>
                ))}
              </div>
              <div className="space-y-4">
                <SkillBar name="React.js" progress="70%" color="bg-neonMagenta" />
                <SkillBar name="Tailwind CSS" progress="75%" color="bg-neonMagenta" />
                <SkillBar name="HTML/CSS" progress="85%" color="bg-neonMagenta" />
              </div>
            </div>

            {/* Core CS Concepts */}
            <div className="glass-panel p-6 rounded-2xl border-t border-t-neonOrange/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonOrange/10 blur-2xl rounded-full" />
              <div className="flex items-center mb-6">
                <div className="p-2 rounded-lg bg-neonOrange/10 text-neonOrange mr-3"><FiCpu size={20} /></div>
                <h3 className="font-bold text-white">Core CS Concepts</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Data Structures & Algorithms", "Object Oriented Programming", "Database Management System", "Software Engineering", "Operating System", "Computer Networks"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-gray-300 mb-2">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- 3. PROBLEM SOLVING STATS SECTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="w-full text-left max-w-4xl"
        >
          <div className="text-center mb-10 flex flex-col items-center">
            <span className="px-3 py-1 rounded-full border border-neonGreen/30 bg-neonGreen/10 text-[10px] font-mono text-neonGreen uppercase tracking-widest mb-4">
              Coding Profiles
            </span>
            <h2 className="text-3xl font-extrabold text-white mb-2">Problem Solving <span className="text-neonGreen">Stats</span></h2>
            <p className="text-sm text-gray-400 font-mono">Live tracker of my competitive programming journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LeetCode Live Card */}
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between group hover:border-neonOrange/30 transition-all">
              <div className="flex flex-col">
                <span className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-1">LeetCode</span>
                <span className="text-3xl font-bold text-white">
                  {lcData ? lcData.solvedProblem : "Loading..."} <span className="text-sm font-normal text-gray-500">problems</span>
                </span>
                {lcData && (
                  <div className="flex space-x-3 mt-3 text-xs font-mono">
                    <span className="text-neonGreen">Easy: {lcData.easySolved}</span>
                    <span className="text-neonOrange">Med: {lcData.mediumSolved}</span>
                    <span className="text-red-400">Hard: {lcData.hardSolved}</span>
                  </div>
                )}
              </div>
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 text-gray-400 hover:text-neonOrange hover:bg-neonOrange/10 transition-all">
                <FiExternalLink size={20} />
              </a>
            </div>

            {/* GFG Static Card */}
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between group hover:border-neonGreen/30 transition-all">
              <div className="flex flex-col">
                <span className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-1">GeeksforGeeks</span>
                <span className="text-3xl font-bold text-white">
                  {gfgData ? gfgData.totalProblemsSolved : "100+"} <span className="text-sm font-normal text-gray-500">problems</span>
                </span>
                <div className="flex space-x-3 mt-3 text-xs font-mono">
                  <span className="text-cyanAccent">Score: {gfgData ? gfgData.codingScore : "311"}</span>
                  <span className="text-gray-400">{gfgData ? gfgData.rank : "Institute Rank Holder"}</span>
                </div>
              </div>
              <a href={socials.gfg} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 text-gray-400 hover:text-neonGreen hover:bg-neonGreen/10 transition-all">
                <FiExternalLink size={20} />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

// Mini component for Progress Bars
const SkillBar = ({ name, progress, color }) => (
  <div className="flex flex-col">
    <div className="flex justify-between items-center mb-1">
      <span className="text-[10px] text-white font-mono">{name}</span>
      <span className="text-[10px] text-gray-500 font-mono">{progress}</span>
    </div>
    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: progress }} />
    </div>
  </div>
);

// Icon component needed that was missing in imports
const FiZap = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

export default Home;
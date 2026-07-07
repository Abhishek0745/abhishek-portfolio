import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBookOpen, FiActivity, FiAward, FiCheckCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const FiZap = ({ className, size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 16} height={size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const About = () => {
  const { description, education, journey, experience, hackathons, certifications } = portfolioData.about;
  const [activeTab, setActiveTab] = useState("journey");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full aurora-blob-3 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full aurora-blob-1 -z-10 animate-aurora-reverse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Page Heading */}
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">Get To Know Me</h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">About Myself</h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="lg:col-span-5 space-y-6">
            {/* Professional Summary */}
            <motion.div variants={itemVariants} className="glass-panel p-6 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyanAccent/10 rounded-full filter blur-xl pointer-events-none" />
              <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                <FiActivity className="text-cyanAccent mr-2" /> Professional Summary
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">{description}</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-cyanAccent">
                {["DSA Solver", "Backend Developer", "Problem Solver", "API Architect"].map((badge) => (
                  <div key={badge} className="flex items-center space-x-1.5 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    <FiCheckCircle className="text-indigoAccent shrink-0" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education Card */}
            {education.map((edu, idx) => (
              <motion.div key={idx} variants={itemVariants} className="glass-panel p-6 rounded-3xl relative border-l-4 border-l-cyanAccent overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigoAccent/10 rounded-full filter blur-xl pointer-events-none" />
                <h3 className="text-lg font-bold text-white mb-2 flex items-center">
                  <FiBookOpen className="text-cyanAccent mr-2" /> Education Credentials
                </h3>
                <h4 className="text-sm font-semibold text-white font-mono">{edu.degree}</h4>
                <p className="text-xs text-gray-400 font-mono mt-0.5">{edu.institution}</p>
                <p className="text-xs text-indigoAccent font-mono mt-1">{edu.duration} | {edu.status}</p>
                <div className="mt-4 flex items-center justify-between bg-white/5 px-4 py-3 rounded-2xl border border-white/5">
                  <div className="space-y-0.5">
                    <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">Current Score</span>
                    <p className="text-lg font-bold text-white font-mono">{edu.grade}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border-4 border-cyanAccent/30 border-t-cyanAccent flex items-center justify-center font-bold text-xs text-cyanAccent font-mono">
                    7.68
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side: Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-center lg:justify-start space-x-2 p-1.5 bg-white/5 rounded-2xl border border-white/5 max-w-sm">
              <button
                onClick={() => setActiveTab("journey")}
                className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 font-mono ${activeTab === "journey" ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)]" : "text-gray-400 hover:text-white"}`}
              >
                Learning Journey
              </button>
              <button
                onClick={() => setActiveTab("education")}
                className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 font-mono ${activeTab === "education" ? "bg-gradient-to-r from-cyanAccent to-indigoAccent text-darkBg shadow-[0_0_15px_rgba(6,182,212,0.2)]" : "text-gray-400 hover:text-white"}`}
              >
                Education & Experience
              </button>
            </div>

            <div className="relative pl-6 border-l border-white/10 space-y-8 py-2">
              <AnimatePresence mode="wait">
                {activeTab === "journey" ? (
                  <motion.div key="journey" variants={timelineVariants} initial="hidden" animate="visible" exit="hidden" className="space-y-8">
                    {journey.map((step, idx) => (
                      <motion.div key={idx} variants={itemVariants} className="relative group">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-darkBg border-2 border-cyanAccent group-hover:bg-cyanAccent transition-all duration-300 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyanAccent group-hover:bg-darkBg" />
                        </div>
                        <div className="glass-panel p-5 rounded-2xl group-hover:border-cyanAccent/30 transition-all">
                          <span className="text-xs text-cyanAccent font-semibold font-mono tracking-wider">{step.duration}</span>
                          <h4 className="text-base font-bold text-white mt-0.5 group-hover:text-cyanAccent transition-colors">{step.title}</h4>
                          <p className="text-xs text-gray-400 mt-2 leading-relaxed">{step.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div key="education" variants={timelineVariants} initial="hidden" animate="visible" exit="hidden" className="space-y-8">
                    {education.map((edu, idx) => (
                      <motion.div key={`edu-${idx}`} variants={itemVariants} className="relative group">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-darkBg border-2 border-indigoAccent group-hover:bg-indigoAccent transition-all duration-300 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigoAccent group-hover:bg-darkBg" />
                        </div>
                        <div className="glass-panel p-5 rounded-2xl group-hover:border-indigoAccent/30 transition-all">
                          <span className="text-xs text-indigoAccent font-semibold font-mono tracking-wider uppercase">Education | {edu.duration}</span>
                          <h4 className="text-base font-bold text-white mt-0.5 group-hover:text-indigoAccent transition-colors">{edu.degree}</h4>
                          <p className="text-xs text-gray-300 font-mono mt-1">{edu.institution}</p>
                          <p className="text-xs text-gray-400 mt-2 leading-relaxed">{edu.details} Current CGPA of {edu.grade.split(": ")[1]} in CSE curriculum.</p>
                        </div>
                      </motion.div>
                    ))}
                    {experience.map((exp, idx) => (
                      <motion.div key={`exp-${idx}`} variants={itemVariants} className="relative group">
                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-darkBg border-2 border-cyanAccent group-hover:bg-cyanAccent transition-all duration-300 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyanAccent group-hover:bg-darkBg" />
                        </div>
                        <div className="glass-panel p-5 rounded-2xl group-hover:border-cyanAccent/30 transition-all">
                          <span className="text-xs text-cyanAccent font-semibold font-mono tracking-wider uppercase">Experience | {exp.duration}</span>
                          <h4 className="text-base font-bold text-white mt-0.5 group-hover:text-cyanAccent transition-colors">{exp.role}</h4>
                          <p className="text-xs text-gray-300 font-mono mt-1">{exp.company}</p>
                          <p className="text-xs text-gray-400 mt-2 leading-relaxed">{exp.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ====== ACHIEVEMENTS SECTION ====== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <span className="px-3 py-1 rounded-full border border-neonOrange/30 bg-neonOrange/10 text-[10px] font-mono text-neonOrange uppercase tracking-widest mb-4 inline-block">
              Achievements
            </span>
            <h2 className="text-3xl font-extrabold text-white mb-2">
              Hackathons & <span className="text-cyanAccent">Certifications</span>
            </h2>
            <p className="text-sm text-gray-400 font-mono">Competitions I've competed in and credentials I've earned</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Hackathons */}
            <div>
              <h3 className="text-lg font-bold text-white mb-5 flex items-center">
                <FiZap className="text-neonOrange mr-2" size={18} /> Hackathons
              </h3>
              <div className="space-y-5">
                {hackathons && hackathons.map((h, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-panel p-5 rounded-2xl border-l-4 border-l-neonOrange/60 hover:border-l-neonOrange hover:shadow-[0_4px_20px_rgba(251,146,60,0.1)] transition-all group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-neonOrange transition-colors">{h.name}</h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">{h.organizer}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-neonOrange/10 border border-neonOrange/20 text-[10px] font-mono text-neonOrange whitespace-nowrap">{h.result}</span>
                        <span className="text-[10px] text-gray-500 font-mono">{h.duration}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{h.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-lg font-bold text-white mb-5 flex items-center">
                <FiAward className="text-cyanAccent mr-2" size={18} /> Certifications
              </h3>
              <div className="space-y-3">
                {certifications && certifications.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="glass-panel px-5 py-4 rounded-2xl flex items-center space-x-4 hover:border-cyanAccent/30 hover:shadow-[0_4px_20px_rgba(6,182,212,0.05)] transition-all group"
                  >
                    <div className="text-2xl shrink-0">{cert.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-white group-hover:text-cyanAccent transition-colors">{cert.name}</h4>
                      <p className="text-[10px] text-gray-400 font-mono mt-0.5">{cert.issuer}</p>
                    </div>
                    <FiCheckCircle className="text-cyanAccent shrink-0" size={14} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        {/* ====== END ACHIEVEMENTS SECTION ====== */}

      </div>
    </div>
  );
};

export default About;
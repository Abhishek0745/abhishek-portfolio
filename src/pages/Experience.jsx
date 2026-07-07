import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiBookmark, FiZap, FiCalendar, FiCheckCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Experience = () => {
  const achievements = portfolioData.achievements;
  const certificates = portfolioData.certificates;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      {/* Background aurora */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] rounded-full aurora-blob-3 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full aurora-blob-2 -z-10 animate-aurora-reverse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Page Title */}
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
            Milestones and Certificates
          </h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
            Experience and Achievements
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Top grid: Hackathons + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Left: Hackathons */}
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <FiZap className="text-cyanAccent mr-2" />
              Hackathons and Contests
            </h3>

            <div className="relative pl-6 border-l border-white/10 space-y-8 py-2">
              {achievements
                .filter((a) => a.title.toLowerCase().includes("sangam") || a.badge === "Finalist")
                .map((achievement, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative group"
                  >
                    {/* Bullet */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-darkBg border-2 border-cyanAccent group-hover:bg-cyanAccent transition-all duration-300 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyanAccent group-hover:bg-darkBg" />
                    </div>

                    <div className="glass-panel p-6 rounded-2xl group-hover:border-cyanAccent/30 transition-all">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <span className="text-xs text-cyanAccent font-semibold font-mono tracking-wider">
                          {achievement.date}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-xs font-mono bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/20">
                          {achievement.badge}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white mt-1 group-hover:text-cyanAccent transition-colors">
                        {achievement.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-mono mt-0.5">{achievement.issuer}</p>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>

          {/* Right: Other Achievements */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <FiAward className="text-indigoAccent mr-2" />
              Core Milestones
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6"
            >
              {achievements
                .filter((a) => !a.title.toLowerCase().includes("sangam") && a.badge !== "Finalist")
                .map((achievement, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="glass-panel p-6 rounded-3xl relative overflow-hidden group hover:border-indigoAccent/30 hover:shadow-[0_4px_25px_rgba(139,92,246,0.08)] transition-all duration-300"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-indigoAccent/5 rounded-full filter blur-lg pointer-events-none group-hover:bg-indigoAccent/10 transition-colors" />

                    <div className="flex justify-between items-start mb-2">
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/5 text-indigoAccent">
                        <FiBookmark size={20} />
                      </div>
                      <span className="text-xs font-semibold font-mono px-2 py-0.5 rounded-full border border-indigoAccent/30 bg-indigoAccent/10 text-indigoAccent">
                        {achievement.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white group-hover:text-indigoAccent transition-colors">
                      {achievement.title}
                    </h4>
                    <p className="text-xs text-indigoAccent font-mono mt-0.5 flex items-center space-x-1">
                      <FiCalendar size={10} />
                      <span>{achievement.issuer} | {achievement.date}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                      {achievement.description}
                    </p>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        </div>

        {/* Certificates Section */}
        <div>
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
              Verified Credentials
            </h4>
            <h2 className="text-3xl font-extrabold tracking-tight text-white mt-1">
              Certificates
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {certificates.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-panel p-6 rounded-3xl relative overflow-hidden group hover:border-cyanAccent/30 hover:shadow-[0_4px_25px_rgba(59,130,246,0.08)] transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyanAccent/5 rounded-full filter blur-lg pointer-events-none group-hover:bg-cyanAccent/10 transition-colors" />

                {/* Grade badge */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5 text-cyanAccent">
                    <FiCheckCircle size={18} />
                  </div>
                  <span className="text-xs font-semibold font-mono px-2 py-0.5 rounded-full border border-cyanAccent/30 bg-cyanAccent/10 text-cyanAccent">
                    {cert.grade}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white group-hover:text-cyanAccent transition-colors leading-snug">
                  {cert.title}
                </h4>
                <p className="text-xs text-cyanAccent font-mono mt-1 flex items-center space-x-1">
                  <FiCalendar size={10} />
                  <span>{cert.issuer} | {cert.date}</span>
                </p>
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                  {cert.details}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
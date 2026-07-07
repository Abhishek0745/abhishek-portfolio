import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiCode, FiAward, FiTrendingUp, FiLoader, FiAlertCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

// ─── LeetCode Live API Section ────────────────────────────────────────────────
const LeetCodeSection = () => {
  const { username, profileUrl } = portfolioData.codingProfiles.leetcode;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchLeetCode = async () => {
      try {
        // Using alfa-leetcode-api (free, no auth required)
        const res = await fetch(`https://alfa-leetcode-api.onrender.com/${username}`);
        if (!res.ok) throw new Error("API error");
        const json = await res.json();
        setData(json);
      } catch {
        try {
          // Fallback: leetcode-stats-api
          const res2 = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
          if (!res2.ok) throw new Error("Fallback API error");
          const json2 = await res2.json();
          setData({
            totalSolved: json2.totalSolved,
            easySolved: json2.easySolved,
            mediumSolved: json2.mediumSolved,
            hardSolved: json2.hardSolved,
            ranking: json2.ranking,
            totalSubmissions: [{ submissions: json2.totalSubmissions }]
          });
        } catch {
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLeetCode();
  }, [username]);

  const statItems = data
    ? [
        { label: "Total Solved", value: data.totalSolved ?? "—", color: "text-cyanAccent" },
        { label: "Easy", value: data.easySolved ?? "—", color: "text-emerald-400" },
        { label: "Medium", value: data.mediumSolved ?? "—", color: "text-amber-400" },
        { label: "Hard", value: data.hardSolved ?? "—", color: "text-red-400" },
        { label: "Ranking", value: data.ranking ? `#${data.ranking.toLocaleString()}` : "—", color: "text-indigoAccent" },
      ]
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full filter blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-xs text-amber-400 font-semibold font-mono tracking-wider uppercase">
            Live Data — Problem Solving
          </span>
          <h3 className="text-2xl font-extrabold text-white mt-1">LeetCode</h3>
          <p className="text-sm text-gray-400 font-mono mt-0.5">@{username}</p>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-white/5 border border-white/5 text-amber-400 hover:bg-amber-400/10 hover:border-amber-400/20 transition-all"
          aria-label="LeetCode Profile"
        >
          <FiExternalLink size={18} />
        </a>
      </div>

      {/* Content */}
      {loading && (
        <div className="flex items-center justify-center py-10 text-gray-400">
          <FiLoader className="animate-spin mr-2" size={20} />
          <span className="text-sm font-mono">Fetching live data...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-center py-10 text-red-400">
          <FiAlertCircle className="mr-2" size={20} />
          <div className="text-sm font-mono text-center">
            <p>Could not load live data.</p>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline mt-1 inline-block">
              View profile directly on LeetCode
            </a>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {statItems.map((item) => (
            <div
              key={item.label}
              className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center"
            >
              <p className={`text-2xl font-extrabold font-mono ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-400 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Profile Button */}
      <div className="mt-6">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all"
        >
          View Full LeetCode Profile
          <FiExternalLink className="ml-1.5" size={14} />
        </a>
      </div>
    </motion.div>
  );
};

// ─── GFG Static Section ────────────────────────────────────────────────────────
const GFGSection = () => {
  const gfg = portfolioData.codingProfiles.gfg;

  const stats = [
    { label: "Problems Solved", value: gfg.totalProblemsSolved + "+", color: "text-emerald-400" },
    { label: "Coding Score", value: gfg.codingScore, color: "text-cyanAccent" },
    { label: "Institute", value: gfg.institute, color: "text-white" },
    { label: "Language", value: gfg.languagesUsed, color: "text-indigoAccent" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full filter blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-xs text-emerald-400 font-semibold font-mono tracking-wider uppercase">
            Static Profile Data
          </span>
          <h3 className="text-2xl font-extrabold text-white mt-1">GeeksforGeeks</h3>
          <p className="text-sm text-gray-400 font-mono mt-0.5">@{gfg.username}</p>
        </div>
        <a
          href={gfg.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-white/5 border border-white/5 text-emerald-400 hover:bg-emerald-400/10 hover:border-emerald-400/20 transition-all"
          aria-label="GeeksforGeeks Profile"
        >
          <FiExternalLink size={18} />
        </a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center"
          >
            <p className={`text-xl font-extrabold font-mono ${item.color}`}>{item.value}</p>
            <p className="text-xs text-gray-400 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Badge Row */}
      <div className="mt-4 flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
        <span className="text-xs text-gray-400">Status</span>
        <span className="text-xs text-emerald-400 font-bold">{gfg.rank}</span>
      </div>

      {/* Profile Button */}
      <div className="mt-6">
        <a
          href={gfg.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
        >
          View GeeksforGeeks Profile
          <FiExternalLink className="ml-1.5" size={14} />
        </a>
      </div>
    </motion.div>
  );
};

// ─── TakeUForward Summary Section ──────────────────────────────────────────────
const TUFSection = () => {
  const tuf = portfolioData.codingProfiles.takeuforward;

  const summaryStats = [
    { label: "DSA Sheet", value: "A2Z", color: "text-cyanAccent" },
    { label: "Total Topics", value: tuf.totalTopics, color: "text-indigoAccent" },
    { label: "Total Problems", value: tuf.totalProblems + "+", color: "text-amber-400" },
    { label: "Progress", value: "Active", color: "text-emerald-400" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyanAccent/5 rounded-full filter blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-xs text-cyanAccent font-semibold font-mono tracking-wider uppercase">
            DSA Learning Path
          </span>
          <h3 className="text-2xl font-extrabold text-white mt-1">TakeUForward (Striver)</h3>
          <p className="text-sm text-gray-400 font-mono mt-0.5">A2Z DSA Sheet — Full Course</p>
        </div>
        <a
          href={tuf.sheetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-white/5 border border-white/5 text-cyanAccent hover:bg-cyanAccent/10 hover:border-cyanAccent/20 transition-all"
          aria-label="TakeUForward A2Z Sheet"
        >
          <FiExternalLink size={18} />
        </a>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {summaryStats.map((item) => (
          <div
            key={item.label}
            className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center"
          >
            <p className={`text-2xl font-extrabold font-mono ${item.color}`}>{item.value}</p>
            <p className="text-xs text-gray-400 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-6">
        Actively following the <strong className="text-white">Striver A2Z DSA Course</strong> on TakeUForward — a structured curriculum of {tuf.totalTopics} topics covering {tuf.totalProblems}+ problems from fundamentals through advanced algorithms including Binary Search, Graphs, DP, and more.
      </p>

      {/* Sheet Link */}
      <a
        href={tuf.sheetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyanAccent to-indigoAccent text-white shadow-[0_0_15px_rgba(59,130,246,0.15)] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all"
      >
        View A2Z DSA Sheet on TakeUForward
        <FiExternalLink className="ml-1.5" size={14} />
      </a>
    </motion.div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────
const CodingProfiles = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-20 z-10 overflow-hidden">
      {/* Background aurora glows */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full aurora-blob-1 -z-10 animate-aurora-slow" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full aurora-blob-3 -z-10 animate-aurora-reverse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Page Heading */}
        <div className="text-center md:text-left mb-12">
          <h4 className="text-sm font-semibold text-cyanAccent font-mono tracking-widest uppercase">
            Coding Profiles
          </h4>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-1">
            DSA and Competitive Programming
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-cyanAccent to-indigoAccent mt-3 rounded-full mx-auto md:mx-0" />
        </div>

        {/* LeetCode + GFG Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <LeetCodeSection />
          <GFGSection />
        </div>

        {/* TUF Full Width */}
        <TUFSection />
      </div>
    </div>
  );
};

export default CodingProfiles;
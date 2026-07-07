import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiCode, FiMapPin } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

const Footer = () => {
  const { socials, name, location, title } = portfolioData.personalInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-darkBg relative z-10 py-12">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-indigoAccent/5 filter blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info Column */}
        <div className="space-y-4 text-center md:text-left">
          <Link to="/" className="inline-block">
            <span className="text-xl font-bold bg-gradient-to-r from-cyanAccent to-indigoAccent bg-clip-text text-transparent font-mono">
              &lt;{name} /&gt;
            </span>
          </Link>
          <p className="text-gray-400 text-sm max-w-xs mx-auto md:mx-0">
            {title}. Passionate about building robust backend architectures and highly responsive web systems.
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-500 text-xs">
            <FiMapPin className="text-cyanAccent" />
            <span>{location}</span>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="space-y-4 text-center">
          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest font-mono">
            Navigation
          </h4>
          <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto text-sm text-gray-400">
            <Link to="/" className="hover:text-cyanAccent transition-colors">Home</Link>
            <Link to="/about" className="hover:text-cyanAccent transition-colors">About</Link>
            <Link to="/skills" className="hover:text-cyanAccent transition-colors">Skills</Link>
            <Link to="/projects" className="hover:text-cyanAccent transition-colors">Projects</Link>
            <Link to="/experience" className="hover:text-cyanAccent transition-colors">Experience</Link>
            <Link to="/coding-profiles" className="hover:text-cyanAccent transition-colors">Coding Profiles</Link>
          </div>
        </div>

        {/* Contact/Recruiter Column */}
        <div className="space-y-4 text-center md:text-right">
          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest font-mono">
            Connect
          </h4>
          <p className="text-gray-400 text-sm">
            Interested in hiring or collaborating? Drop a message!
          </p>
          
          {/* Social Icons */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-cyanAccent hover:border-cyanAccent/50 transition-all transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-cyanAccent hover:border-cyanAccent/50 transition-all transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-cyanAccent hover:border-cyanAccent/50 transition-all transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              aria-label="LeetCode"
            >
              <FiCode size={18} />
            </a>
            <a
              href={`mailto:${socials.email}`}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-cyanAccent hover:border-cyanAccent/50 transition-all transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 text-center text-xs text-gray-500 font-mono">
        &copy; {currentYear} {name}. All Rights Reserved. 
      </div>
    </footer>
  );
};

export default Footer;

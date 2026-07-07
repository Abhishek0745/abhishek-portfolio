import React, { useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// Components
import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import CustomCursor from "./components/CustomCursor";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import CodingProfiles from "./pages/CodingProfiles";
import Contact from "./pages/Contact";

// Scroll Restoration Helper Component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Reusable Page Animation Wrapper
const PageWrapper = ({ children }) => {
  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 },
  };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="flex-grow"
    >
      {children}
    </motion.div>
  );
};

// Inner App with Location for AnimatePresence
const AnimatedAppContent = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden selection:bg-cyanAccent selection:text-darkBg pb-24">
      {/* Global Star particles & Follow Cursor */}
      <ParticleBackground />
      <CustomCursor />

      {/* Page Content with transitions */}
      <main className="flex-grow flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />
            <Route
              path="/about"
              element={
                <PageWrapper>
                  <About />
                </PageWrapper>
              }
            />
            <Route
              path="/skills"
              element={
                <PageWrapper>
                  <Skills />
                </PageWrapper>
              }
            />
            <Route
              path="/projects"
              element={
                <PageWrapper>
                  <Projects />
                </PageWrapper>
              }
            />
            <Route
              path="/experience"
              element={
                <PageWrapper>
                  <Experience />
                </PageWrapper>
              }
            />
            <Route
              path="/coding-profiles"
              element={
                <PageWrapper>
                  <CodingProfiles />
                </PageWrapper>
              }
            />
            <Route
              path="/contact"
              element={
                <PageWrapper>
                  <Contact />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Floating Bottom Nav */}
      <BottomNav />

      {/* Footnote */}
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AnimatedAppContent />
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

import Home from './pages/Home';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Avocats from './pages/Avocats';
import Projects from './pages/Projects';
import ProjectClientDetail from './pages/ProjectClientDetail';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      {!isHome && <Navbar />}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/projets" element={<Projects />} />
            <Route path="/projets/:slug" element={<ProjectClientDetail />} />
            <Route path="/avocats" element={<Avocats />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200); // Allow loader animation to finish
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="bg-background min-h-screen text-primary selection:bg-accent selection:text-black">
        <AnimatePresence>
            {loading && <Loader />}
        </AnimatePresence>
        
        {!loading && (
            <>
                <AppContent />
                <Footer />
            </>
        )}
      </div>
    </Router>
  );
};

export default App;

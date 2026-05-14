import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLetterDesktop, setHoveredLetterDesktop] = useState<number | null>(null);
  const [hoveredLetterMobile, setHoveredLetterMobile] = useState<number | null>(null);

  const links = [
    { name: 'Projets', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'Avocats', path: '/avocats' },
    { name: 'Moi', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-6 py-6 md:px-12 text-primary relative">
      <div className="flex justify-between items-center md:hidden">
        <Link to="/" className="text-xl font-bold tracking-widest font-serif group inline-block">
          {"Côme Roche".split('').map((char, index) => (
            <motion.span
              key={index}
              className="inline-block"
              onHoverStart={() => setHoveredLetterMobile(index)}
              onHoverEnd={() => setHoveredLetterMobile(null)}
              animate={{
                color: hoveredLetterMobile !== null && hoveredLetterMobile !== index ? "#0040ff" : "#F2F2F0"
              }}
              whileHover={{ 
                rotateY: 360,
                transition: { duration: 0.6, ease: "easeInOut" }
              }}
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </Link>
        
        {/* Mobile Menu Button */}
        <button
          className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider border border-white/30 px-3 py-2 rounded hover:border-accent transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          Menu
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </button>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex md:items-center w-full md:relative">
        <Link to="/" className="text-xl font-bold tracking-widest font-serif group inline-block">
          {"Côme Roche".split('').map((char, index) => (
            <motion.span
              key={index}
              className="inline-block"
              onHoverStart={() => setHoveredLetterDesktop(index)}
              onHoverEnd={() => setHoveredLetterDesktop(null)}
              animate={{
                color: hoveredLetterDesktop !== null && hoveredLetterDesktop !== index ? "#0040ff" : "#F2F2F0"
              }}
              whileHover={{ 
                rotateY: 360,
                transition: { duration: 0.6, ease: "easeInOut" }
              }}
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </Link>
        
        <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 flex gap-16 lg:gap-24">
          {links.map((link) => (
            <div key={link.name} className="relative group overflow-hidden">
              <Link to={link.path} className="text-sm font-medium uppercase tracking-wider block">
                {link.name}
              </Link>
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-accent transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 top-20 right-6 bg-background border border-white/10 rounded-lg overflow-hidden shadow-lg md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-6 py-3 text-sm font-medium uppercase tracking-wider border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors ${
                  location.pathname === link.path ? 'text-accent' : 'text-primary'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-primary pt-24 pb-12 px-6 md:px-12 border-t border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-4">
            <h2 className="text-5xl md:text-8xl font-serif font-bold leading-none tracking-tight">
              CREONS <br /> <span className="text-accent">ENSEMBLE</span>
            </h2>
        </div>
        <div className="flex flex-col gap-4 text-right">
            <a href="mailto:contact@comeroche-videaste.com" className="text-xl md:text-2xl hover:text-accent transition-colors">contact@comeroche-videaste.com</a>
            <div className="flex gap-6 justify-end text-sm text-secondary uppercase tracking-wider">
              <a href="https://www.instagram.com/come_roche" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a>
              <a href="https://linktr.ee/rchcome" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Linktree</a>
              <a href="https://www.linkedin.com/in/c%C3%B4me-roche-711640254/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
        </div>
      </div>
      <div className="flex justify-between items-end mt-24 text-xs text-secondary uppercase tracking-widest">
        <span>© {new Date().getFullYear()} Côme Roche Studio</span>
      </div>
    </footer>
  );
};

export default Footer;

import React from 'react';
import BrandLogo from './BrandLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-primary pt-24 pb-12 px-6 md:px-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_10%,rgba(0,64,255,0.18),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(0,64,255,0.08),transparent_40%)]" />
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="flex flex-col items-start gap-3">
          <BrandLogo
            variant="navbar"
            sizeClassName="w-[240px] sm:w-[280px] md:w-[340px] lg:w-[400px]"
            className="opacity-95"
          />
          <span className="text-xs uppercase tracking-widest text-accent">
            © {new Date().getFullYear()} Côme Roche Studio
          </span>
        </div>
        <div className="flex flex-col gap-4 text-right">
            <a href="mailto:contact@comeroche-videaste.com" className="text-xl md:text-2xl hover:text-accent transition-colors">contact@comeroche-videaste.com</a>
            <div className="flex gap-6 justify-end text-sm text-secondary uppercase tracking-wider">
              <a href="https://www.instagram.com/come_roche" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a>
              <a href="https://www.linkedin.com/in/c%C3%B4me-roche-711640254/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

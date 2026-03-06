import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, Menu, X, ChevronDown } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import { projects, testimonials } from '../data/mockData';

type ClientLogo = {
  src: string;
  alt: string;
  keepOriginalColor?: boolean;
};

type TrustedByLogoItemProps = {
  logo: ClientLogo;
  index: number;
};

const TrustedByLogoItem: React.FC<TrustedByLogoItemProps> = ({ logo, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-center w-full will-change-transform"
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className="w-auto object-contain"
        style={{
          height: 'var(--trusted-logo-height)',
          filter: logo.keepOriginalColor ? 'none' : 'var(--trusted-logo-filter)',
          opacity: 'var(--trusted-logo-opacity)',
        }}
      />
    </motion.div>
  );
};

const Home: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLetterDesktop, setHoveredLetterDesktop] = useState<number | null>(null);
  const [hoveredLetterMobile, setHoveredLetterMobile] = useState<number | null>(null);
  const fallbackProjectImage = '/images/portrait.jpg';

  const navLinks = [
    { name: 'Projets', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'A propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const clientLogos: ClientLogo[] = [
    { src: '/images/logo_les_clefs_dor.png', alt: "Les Clefs d'Or" },
    { src: '/images/Logo-Miss-Rhone-Alpes.png', alt: 'Miss Rhone-Alpes' },
    { src: '/images/logo_lettres_blanches.png', alt: 'Logo Lettres Blanches' },
    { src: '/images/logoborda.webp', alt: 'Borda', keepOriginalColor: true },
    { src: '/images/logo-marron.png', alt: 'Logo Marron' },
    { src: '/images/logo_cropped.webp', alt: 'Logo Cropped' },
    { src: '/images/logo_lettres_blanches_2.png', alt: 'Lettres Blanches 2' },
  ];

  const trustedByLogos = clientLogos;

  const latestProjects = [
    {
      name: 'NOVABRAND',
      services: 'Brand Strategy • Visual Identity System',
      image: projects[0]?.coverImage || fallbackProjectImage,
      squareImage: projects[0]?.gallery?.[0] || projects[0]?.coverImage || fallbackProjectImage,
      slug: projects[0]?.slug,
    },
    {
      name: 'NOVASPHERE',
      services: 'Brand Identity • UI Design',
      image: projects[1]?.coverImage || fallbackProjectImage,
      squareImage: projects[1]?.gallery?.[0] || projects[1]?.coverImage || fallbackProjectImage,
      slug: projects[1]?.slug,
    },
    {
      name: 'FORMORA',
      services: 'Product Website Design • Interaction & Motion Design',
      image: projects[2]?.coverImage || fallbackProjectImage,
      squareImage: projects[2]?.gallery?.[0] || projects[2]?.coverImage || fallbackProjectImage,
      slug: projects[2]?.slug,
    },
    {
      name: 'PIXELWAVE',
      services: 'UI/UX Design • Web Development',
      image: projects[3]?.coverImage || fallbackProjectImage,
      squareImage: projects[3]?.gallery?.[0] || projects[3]?.coverImage || fallbackProjectImage,
      slug: projects[3]?.slug,
    },
    {
      name: 'LUMICRAFT',
      services: 'Brand Identity Design • Website Experience Design',
      image: projects[4]?.coverImage || fallbackProjectImage,
      squareImage: projects[4]?.gallery?.[0] || projects[4]?.coverImage || fallbackProjectImage,
      slug: projects[4]?.slug,
    },
  ];

  const renderLatestCard = (project: (typeof latestProjects)[number], index: number) => (
    <motion.article
      key={project.name}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <Link to={project.slug ? `/project/${project.slug}` : '/work'} className="block">
        <motion.div
          initial={{ opacity: 0.6 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full overflow-hidden relative"
        >
          <motion.img
            src={project.image}
            alt={project.name}
            className="w-full aspect-[605/519] object-cover object-center"
            initial={{ scale: 1.16 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            onError={(event) => {
              event.currentTarget.src = fallbackProjectImage;
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-20 h-20 md:w-24 md:h-24 border border-primary/70 overflow-hidden"
          >
            <motion.img
              src={project.squareImage}
              alt={`${project.name} détail`}
              className="w-full h-full object-cover object-center"
              style={{ objectPosition: '50% 40%' }}
              initial={{ scale: 1.18 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onError={(event) => {
                event.currentTarget.src = fallbackProjectImage;
              }}
            />
          </motion.div>
        </motion.div>

        <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <h3 className="text-xl md:text-2xl leading-none tracking-tight uppercase font-black text-primary">
            {project.name}
          </h3>
          <p className="text-[11px] md:text-xs text-secondary uppercase tracking-wide md:text-right">
            {project.services}
          </p>
        </div>
      </Link>
    </motion.article>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800"
    >
      {/* Hero Section - Floating Card */}
      <section className="relative px-2 md:px-3 lg:px-3 py-3 md:py-4 min-h-screen flex items-center justify-center">
        {/* Hero Card Container */}
        <div 
          className="relative w-full hero-container" 
          style={{ width: 'calc(100% - 12px)', height: 'calc(100vh - 24px)', maxHeight: 'calc(100vh - 24px)', borderRadius: '26px', overflow: 'hidden', margin: '0 auto' }}
        >
          {/* Video Background */}
          <video
            className="absolute inset-0 w-full h-full object-cover z-0"
            style={{ objectPosition: 'center', transform: 'scale(1.2)' }}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src="/videos/hero-showreel.mp4" type="video/mp4" />
            <source src="/videos/hero-showreel.mov" type="video/quicktime" />
          </video>

          {/* Top Gradient Overlay for Navbar Visibility */}
          <div 
            className="absolute inset-0 pointer-events-none z-[5]"
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 60%)'
            }}
          />

          {/* Integrated Navbar - Transparent Overlay */}
          <nav className="absolute top-0 left-0 right-0 px-8 md:px-10 lg:px-12 py-7 md:py-8 text-white w-full z-20 bg-transparent pointer-events-auto">
            {/* Desktop Navbar */}
            <div className="hidden md:flex items-center justify-between w-full">
              <Link to="/" className="text-lg md:text-xl font-bold tracking-widest font-serif drop-shadow-lg group inline-block">
                {"Côme Roche".split('').map((char, index) => (
                  <motion.span
                    key={index}
                    className="inline-block"
                    onHoverStart={() => setHoveredLetterDesktop(index)}
                    onHoverEnd={() => setHoveredLetterDesktop(null)}
                    animate={{
                      color: hoveredLetterDesktop !== null && hoveredLetterDesktop !== index ? "#0040ff" : "#ffffff"
                    }}
                    whileHover={{ 
                      rotateY: 360,
                      transition: { duration: 0.6, ease: "easeInOut" }
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </Link>
              <div className="flex gap-12 lg:gap-16">
                {navLinks.map((link) => (
                  <div key={link.name} className="relative group overflow-hidden">
                    <Link to={link.path} className="text-xs md:text-sm font-medium uppercase tracking-wider block drop-shadow-lg hover:text-accent transition-colors duration-300">
                      {link.name}
                    </Link>
                    <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Navbar */}
            <div className="flex md:hidden justify-between items-center w-full">
              <Link to="/" className="text-lg font-bold tracking-widest font-serif drop-shadow-lg group inline-block">
                {"Côme Roche".split('').map((char, index) => (
                  <motion.span
                    key={index}
                    onHoverStart={() => setHoveredLetterMobile(index)}
                    onHoverEnd={() => setHoveredLetterMobile(null)}
                    animate={{
                      color: hoveredLetterMobile !== null && hoveredLetterMobile !== index ? "#0040ff" : "#ffffff"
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
              
              <button
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider border border-white/50 px-3 py-2 rounded hover:border-white transition-colors drop-shadow-lg"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                Menu
                <motion.div
                  animate={{ rotate: isMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} />
                </motion.div>
              </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-50 top-16 right-4 bg-white/95 border border-white/30 rounded-lg overflow-hidden shadow-lg md:hidden backdrop-blur-md"
                >
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`block px-6 py-3 text-xs font-medium uppercase tracking-wider border-b border-white/20 last:border-b-0 hover:bg-white/20 transition-colors ${
                        location.pathname === link.path ? 'text-blue-700' : 'text-blue-700'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </nav>

          {/* Main Content - Left/Bottom Positioned */}
          <div className="absolute inset-0 flex items-end pl-8 md:pl-12 lg:pl-14 pb-20 md:pb-24 lg:pb-28" style={{ zIndex: 10 }}>
            <div className="max-w-[520px]">
              {/* Eyebrow Text */}
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-blue-700 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-6 block"
              >
                Réalisateur & créateur de récits visuels
              </motion.span>

              {/* Main Title */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-[0.95] mb-6 md:mb-8 text-blue-700">
                <AnimatedText text="CONTEUR" delay={0.3} />
                <br />
                <AnimatedText text="VISUEL" delay={0.5} className="text-blue-600" />
              </h1>

              {/* Description Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="text-base md:text-lg font-light text-blue-700 leading-relaxed mb-8 md:mb-10 max-w-lg"
              >
                Je conçois des expériences cinématographiques pour des marques qui osent être différentes. Je les aide à se rendre évidentes, crédibles et désirables.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.7 }}
              >
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center border border-blue-700 text-blue-700 px-8 md:px-10 py-3 md:py-4 uppercase tracking-widest text-xs font-medium hover:bg-blue-700 hover:text-white transition-all duration-300 rounded-full"
                >
                  Voir le showreel
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 right-8 md:right-12 md:bottom-12 hidden md:flex flex-col items-center gap-3 text-white drop-shadow-lg"
            style={{ zIndex: 10 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.7 }}
          >
            <span className="text-xs tracking-widest uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Defiler</span>
            <ArrowDown size={16} className="animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800 px-6 md:px-10 lg:px-12 py-24 md:py-28">
        <div
          className="max-w-7xl mx-auto text-center w-full"
          style={{
            ['--trusted-logo-height' as any]: 'clamp(52px, 6vw, 80px)',
            ['--trusted-logo-filter' as any]: 'brightness(0) saturate(100%) invert(1) contrast(1.05)',
            ['--trusted-logo-opacity' as any]: '0.95',
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-white uppercase tracking-[0.3em] text-[14px] md:text-[16px] font-semibold mb-16 md:mb-20"
          >
            Ils comptent sur moi
          </motion.h2>

          <div className="grid grid-cols-7 justify-items-center items-center gap-y-0 gap-x-6 md:gap-x-10 lg:gap-x-14">
            {trustedByLogos.map((logo, index) => (
              <TrustedByLogoItem key={`${logo.src}-${index}`} logo={logo} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Nos réalisations - Editorial Works Layout */}
      <section className="bg-background py-20 md:py-28 px-6 md:px-10 lg:px-12">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8 md:gap-10 lg:flex-row lg:items-start lg:justify-between"
          >
            <div>
              <p className="text-[12px] tracking-[0.2em] uppercase text-primary/85 mb-3">( WORKS )</p>
              <h2 className="uppercase leading-[0.9] tracking-tight text-[44px] md:text-[72px] lg:text-[92px] font-black">
                <span className="text-accent">Latest</span>{' '}
                <span className="text-primary/90">Projects.</span>
              </h2>
            </div>

            <nav className="flex flex-wrap gap-x-3 gap-y-2 text-[11px] md:text-xs uppercase tracking-wide lg:justify-end lg:text-right text-secondary pt-1">
              <span className="text-accent">Branding & Identity</span>
              <span className="text-secondary/60">/</span>
              <span>Web & Digital Experiences</span>
              <span className="text-secondary/60">/</span>
              <span>Marketing & Growth</span>
            </nav>
          </motion.div>

          <div className="mt-12 md:mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[10px] gap-y-8 md:gap-y-10">
              {renderLatestCard(latestProjects[0], 0)}
              {renderLatestCard(latestProjects[1], 1)}
            </div>

            <div className="mt-[94px] flex justify-center">
              <div className="w-full md:w-[calc(50%-5px)]">
                {renderLatestCard(latestProjects[2], 2)}
              </div>
            </div>

            <div className="mt-[94px] grid grid-cols-1 md:grid-cols-2 gap-x-[10px] gap-y-8 md:gap-y-10">
              {renderLatestCard(latestProjects[3], 3)}
              {renderLatestCard(latestProjects[4], 4)}
            </div>
          </div>
        </div>
      </section>

       {/* Testimonials */}
       <section className="py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
            <div className="mb-12 text-center">
                <h2 className="text-4xl md:text-6xl font-serif mb-2">Avis clients</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((t, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="bg-white/5 p-8 border border-white/10 hover:border-accent/50 transition-colors duration-300"
                    >
                        <p className="font-serif text-base italic mb-6 leading-relaxed">"{t.text}"</p>
                        <div className="border-t border-white/10 pt-4">
                            <p className="font-bold text-sm">{t.name}</p>
                            {(t.role || t.company) && (
                                <p className="text-xs text-secondary uppercase tracking-wider mt-1">{t.role && t.company ? `${t.role} ${t.company}` : t.company || t.role}</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
              <div className="mt-10 text-center">
                <a href="https://share.google/vshM7cCGiINZjlXbZ" target="_blank" rel="noreferrer" className="text-sm text-accent hover:underline uppercase tracking-widest">Consulter tous les avis Google →</a>
              </div>
            </div>
       </section>

      {/* CTA */}
      <section className="py-32 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-5xl md:text-8xl font-serif mb-8">Prêt à tourner ?</h2>
            <Link to="/contact" className="text-xl md:text-2xl border-b border-accent pb-1 hover:text-accent transition-colors">Lancer un projet</Link>
      </section>
    </motion.div>
  );
};

export default Home;

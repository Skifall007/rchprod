import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useScroll,
  useTransform,
  useInView,
  MotionValue,
} from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, Menu, X, ChevronDown } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import { projects as fallbackProjects, testimonials as fallbackTestimonials } from '../data/mockData';
import { fetchProjects, fetchTestimonials } from '../data/supabaseData';
import { Project, Testimonial } from '../types';

type ClientLogo = {
  src: string;
  alt: string;
  keepOriginalColor?: boolean;
  filterOverride?: string;
};

type TrustedByLogoItemProps = {
  logo: ClientLogo;
  index: number;
  scrollProgress: MotionValue<number>;
};

const TrustedByLogoItem: React.FC<TrustedByLogoItemProps> = ({ logo, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ scale: 1, y: 0 }}
      className="flex items-center justify-center w-full will-change-transform"
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className="w-auto object-contain"
        style={{
          height: 'var(--trusted-logo-height)',
          filter: logo.filterOverride ?? (logo.keepOriginalColor ? 'none' : 'var(--trusted-logo-filter)'),
          opacity: 'var(--trusted-logo-opacity)',
        }}
      />
    </motion.div>
  );
};

const Home: React.FC = () => {
  const heroRevealDelay = 0.9;
  const heroRevealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLetterDesktop, setHoveredLetterDesktop] = useState<number | null>(null);
  const [hoveredLetterMobile, setHoveredLetterMobile] = useState<number | null>(null);
  const [openLatestIdx, setOpenLatestIdx] = useState<number | null>(0);
  const [closeLatestIdx, setCloseLatestIdx] = useState<number | null>(null);
  const [latestVideoReady, setLatestVideoReady] = useState<Record<string, boolean>>({});
  const [projectsData, setProjectsData] = useState<Project[]>(fallbackProjects);
  const [testimonialsData, setTestimonialsData] = useState<Testimonial[]>(fallbackTestimonials);
  const fallbackProjectImage = '/images/portrait.jpg';
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const logosSectionRef = useRef<HTMLElement | null>(null);
  const feedbackSectionRef = useRef<HTMLElement | null>(null);
  const cameraRevealRef = useRef<HTMLElement | null>(null);
  const ctaRevealRef = useRef<HTMLElement | null>(null);
  const latestSectionRef = useRef<HTMLElement | null>(null);
  const latestHoverTimeoutRef = useRef<number | null>(null);
  const latestItemRefs = useRef<(HTMLElement | null)[]>([]);
  const openIdxRef = useRef<number | null>(0);
  const closeTimerRef = useRef<number | null>(null);
  const closeSnapshotRef = useRef<number | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const { scrollYProgress: logosScrollProgress } = useScroll({
    target: logosSectionRef,
    offset: ['start 80%', 'end 20%'],
  });
  const heroCardY = useTransform(heroScrollProgress, [0, 1], [0, 72]);
  const heroVideoY = useTransform(heroScrollProgress, [0, 1], [0, 36]);
  const heroContentY = useTransform(heroScrollProgress, [0, 1], [0, -28]);
  const heroOverlayOpacity = useTransform(heroScrollProgress, [0, 1], [1, 0.8]);
  const logosIntroY = useTransform(logosScrollProgress, [0, 1], [24, -16]);
  const logosIntroOpacity = useTransform(logosScrollProgress, [0, 0.2, 1], [0.65, 1, 1]);
  const isLatestSectionInView = useInView(latestSectionRef, { amount: 0.2 });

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
    { src: '/images/tatianedefreitaslogo', alt: 'Tatiane de Freitas', keepOriginalColor: true, filterOverride: 'none' },
    { src: '/images/logo-marron.png', alt: 'Logo Marron' },
    { src: '/images/logo_cropped.webp', alt: 'Logo Cropped' },
    { src: '/images/logo_lettres_blanches_2.png', alt: 'Lettres Blanches 2' },
  ];

  const trustedByLogos = clientLogos;

  useEffect(() => {
    let isMounted = true;

    const loadHomeData = async () => {
      try {
        const [projects, testimonials] = await Promise.all([
          fetchProjects(),
          fetchTestimonials(),
        ]);

        if (isMounted && projects.length > 0) {
          setProjectsData(projects);
        }

        if (isMounted && testimonials.length > 0) {
          setTestimonialsData(testimonials);
        }
      } catch (error) {
        console.warn('Falling back to local home data:', error);
      }
    };

    loadHomeData();

    return () => {
      isMounted = false;
    };
  }, []);

  const latestProjects = projectsData.slice(0, 5).map((project) => ({
    name: project.title,
    services: `${project.category} • ${project.client}`,
    image: project.coverImage || fallbackProjectImage,
    squareImage: project.gallery?.[0] || project.coverImage || fallbackProjectImage,
    slug: project.slug,
  }));

  useEffect(() => {
    setLatestVideoReady({});
  }, [latestProjects.length]);

  const latestRevealEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const latestListVariants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: 0.15,
        staggerChildren: 0.10,
      },
    },
  };
  const latestItemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: latestRevealEase,
      },
    },
  };
  const latestLayoutTransition = {
    type: 'tween' as const,
    duration: 0.65,
    ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  };
  const latestContentTransition = {
    type: 'spring' as const,
    stiffness: 90,
    damping: 20,
    mass: 1,
  };
  // Walk offsetParent chain for a transform-independent document position
  const getAbsoluteOffsetTop = (el: HTMLElement): number => {
    let top = 0;
    let current: HTMLElement | null = el;
    while (current) {
      top += current.offsetTop;
      current = current.offsetParent as HTMLElement | null;
    }
    return top;
  };

  const scheduleLatestProjectActivation = (index: number) => {
    if (latestHoverTimeoutRef.current !== null) {
      window.clearTimeout(latestHoverTimeoutRef.current);
    }
    if (index === openIdxRef.current) return;

    latestHoverTimeoutRef.current = window.setTimeout(() => {
      const prev = openIdxRef.current;

      // Cancel any running close timer
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      // 1. Open new item immediately — prev still occupies full height so position is stable
      openIdxRef.current = index;
      setOpenLatestIdx(index);
      setCloseLatestIdx(prev);

      // 2. After the open animation has started, collapse prev and compensate scroll
      closeTimerRef.current = window.setTimeout(() => {
        const openEl = openIdxRef.current !== null ? latestItemRefs.current[openIdxRef.current] : null;
        if (openEl) closeSnapshotRef.current = getAbsoluteOffsetTop(openEl);
        setCloseLatestIdx(null);
        closeTimerRef.current = null;
      }, 500);

      latestHoverTimeoutRef.current = null;
    }, 50);
  };
  const clearLatestProjectActivation = () => {
    if (latestHoverTimeoutRef.current !== null) {
      window.clearTimeout(latestHoverTimeoutRef.current);
      latestHoverTimeoutRef.current = null;
    }
  };

  // Compensate scroll when previous item finally collapses (closeLatestIdx → null)
  useLayoutEffect(() => {
    if (closeLatestIdx !== null || closeSnapshotRef.current === null) return;
    const openEl = openIdxRef.current !== null ? latestItemRefs.current[openIdxRef.current] : null;
    if (!openEl) { closeSnapshotRef.current = null; return; }
    const newAbsTop = getAbsoluteOffsetTop(openEl);
    const delta = newAbsTop - closeSnapshotRef.current;
    closeSnapshotRef.current = null;
    if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: 'instant' });
  }, [closeLatestIdx]);
  useEffect(() => {
    const section = feedbackSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '-50px',
      }
    );

    const revealElements = section.querySelectorAll('.feedback-reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [testimonialsData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '-50px',
      }
    );

    const cameraSection = cameraRevealRef.current;
    const ctaSection = ctaRevealRef.current;

    if (cameraSection) {
      const revealElements = cameraSection.querySelectorAll('.reveal-section');
      revealElements.forEach((el) => observer.observe(el));
    }

    if (ctaSection) {
      const revealElements = ctaSection.querySelectorAll('.reveal-section');
      revealElements.forEach((el) => observer.observe(el));
    }

    return () => {
      if (cameraSection) {
        const revealElements = cameraSection.querySelectorAll('.reveal-section');
        revealElements.forEach((el) => observer.unobserve(el));
      }
      if (ctaSection) {
        const revealElements = ctaSection.querySelectorAll('.reveal-section');
        revealElements.forEach((el) => observer.unobserve(el));
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (latestHoverTimeoutRef.current !== null) {
        window.clearTimeout(latestHoverTimeoutRef.current);
      }
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isLatestSectionInView) return;

    clearLatestProjectActivation();
  }, [isLatestSectionInView]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800"
    >
      {/* Hero Section - Floating Card */}
      <section ref={heroSectionRef} className="relative px-2 md:px-3 lg:px-3 py-3 md:py-4 min-h-screen flex items-center justify-center">
        {/* Hero Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: heroRevealDelay, ease: heroRevealEase }}
          className="relative w-full hero-container" 
          style={{ y: heroCardY, width: 'calc(100% - 12px)', height: 'calc(100vh - 24px)', maxHeight: 'calc(100vh - 24px)', borderRadius: '26px', overflow: 'hidden', margin: '0 auto' }}
        >
          {/* Video Background */}
            <motion.video
              className="absolute inset-0 w-full h-full object-cover z-0"
              style={{ objectPosition: 'center', y: heroVideoY }}
              initial={{ scale: 1.28, opacity: 0.35, filter: 'blur(10px)' }}
              animate={{ scale: 1.2, opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, delay: heroRevealDelay + 0.05, ease: heroRevealEase }}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            >
              <source src="/vidéos/Comecasasite.mov" type="video/quicktime" />
            </motion.video>

          {/* Top Gradient Overlay for Navbar Visibility */}
          <motion.div 
            className="absolute inset-0 pointer-events-none z-[5]"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: heroRevealDelay + 0.08, ease: heroRevealEase }}
            style={{
              opacity: heroOverlayOpacity,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 60%)'
            }}
          />

          {/* Integrated Navbar - Transparent Overlay */}
          <motion.nav
            className="absolute top-0 left-0 right-0 px-8 md:px-10 lg:px-12 py-7 md:py-8 text-white w-full z-20 bg-transparent pointer-events-auto"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: heroRevealDelay + 0.1, ease: heroRevealEase }}
          >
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
          </motion.nav>

          {/* Main Content - Left Aligned, Vertically Centered */}
          <div className="absolute inset-0 flex items-center pl-8 md:pl-12 lg:pl-14" style={{ zIndex: 10 }}>
            <motion.div
              className="max-w-[520px]"
              style={{ y: heroContentY }}
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: heroRevealDelay + 0.22, ease: heroRevealEase }}
            >
              {/* Main Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-[1] mb-6 md:mb-8 text-white uppercase">
                <AnimatedText text="RÉALISATEUR DE" delay={heroRevealDelay + 0.3} className="text-white" trigger="load" />
                <br />
                <AnimatedText text="RÉCITS VISUELS" delay={heroRevealDelay + 0.5} className="text-white" trigger="load" />
              </h1>

              {/* Description Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: heroRevealDelay + 0.7, duration: 0.7, ease: heroRevealEase }}
                className="text-base md:text-lg font-light text-white leading-relaxed mb-8 md:mb-10 max-w-lg"
              >
                J'aide les marques à se rendre évidentes, crédibles et désirables
              </motion.p>

              {/* CTA Button */}
              <motion.div
                className="inline-block rounded-full"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: 1,
                  scale: [0.94, 1.03, 1],
                }}
                transition={{ delay: heroRevealDelay + 1, duration: 0.9, ease: heroRevealEase }}
                whileHover={{ scale: 1.03 }}
              >
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center border border-blue-700 text-blue-700 px-8 md:px-10 py-3 md:py-4 uppercase tracking-widest text-xs font-medium hover:bg-blue-700 hover:text-white transition-all duration-300 rounded-full"
                >
                  Voir le showreel
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 right-8 md:right-12 md:bottom-12 hidden md:flex flex-col items-center gap-3 text-white drop-shadow-lg"
            style={{ zIndex: 10 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: heroRevealDelay + 1.8, duration: 0.7, ease: heroRevealEase }}
          >
            <span className="text-xs tracking-widest uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Defiler</span>
            <ArrowDown size={16} className="animate-bounce" />
          </motion.div>
        </motion.div>
      </section>

      <section className="bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800 px-6 md:px-10 lg:px-12 py-16 md:py-20 lg:py-24">
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: heroRevealEase }}
        >
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl lg:max-w-3xl"
          >
            <motion.h2
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-primary leading-none tracking-tight mb-5"
            >
              Côme Roche
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-primary/78 leading-relaxed max-w-xl"
            >
              J'allie le plaisir de la création et le sens du contact pour offrir à votre image de marque la visibilité et l'authenticité qu'elle mérite.
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Clients Section */}
      <section
        ref={logosSectionRef}
        className="bg-white px-6 md:px-10 lg:px-12 py-24 md:py-28"
      >
        <motion.div
          className="max-w-7xl mx-auto text-center w-full"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: heroRevealEase }}
          style={{
            y: logosIntroY,
            opacity: logosIntroOpacity,
            ['--trusted-logo-height' as any]: 'clamp(64px, 7.4vw, 104px)',
            ['--trusted-logo-filter' as any]: 'brightness(0) saturate(100%) invert(24%) sepia(95%) saturate(2980%) hue-rotate(220deg) brightness(92%) contrast(93%)',
            ['--trusted-logo-force-filter' as any]: 'brightness(0) saturate(100%) invert(24%) sepia(95%) saturate(2980%) hue-rotate(220deg) brightness(92%) contrast(93%)',
            ['--trusted-logo-opacity' as any]: '1',
                  }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-blue-700 uppercase tracking-[0.3em] text-[14px] md:text-[16px] font-semibold mb-16 md:mb-20"
          >
            Ils comptent sur moi
          </motion.h2>

          <div className="grid grid-cols-7 justify-items-center items-center gap-y-0 gap-x-4 md:gap-x-8 lg:gap-x-12">
            {trustedByLogos.map((logo, index) => (
              <TrustedByLogoItem
                key={`${logo.src}-${index}`}
                logo={logo}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Nos réalisations - Full-page sticky scroll selection */}
      <section
        ref={latestSectionRef}
        className="bg-background relative"
        style={{ height: 'auto' }}
      >
        <div style={{ perspective: '1200px' }}>
          <motion.div
            className="w-full px-6 md:px-10 lg:px-12 py-12 md:py-16"
            initial={{ opacity: 0, rotateX: 90 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.8, ease: latestRevealEase }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: latestRevealEase }}
              className="max-w-6xl mx-auto"
            >
                <p className="text-[12px] tracking-[0.2em] uppercase text-primary/85 mb-3">( WORKS )</p>
                <div className="flex flex-col gap-5 lg:max-w-3xl">
                  <h2 className="uppercase leading-[0.9] tracking-tight text-[44px] md:text-[72px] lg:text-[92px] font-black">
                    <span className="text-accent">Latest</span>{' '}
                    <span className="text-primary/90">Projects.</span>
                  </h2>
                  <p className="text-sm md:text-base text-secondary/90 max-w-2xl leading-relaxed">
                    Survolez un projet pour l'afficher en grand avec son titre et ses informations.
                  </p>
                </div>
              </motion.div>

              <div className="mt-10 md:mt-12">
                <LayoutGroup>
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={latestListVariants}
                    className="space-y-0"
                  >
                    {latestProjects.map((project, index) => {
                      const latestVideoKey = project.slug || project.name;
                      const latestTitleLayoutId = `latest-title-${latestVideoKey}`;
                      const latestMetaLayoutId = `latest-meta-${latestVideoKey}`;
                      const isVideoReady = !!latestVideoReady[latestVideoKey];
                      const isOpen = openLatestIdx === index;
                      const isClosing = closeLatestIdx === index;
                      const showExpanded = isOpen || isClosing;
                      const showSummary = !isOpen && !isClosing;
                      const isEven = index % 2 === 0;
                      return (
                        <motion.div
                          key={project.name}
                          layout
                          ref={(el) => { latestItemRefs.current[index] = el; }}
                          variants={latestItemVariants}
                          transition={{ layout: latestLayoutTransition }}
                          className="relative border-t border-primary/15 last:border-b"
                        >
                          <motion.div
                            layout
                            onMouseEnter={() => scheduleLatestProjectActivation(index)}
                            onMouseLeave={clearLatestProjectActivation}
                            onFocus={() => scheduleLatestProjectActivation(index)}
                            onTouchStart={() => scheduleLatestProjectActivation(index)}
                            className="cursor-pointer"
                            transition={{ layout: latestLayoutTransition }}
                          >
                            <AnimatePresence initial={false} mode="sync">
                              {showSummary && (
                                <motion.div
                                  key={`${project.name}-summary`}
                                  layout
                                  initial={{ opacity: 0.55, y: -12 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 8, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } }}
                                  transition={latestContentTransition}
                                  className="py-5 md:py-6"
                                >
                                  <motion.div
                                    whileHover={{ x: isEven ? 2 : -2, y: -0.5 }}
                                    transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                                    className={`flex flex-col gap-2 ${isEven ? 'items-start' : 'items-end text-right'}`}
                                  >
                                    <motion.h3
                                      layoutId={latestTitleLayoutId}
                                      transition={latestLayoutTransition}
                                      className="text-[30px] md:text-[42px] leading-[0.9] uppercase tracking-tight font-black text-white/80"
                                    >
                                      {project.name}
                                    </motion.h3>
                                    <motion.p
                                      layoutId={latestMetaLayoutId}
                                      transition={latestLayoutTransition}
                                      className="text-xs md:text-sm text-secondary/75 uppercase tracking-[0.12em]"
                                    >
                                      {project.services}
                                    </motion.p>
                                  </motion.div>
                                </motion.div>
                              )}

                              {showExpanded && (
                                <motion.div
                                  key={`${project.name}-expanded`}
                                  layout
                                  initial={{ y: -22, scale: 0.982, opacity: 0 }}
                                  animate={{
                                    y: 0,
                                    scale: isClosing ? 0.996 : 1,
                                    opacity: isClosing ? 0 : 1,
                                  }}
                                  exit={{ opacity: 0, transition: { duration: 0 } }}
                                  transition={isClosing
                                    ? { duration: 0.45, ease: [0.4, 0, 0.2, 1] }
                                    : latestContentTransition
                                  }
                                  style={isClosing ? { pointerEvents: 'none' } : {}}
                                  className="overflow-hidden"
                                >
                                  <Link
                                    to={project.slug ? `/project/${project.slug}` : '/work'}
                                    className="group block py-6"
                                  >
                                    <motion.div
                                      layoutId="latest-project-preview-shell"
                                      transition={latestLayoutTransition}
                                      whileHover={{ scale: 1.008 }}
                                      className="relative h-[180px] md:h-[240px] lg:h-[300px] w-full overflow-hidden rounded-xl border border-primary/15 bg-transparent shadow-[0_20px_70px_rgba(0,0,0,0.2)]"
                                    >
                                      <motion.img
                                        src={project.image}
                                        alt={project.name}
                                        initial={false}
                                        animate={{ opacity: isVideoReady ? 0 : 1, scale: isVideoReady ? 1.04 : 1 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        className="absolute inset-0 h-full w-full object-cover"
                                      />
                                      <motion.video
                                        layoutId="latest-project-preview-video"
                                        src="/vidéos/Comecasasite.mov"
                                        initial={false}
                                        animate={{ opacity: isVideoReady ? 1 : 0, scale: isVideoReady ? 1 : 1.04, filter: isVideoReady ? 'blur(0px)' : 'blur(4px)' }}
                                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                                        onLoadedData={() => {
                                          setLatestVideoReady((prev) => ({ ...prev, [latestVideoKey]: true }));
                                        }}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        preload="auto"
                                        className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                                      />

                                      <motion.div
                                        initial={{ opacity: 0, y: -14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        transition={{ ...latestContentTransition, delay: 0.02 }}
                                        className="absolute top-4 md:top-5 left-4 md:left-6"
                                      >
                                        <span className="inline-flex items-center rounded-full border border-white/45 bg-black/10 px-3 py-1 text-[9px] md:text-[10px] font-medium uppercase tracking-[0.18em] text-white/92 backdrop-blur-[1px]">
                                          Featured
                                        </span>
                                      </motion.div>

                                      <motion.div
                                        initial={{ opacity: 0, y: -18 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ ...latestContentTransition, delay: 0.06 }}
                                        className={`absolute ${isEven ? 'left-4 md:left-6' : 'right-4 md:right-6'} bottom-4 md:bottom-6 max-w-md drop-shadow-[0_3px_12px_rgba(0,0,0,0.35)] ${isEven ? 'text-left' : 'text-right'}`}
                                      >
                                        <p className="text-[9px] tracking-[0.2em] uppercase text-white/70 mb-2">
                                          Projet sélectionné
                                        </p>
                                        <motion.h3
                                          layoutId={latestTitleLayoutId}
                                          transition={latestLayoutTransition}
                                          className="text-white uppercase font-black tracking-tight leading-[0.95] text-[20px] md:text-[28px] lg:text-[32px] mb-2"
                                        >
                                          {project.name}
                                        </motion.h3>
                                        <motion.p
                                          layoutId={latestMetaLayoutId}
                                          transition={latestLayoutTransition}
                                          className="text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-white/85 mb-3"
                                        >
                                          {project.services}
                                        </motion.p>
                                        <p className={`inline-flex items-center gap-2 text-accent text-[11px] md:text-[12px] font-medium uppercase tracking-[0.1em] group-hover:gap-3 transition-all ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                                          <span>Voir le projet</span> <span aria-hidden="true">→</span>
                                        </p>
                                      </motion.div>
                                    </motion.div>
                                  </Link>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </LayoutGroup>
              </div>
            </motion.div>
          </div>
        </section>

      {/* Behind The Camera Section */}
      <section ref={cameraRevealRef} className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          initial={{ scale: 1.12, opacity: 0.45 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: heroRevealEase }}
          style={{ backgroundImage: 'url(/images/come.png)' }}
        />
        
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
        
        {/* Content */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: heroRevealEase }}
        >
          <h2 className="text-5xl md:text-8xl font-serif text-white mb-8 reveal-section">
            Qui se cache derrière la caméra ?
          </h2>
          
          <motion.div
            className="reveal-section"
            style={{ ['--delay' as any]: '200ms' }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, delay: 0.16, ease: heroRevealEase }}
          >
            <Link
              to="/about"
              className="inline-flex items-center justify-center border border-white text-white px-8 md:px-10 py-3 md:py-4 uppercase tracking-widest text-xs font-medium hover:bg-white hover:text-blue-700 transition-all duration-300 rounded-full"
            >
              Découvrez mon univers
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section - Split Layout */}
      <section className="relative py-24 md:py-32 bg-white">
        <motion.div
          className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12"
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: heroRevealEase }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs tracking-[0.2em] uppercase text-blue-700/70 mb-4">( NOTRE APPROCHE )</p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-blue-700 mb-8 leading-tight">
                On écrit, on réalise, on partage
              </h2>
              
              <div className="space-y-6">
                <div className="border-l-2 border-blue-700 pl-6">
                  <h3 className="text-xl md:text-2xl font-serif text-blue-700 mb-3">On écrit</h3>
                  <p className="text-base text-gray-700 leading-relaxed">
                    Définition de la stratégie de communication et du concept créatif. Nous structurons votre message pour qu'il résonne avec votre audience.
                  </p>
                </div>

                <div className="border-l-2 border-blue-700 pl-6">
                  <h3 className="text-xl md:text-2xl font-serif text-blue-700 mb-3">On réalise</h3>
                  <p className="text-base text-gray-700 leading-relaxed">
                    Production audiovisuelle complète : de la direction artistique au montage final. Chaque image est pensée pour servir votre identité.
                  </p>
                </div>

                <div className="border-l-2 border-blue-700 pl-6">
                  <h3 className="text-xl md:text-2xl font-serif text-blue-700 mb-3">On partage</h3>
                  <p className="text-base text-gray-700 leading-relaxed">
                    Déploiement stratégique de vos contenus sur les canaux adaptés. Nous maximisons l'impact de chaque création pour atteindre vos objectifs marketing.
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-10"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-blue-700 text-sm uppercase tracking-widest font-medium border-b-2 border-blue-700 pb-1 hover:text-blue-800 hover:border-blue-800 transition-colors"
                >
                  Découvrir nos services <span>→</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Video */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="relative aspect-[9/16] w-full max-w-[420px] mx-auto overflow-hidden rounded-lg shadow-2xl">
                <video
                  key="miss-rhones-alpes-video"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.08]"
                  src="/videos/MISS RHONES ALPES.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials - Premium Webflow-style Section with Horizontal Scroll */}
      <section
        ref={feedbackSectionRef}
        className="relative py-32 overflow-hidden feedback-section bg-gradient-to-br from-blue-700 via-blue-700 to-blue-800"
      >
        <motion.div
          className="max-w-7xl mx-auto relative z-10 px-6 md:px-12"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: heroRevealEase }}
        >
          <div className="mb-20 text-center feedback-reveal feedback-title">
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-4">Avis clients</h2>
            <div className="h-px w-16 mx-auto" style={{ background: 'rgba(255, 255, 255, 0.3)' }} />
          </div>

          <div className="relative mb-16 overflow-hidden">
            <motion.div
              className="flex gap-8"
              animate={{ x: [0, -1 * (testimonialsData.length * 400)] }}
              transition={{
                x: {
                  duration: Math.max(testimonialsData.length, 1) * 8,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            >
              {[...testimonialsData, ...testimonialsData].map((t, i) => (
                <div
                  key={i}
                  className="feedback-reveal feedback-card flex-shrink-0"
                  style={{
                    ['--delay' as any]: `${(i % testimonialsData.length) * 100}ms`,
                    width: '380px',
                    maxWidth: '380px',
                  }}
                >
                  <div
                    className="feedback-card-inner group relative p-8 border backdrop-blur-sm h-full"
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      borderColor: 'rgba(255, 255, 255, 0.14)',
                      borderRadius: '8px',
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: '8px',
                        transition: 'opacity 280ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />

                    <div className="mb-6 text-accent/40 text-3xl leading-none">"</div>

                    <p
                      className="font-serif text-base italic mb-8 leading-relaxed"
                      style={{ color: 'rgba(242, 242, 240, 0.88)' }}
                    >
                      {t.text}
                    </p>

                    <div
                      className="h-px w-12 mb-6 group-hover:w-16"
                      style={{
                        background: 'rgba(255, 255, 255, 0.12)',
                        transition: 'width 280ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />

                    <div>
                      <p className="font-serif font-semibold text-sm text-white mb-1">{t.name}</p>
                      {(t.role || t.company) && (
                        <p
                          className="text-xs uppercase font-sans"
                          style={{
                            color: 'rgba(242, 242, 240, 0.55)',
                            letterSpacing: '0.08em',
                          }}
                        >
                          {t.role && t.company ? `${t.role} ${t.company}` : t.company || t.role}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="text-center feedback-reveal feedback-cta" style={{ ['--delay' as any]: `${testimonialsData.length * 100 + 100}ms` }}>
            <a
              href="https://share.google/vshM7cCGiINZjlXbZ"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-white text-white px-8 md:px-10 py-3 md:py-4 uppercase tracking-widest text-xs font-medium hover:bg-white hover:text-blue-700 transition-all duration-300 rounded-full"
            >
              Consulter tous les avis Google
            </a>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section ref={ctaRevealRef} className="py-32 flex flex-col items-center justify-center text-center px-6 bg-white">
            <motion.h2
              className="text-5xl md:text-8xl font-serif mb-8 text-blue-700 reveal-section"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: heroRevealEase }}
            >
              Prêt à tourner ?
            </motion.h2>
            <motion.div
              className="reveal-section"
              style={{ ['--delay' as any]: '200ms' }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.7, delay: 0.14, ease: heroRevealEase }}
            >
              <Link to="/contact" className="inline-block text-xl md:text-2xl border-b border-blue-700 text-blue-700 pb-1 hover:text-blue-800 transition-all duration-300 hover:scale-110">
                Lancer un projet
              </Link>
            </motion.div>
      </section>
    </motion.div>
  );
};

export default Home;

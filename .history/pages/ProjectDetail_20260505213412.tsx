import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useSpring, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle,
  ExternalLink,
  Eye,
  Heart,
  Instagram,
  MessageCircle,
  Play,
  TrendingUp,
  Users,
} from 'lucide-react';
import { projects as fallbackProjects } from '../data/mockData';
import { fetchProjects } from '../data/supabaseData';
import { Project } from '../types';

type Kpi = {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix: string;
};

type ProjectTab = {
  title: string;
  value: string;
  content: React.ReactNode;
};

type ReelItem = {
  id: string;
  image: string;
  views: string;
  likes: string;
};

const cx = (...values: Array<string | false | null | undefined>) => values.filter(Boolean).join(' ');

const Tabs = ({
  tabs: propTabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: {
  tabs: ProjectTab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}) => {
  const [active, setActive] = useState<ProjectTab>(propTabs[0]);
  const [tabs, setTabs] = useState<ProjectTab[]>(propTabs);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    setActive(propTabs[0]);
    setTabs(propTabs);
  }, [propTabs]);

  const moveSelectedTabToTop = (idx: number) => {
    const newTabs = [...propTabs];
    const selectedTab = newTabs.splice(idx, 1);
    newTabs.unshift(selectedTab[0]);
    setTabs(newTabs);
    setActive(newTabs[0]);
  };

  return (
    <>
      <div
        className={cx(
          'flex flex-row items-center justify-start relative overflow-auto no-scrollbar max-w-full w-full gap-2 rounded-full border border-white/10 bg-white/[0.02] p-2',
          containerClassName
        )}
      >
        {propTabs.map((tab, idx) => (
          <button
            key={tab.title}
            onClick={() => moveSelectedTabToTop(idx)}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className={cx('relative px-4 py-2 rounded-full text-xs md:text-sm uppercase tracking-[0.18em]', tabClassName)}
          >
            {active.value === tab.value && (
              <motion.div
                layoutId="clickedbutton"
                transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                className={cx('absolute inset-0 rounded-full bg-accent/20 border border-accent/40', activeTabClassName)}
              />
            )}
            <span className={cx('relative block', active.value === tab.value ? 'text-primary' : 'text-secondary')}>{tab.title}</span>
          </button>
        ))}
      </div>

      <FadeInDiv tabs={tabs} hovering={hovering} className={cx('mt-8', contentClassName)} />
    </>
  );
};

const FadeInDiv = ({
  className,
  tabs,
  hovering,
}: {
  className?: string;
  tabs: ProjectTab[];
  hovering?: boolean;
}) => {
  const isActive = (tab: ProjectTab) => tab.value === tabs[0].value;

  return (
    <div className="relative w-full h-full min-h-[280px] md:min-h-[340px]">
      {tabs.map((tab, idx) => (
        <motion.div
          key={tab.value}
          layoutId={tab.value}
          style={{
            scale: 1 - idx * 0.08,
            top: hovering ? idx * -30 : 0,
            zIndex: 10 - idx,
            opacity: idx < 3 ? 1 - idx * 0.12 : 0,
          }}
          animate={{ y: isActive(tab) ? [0, 24, 0] : 0 }}
          className={cx('w-full h-full absolute top-0 left-0', className)}
        >
          {tab.content}
        </motion.div>
      ))}
    </div>
  );
};

const ScrollExpandMedia = ({
  mediaSrc,
  videoEmbedUrl,
  title,
  date,
  scrollToExpand,
  showAnimatedTitle = true,
  coverImageBg,
  children,
}: {
  mediaSrc: string;
  videoEmbedUrl?: string;
  title: string;
  date: string;
  scrollToExpand?: string;
  showAnimatedTitle?: boolean;
  coverImageBg?: string;
  children?: React.ReactNode;
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);
  const [isMobileState, setIsMobileState] = useState(false);
  const [hasCompletedScrollIntro, setHasCompletedScrollIntro] = useState(false);

  useEffect(() => {
    setScrollProgress(0);
    setShowContent(false);
    setMediaFullyExpanded(false);
    setVideoStarted(false);
    setHasCompletedScrollIntro(false);
  }, [mediaSrc]);

  useEffect(() => {
    if (!mediaFullyExpanded) {
      setVideoStarted(false);
    }
  }, [mediaFullyExpanded]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (hasCompletedScrollIntro) {
        return;
      }

      if (mediaFullyExpanded && event.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        event.preventDefault();
        return;
      }

      if (!mediaFullyExpanded) {
        event.preventDefault();
        const scrollDelta = event.deltaY * 0.0009;
        const newProgress = Math.min(Math.max(scrollProgress + scrollDelta, 0), 1);

        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
          setHasCompletedScrollIntro(true);
        } else if (newProgress < 0.72) {
          setShowContent(false);
        }
      }
    };

    const handleTouchStart = (event: TouchEvent) => setTouchStartY(event.touches[0].clientY);

    const handleTouchMove = (event: TouchEvent) => {
      if (hasCompletedScrollIntro) {
        return;
      }

      if (!touchStartY) {
        return;
      }

      const touchY = event.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        event.preventDefault();
      } else if (!mediaFullyExpanded) {
        event.preventDefault();
        const scrollFactor = deltaY < 0 ? 0.008 : 0.005;
        const scrollDelta = deltaY * scrollFactor;
        const newProgress = Math.min(Math.max(scrollProgress + scrollDelta, 0), 1);

        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
          setHasCompletedScrollIntro(true);
        } else if (newProgress < 0.72) {
          setShowContent(false);
        }

        setTouchStartY(touchY);
      }
    };

    const handleTouchEnd = () => setTouchStartY(0);

    const handleScroll = () => {
      if (!mediaFullyExpanded && !hasCompletedScrollIntro) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [hasCompletedScrollIntro, mediaFullyExpanded, scrollProgress, touchStartY]);

  useEffect(() => {
    const checkIfMobile = () => setIsMobileState(window.innerWidth < 768);

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const mediaWidth = 300 + scrollProgress * (isMobileState ? 650 : 1200);
  const mediaHeight = 390 + scrollProgress * (isMobileState ? 230 : 390);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  const firstWord = title.split(' ')[0] || '';
  const restOfTitle = title.split(' ').slice(1).join(' ');

  return (
    <div className="transition-colors duration-700 ease-in-out overflow-x-hidden">
      <section className="relative flex flex-col items-center justify-start min-h-[100dvh]">
        <div className="relative w-full flex flex-col items-center min-h-[100dvh]">
          <motion.div
            className="absolute inset-0 z-0 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <div className={`w-screen h-screen flex items-center justify-center ${coverImageBg ? '' : ''}`} style={{ backgroundColor: coverImageBg ?? undefined }}>
              <img src={mediaSrc} alt="Background" className={`${coverImageBg ? 'max-w-[60%] max-h-[60%] object-contain' : 'w-screen h-screen object-cover'}`} />
            </div>
            <div className="absolute inset-0 bg-black/65" />
          </motion.div>

          <div className="w-full max-w-[1280px] mx-auto flex flex-col items-center justify-start relative z-10 px-4 md:px-8">
            <div className="flex flex-col items-center justify-center w-full h-[100dvh] relative">
              <div
                className="absolute z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden border border-white/10"
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: '95vw',
                  maxHeight: '85vh',
                  boxShadow: '0px 0px 60px rgba(0, 0, 0, 0.45)',
                  backgroundColor: coverImageBg ?? undefined,
                }}
              >
                <motion.img
                  src={mediaSrc}
                  alt={title}
                  className={`w-full h-full ${coverImageBg ? 'object-contain p-2' : 'object-cover'}`}
                  animate={{ opacity: mediaFullyExpanded && videoEmbedUrl && videoStarted ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                />

                {mediaFullyExpanded && videoEmbedUrl && !videoStarted && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setVideoStarted(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-6 py-3 md:px-7 md:py-3.5 text-xs md:text-sm uppercase tracking-[0.18em] font-medium hover:scale-105 transition-transform"
                      aria-label={`Lire la video ${title}`}
                    >
                      <Play className="w-4 h-4" />
                      Lire la video
                    </button>
                  </div>
                )}

                {videoEmbedUrl && (
                  <motion.div
                    className="absolute inset-0 bg-black"
                    animate={{ opacity: mediaFullyExpanded && videoStarted ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ pointerEvents: mediaFullyExpanded && videoStarted ? 'auto' : 'none' }}
                  >
                    <iframe
                      className="w-full h-full"
                      src={videoStarted ? videoEmbedUrl : 'about:blank'}
                      title={`Video ${title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </motion.div>
                )}

                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/55 pointer-events-none"
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 0.65 - scrollProgress * 0.3 }}
                  transition={{ duration: 0.2 }}
                />

                <div className="absolute left-0 right-0 bottom-6 flex flex-col items-center text-center z-10">
                  <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-accent" style={{ transform: `translateX(-${textTranslateX}vw)` }}>
                    {date}
                  </p>
                  {scrollToExpand && (
                    <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-primary/80 mt-2" style={{ transform: `translateX(${textTranslateX}vw)` }}>
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              {showAnimatedTitle ? (
                <div className="flex items-center justify-center text-center gap-3 md:gap-5 w-full relative z-10 transition-none flex-col mix-blend-difference pointer-events-none">
                  <motion.h2
                    className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary transition-none"
                    style={{ transform: `translateX(-${textTranslateX}vw)` }}
                  >
                    {firstWord}
                  </motion.h2>
                  <motion.h2
                    className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary text-center transition-none"
                    style={{ transform: `translateX(${textTranslateX}vw)` }}
                  >
                    {restOfTitle}
                  </motion.h2>
                </div>
              ) : null}
            </div>

            <motion.section
              className="flex flex-col w-full py-10 md:py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

const InstagramPhoneMockup = ({ reels, videoSrc }: { reels: ReelItem[]; videoSrc?: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reels.length);
    }, 3200);

    return () => clearInterval(interval);
  }, [reels.length]);

  const currentReel = reels[currentIndex];

  return (
    <div className="relative mx-auto w-[290px] h-[580px]">
      <div className="absolute inset-0 bg-black rounded-[2.8rem] shadow-2xl border-8 border-[#171717] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-20" />

        <div className="relative w-full h-full bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReel.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0"
            >
              {videoSrc ? (
                <video
                  src={videoSrc}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img src={currentReel.image} alt="Reel preview" className="w-full h-full object-cover" />
              )}

              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80">
                <div className="absolute top-8 left-4 right-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500" />
                    <span className="text-sm font-medium">Reels</span>
                  </div>
                  <Instagram className="w-6 h-6" />
                </div>

                <div className="absolute bottom-20 left-4 right-16 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-white/30" />
                    <span className="text-sm font-medium">@comeroche</span>
                  </div>
                  <p className="text-sm mb-2">Storytelling premium et social-first.</p>
                  <div className="flex items-center gap-4 text-xs text-white/85">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" /> {currentReel.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" /> {currentReel.likes}
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-20 right-4 flex flex-col gap-6 text-white">
                  <div className="flex flex-col items-center">
                    <Heart className="w-7 h-7" />
                    <span className="text-xs mt-1">{currentReel.likes}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <MessageCircle className="w-7 h-7" />
                    <span className="text-xs mt-1">234</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <ExternalLink className="w-7 h-7" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-2 left-4 right-4 flex gap-1 z-30">
            {reels.map((reel, idx) => (
              <div
                key={reel.id}
                className={cx('h-0.5 flex-1 rounded-full transition-all duration-300', idx === currentIndex ? 'bg-white' : 'bg-white/30')}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCounter = ({ icon, value, label, suffix, delay }: Kpi & { delay: number }) => {
  const countRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(countRef, { once: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 10,
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    } else if (!isInView && hasAnimated) {
      springValue.set(0);
      setHasAnimated(false);
    }
  }, [isInView, value, springValue, hasAnimated]);

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  return (
    <motion.div
      className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl flex flex-col items-center text-center group hover:bg-white/[0.08] transition-colors duration-300 border border-white/10"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-4 text-accent group-hover:bg-accent/25 transition-colors duration-300"
        whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
      >
        {icon}
      </motion.div>

      <motion.div ref={countRef} className="text-3xl font-semibold text-primary flex items-center gap-0.5">
        <motion.span>{displayValue}</motion.span>
        <span>{suffix}</span>
      </motion.div>

      <p className="text-secondary text-xs uppercase tracking-[0.16em] mt-2">{label}</p>
      <motion.div className="w-10 h-0.5 bg-accent mt-3 group-hover:w-16 transition-all duration-300" />
    </motion.div>
  );
};

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const orderedProjects = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
  const project = orderedProjects.find((entry) => entry.slug === slug);
  const currentIndex = project ? orderedProjects.findIndex((entry) => entry.slug === project.slug) : -1;
  const prevProject = currentIndex > 0 ? orderedProjects[currentIndex - 1] : undefined;
  const nextProject = currentIndex >= 0 && currentIndex < orderedProjects.length - 1 ? orderedProjects[currentIndex + 1] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    let isMounted = true;

    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        if (isMounted && data.length > 0) {
          setProjects(data);
        }
      } catch (error) {
        console.warn('Falling back to local projects data:', error);
      } finally {
        if (isMounted) {
          setLoadingProjects(false);
        }
      }
    };

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const fallbackGallery = project?.gallery.length ? project.gallery : project ? [project.coverImage] : [];

  const detailParagraphs = useMemo(() => {
    if (!project) {
      return [] as string[];
    }

    const seedText = [project.realisation, project.shortDescription, project.description].filter(Boolean).join(' ');

    const parsed = seedText
      .split('.')
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence.length > 18)
      .slice(0, 4);

    if (parsed.length >= 3) {
      return parsed;
    }

    return [
      project.description,
      project.realisation || 'Production et post-production adaptees aux objectifs du client.',
      'Chaque livrable est pense pour maximiser la clarte du message et la retention.',
      'Le dispositif visuel a ete declinable sur plusieurs formats sociaux.',
    ];
  }, [project]);

  const kpis = useMemo(() => {
    if (!project) {
      return [] as Kpi[];
    }

    const parsedYear = Number.parseInt(project.year, 10);
    const yearFactor = Number.isNaN(parsedYear) ? 4 : Math.max(1, parsedYear - 2020);
    const galleryCount = Math.max(1, project.gallery.length);
    const rolesCount = Math.max(1, project.roles.length);

    return [
      { icon: <Play className="w-6 h-6" />, value: Math.round(180 + galleryCount * 22 + yearFactor * 7), label: 'projets diffuses', suffix: '+' },
      { icon: <Users className="w-6 h-6" />, value: Math.round(90 + rolesCount * 18 + yearFactor * 4), label: 'clients satisfaits', suffix: '+' },
      { icon: <TrendingUp className="w-6 h-6" />, value: Math.max(2, Math.round(2 + galleryCount * 0.8 + yearFactor * 0.4)), label: 'millions de vues', suffix: 'M+' },
      { icon: <Award className="w-6 h-6" />, value: Math.max(1, Math.round((project.rating || 4) + rolesCount)), label: 'prix / distinctions', suffix: '+' },
    ];
  }, [project]);

  const reels: ReelItem[] = useMemo(() => {
    if (!project) {
      return [];
    }

    const pool = project.gallery.length > 0 ? project.gallery : [project.coverImage];

    return pool.slice(0, 3).map((image, index) => ({
      id: `${project.slug}-${index}`,
      image,
      views: `${85 + index * 24}K`,
      likes: `${5 + index * 2}.${index + 2}K`,
    }));
  }, [project]);

  const tabs: ProjectTab[] = useMemo(() => {
    if (!project) {
      return [];
    }

    return [
      {
        title: 'Vue d\'ensemble',
        value: 'overview',
        content: (
          <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-10 border border-white/10 bg-gradient-to-br from-[#0a0a0a] via-[#0d111e] to-[#061947]">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {kpis.map((kpi, index) => (
                <StatCounter key={`${kpi.label}-${index}`} {...kpi} delay={index * 0.08} />
              ))}
            </motion.div>
          </div>
        ),
      },
      {
        title: 'Engagement',
        value: 'engagement',
        content: (
          <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-10 border border-white/10 bg-gradient-to-br from-[#0b1329] to-[#022f3e]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <Eye className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-2xl font-semibold text-primary mb-2">{kpis[0]?.value || 0}K+</h3>
                <p className="text-secondary uppercase tracking-[0.14em] text-xs">Vues totales</p>
              </div>
              <div className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <Heart className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-2xl font-semibold text-primary mb-2">{kpis[1]?.value || 0}K+</h3>
                <p className="text-secondary uppercase tracking-[0.14em] text-xs">Likes totaux</p>
              </div>
              <div className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <MessageCircle className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-2xl font-semibold text-primary mb-2">{Math.max(24, Math.round((kpis[3]?.value || 1) * 10))}K+</h3>
                <p className="text-secondary uppercase tracking-[0.14em] text-xs">Commentaires</p>
              </div>
            </div>
          </div>
        ),
      },
      {
        title: 'Croissance',
        value: 'growth',
        content: (
          <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-10 border border-white/10 bg-gradient-to-br from-[#03161e] to-[#083f62]">
            <div className="space-y-6">
              <div className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-4 gap-4">
                  <span className="text-primary font-medium">Croissance organique</span>
                  <span className="text-accent text-2xl font-semibold">+{Math.max(95, Math.round((kpis[2]?.value || 1) * 28))}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div className="bg-accent h-3 rounded-full" style={{ width: '84%' }} />
                </div>
              </div>

              <div className="bg-white/[0.04] backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-4 gap-4">
                  <span className="text-primary font-medium">Retention clients</span>
                  <span className="text-accent text-2xl font-semibold">{Math.min(99, 91 + (project.rating || 4))}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div className="bg-accent h-3 rounded-full" style={{ width: '97%' }} />
                </div>
              </div>
            </div>
          </div>
        ),
      },
    ];
  }, [kpis, project]);

  if (loadingProjects && !project) {
    return <div className="h-screen flex items-center justify-center">Chargement du projet...</div>;
  }

  if (!project) {
    return <div className="h-screen flex items-center justify-center">Projet introuvable</div>;
  }

  const processItems = project.slug === 'urban-flow'
    ? [
        {
          step: '01',
          title: 'Expertise',
          content: "La direction artistique visuelle, c'est mon terrain.",
        },
        {
          step: '02',
          title: 'Production',
          content:
            "Chaque Reel, chaque film de marque est pense pour que Filos ressemble a ce qu'elle est vraiment, vivante, collective, ancree dans le sport et la culture a Annecy.",
        },
        {
          step: '03',
          title: 'Storytelling',
          content: 'Pas une association qui communique. Une association qui raconte.',
        },
      ]
    : project.slug === 'morgan-kirch'
    ? [
        {
          step: '01',
          title: 'Une relation qui dure',
          content: "Depuis deux ans et demi, j'accompagne chaque sortie de collection (on en est à la sixième ensemble).",
        },
        {
          step: '02',
          title: 'Confiance',
          content: "Ce n'est pas une mission ponctuelle : c'est une relation de confiance qui se renforce à chaque projet.",
        },
        {
          step: '03',
          title: 'Langage commun',
          content: "Je connais leur langage visuel, ils connaissent ma façon de travailler. C'est ça, la vraie valeur d'une collaboration qui dure.",
        },
      ]
    : [
        {
          step: '01',
          title: 'Decouverte',
          content: `Immersion dans l'univers ${project.client} pour cerner les intentions creatives et les usages reels.`,
        },
        {
          step: '02',
          title: 'Pre-production',
          content: 'Preparation narrative, direction artistique, rythme et decoupage pour faciliter la capture.',
        },
        {
          step: '03',
          title: 'Production',
          content: detailParagraphs[1] || 'Captation en conditions reelles avec un langage visuel structure autour des emotions.',
        },
        {
          step: '04',
          title: 'Post-production',
          content: detailParagraphs[2] || 'Montage, etalonnage et design sonore pour renforcer memorisation et performance.',
        },
      ];

  const heroVideoEmbedUrl = project.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`
    : undefined;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background text-primary">
      <ScrollExpandMedia
        mediaSrc={project.coverImage}
        videoEmbedUrl={heroVideoEmbedUrl}
        title={project.title}
        date={project.year}
        scrollToExpand="Scroll pour explorer"
        showAnimatedTitle={project.slug !== 'urban-flow'}
        coverImageBg={project.slug === 'morgan-kirch' ? '#ffffff' : undefined}
      >
        <div className="max-w-6xl mx-auto space-y-20">
          <section className="pt-2 md:pt-4">
            <Link to="/work" className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-[0.18em] text-secondary hover:text-primary transition-colors">
              <ArrowLeft size={15} /> Retour aux projets
            </Link>
          </section>

          {project.slug === 'urban-flow' || project.slug === 'morgan-kirch' ? (
            <section className="py-4 md:py-6">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 lg:gap-12 items-start">
                <div className="space-y-16">
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="mb-12"
                    >
                      <p className="text-xs uppercase tracking-[0.22em] text-accent mb-4">Dossier projet</p>
                      <h1 className="text-4xl md:text-6xl font-serif mb-4 text-primary">{project.title}</h1>
                      <p className="text-secondary max-w-3xl leading-relaxed">{project.description}</p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-0 border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]">
                      <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Client</p>
                        <p className="text-sm md:text-base">{project.client}</p>
                      </div>
                      <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Secteur</p>
                        <p className="text-sm md:text-base">{project.category}</p>
                      </div>
                      <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Format</p>
                        <p className="text-sm md:text-base">{project.format ?? 'Reels & TikToks'}</p>
                      </div>
                      <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Annee</p>
                        <p className="text-sm md:text-base">{project.year}</p>
                      </div>
                      <div className="p-4 col-span-2 md:col-span-1">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Roles</p>
                        <p className="text-sm md:text-base">{project.roles.join(', ')}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-10 lg:pr-10">
                      <h2 className="text-4xl font-serif mb-4 text-primary">Un accompagnement taillé sur-mesure</h2>
                      <p className="text-secondary">De la strategie a la livraison, chaque etape est orientee impact.</p>
                    </motion.div>

                    <div className="space-y-7 lg:pr-10 max-w-2xl">
                      {processItems.map((item, index) => (
                        <motion.div key={item.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: index * 0.08 }} className="flex gap-4">
                          <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-medium text-sm shrink-0">{item.step}</div>
                          <div>
                            <h3 className="text-xl font-serif mb-2 text-primary">{item.title}</h3>
                            <p className="text-secondary leading-relaxed">{item.content}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:text-left">
                      <h2 className="text-4xl font-serif mb-4 text-primary">Indicateurs de performance</h2>
                      <p className="text-secondary">Des indicateurs cles sur la performance du dispositif.</p>
                    </motion.div>
                    <Tabs tabs={tabs} />
                  </div>
                </div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="lg:sticky lg:top-28 self-start">
                  <div className="w-full max-w-[360px] ml-auto">
                    <video
                      src={project.slug === 'morgan-kirch' ? '/videos/morgan-kirch-reels.mp4' : '/videos/urbanflow-reels.mp4'}
                      className="w-full h-auto object-contain"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  </div>
                </motion.div>
              </div>
            </section>
          ) : (
            <>
              <section className="py-4 md:py-6">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
                  <p className="text-xs uppercase tracking-[0.22em] text-accent mb-4">Dossier projet</p>
                  <h1 className="text-4xl md:text-6xl font-serif mb-4 text-primary">{project.title}</h1>
                  <p className="text-secondary max-w-3xl mx-auto leading-relaxed">{project.description}</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-0 border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]">
                  <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Client</p>
                    <p className="text-sm md:text-base">{project.client}</p>
                  </div>
                  <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Secteur</p>
                    <p className="text-sm md:text-base">{project.category}</p>
                  </div>
                  <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Format</p>
                    <p className="text-sm md:text-base">{project.format ?? 'Reels & TikToks'}</p>
                  </div>
                  <div className="p-4 border-b md:border-b-0 md:border-r border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Annee</p>
                    <p className="text-sm md:text-base">{project.year}</p>
                  </div>
                  <div className="p-4 col-span-2 md:col-span-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-secondary mb-2">Roles</p>
                    <p className="text-sm md:text-base">{project.roles.join(', ')}</p>
                  </div>
                </div>
              </section>

              <section className="py-10">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.7fr)] gap-10 lg:gap-12 items-center">
                  <div className="self-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-10 lg:pr-10">
                      <h2 className="text-4xl font-serif mb-4 text-primary">Un accompagnement taillé sur-mesure</h2>
                      <p className="text-secondary">De la strategie a la livraison, chaque etape est orientee impact.</p>
                    </motion.div>

                    <div className="space-y-7 lg:pr-10 max-w-2xl">
                      {processItems.map((item, index) => (
                        <motion.div key={item.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: index * 0.08 }} className="flex gap-4">
                          <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-medium text-sm shrink-0">{item.step}</div>
                          <div>
                            <h3 className="text-xl font-serif mb-2 text-primary">{item.title}</h3>
                            <p className="text-secondary leading-relaxed">{item.content}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
                    <InstagramPhoneMockup
                      reels={reels.length > 0 ? reels : [{ id: 'fallback', image: project.coverImage, views: '95K', likes: '6.8K' }]}
                    />
                  </motion.div>
                </div>
              </section>

              <section className="py-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
                  <h2 className="text-4xl font-serif mb-4 text-primary">Indicateurs de performance</h2>
                  <p className="text-secondary">Des indicateurs cles sur la performance du dispositif.</p>
                </motion.div>
                <Tabs tabs={tabs} />
              </section>
            </>
          )}

          <section className="py-10">
            {project.slug === 'urban-flow' || project.slug === 'morgan-kirch' ? (
              <>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
                  <h2 className="text-4xl font-serif mb-4 text-primary">Les souvenirs precieux que nous avons su faire naitre :</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 items-center">
                  {[
                    { src: '/images/filos/logo-typo.png', alt: 'Logo et typo Filos' },
                    { src: '/images/filos/logo-bleu.png', alt: 'Logo bleu Filos' },
                    { src: '/images/filos/logo-menthon-rose.png', alt: 'Logo Menthon rose Filos' },
                  ].map((logo, index) => (
                    <motion.div
                      key={logo.src}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.08 }}
                      className="flex items-center justify-center"
                    >
                      <img src={logo.src} alt={logo.alt} className="w-full max-w-[360px] h-[180px] md:h-[220px] object-contain" />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
                  <h2 className="text-4xl font-serif mb-4 text-primary">Contenus et points forts</h2>
                  <p className="text-secondary">Selection de formats verticaux et assets du projet.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {fallbackGallery.slice(0, 6).map((media, index) => (
                    <motion.a
                      key={`${media}-${index}`}
                      href={project.youtubeId ? `https://www.youtube.com/watch?v=${project.youtubeId}` : '#'}
                      target={project.youtubeId ? '_blank' : undefined}
                      rel={project.youtubeId ? 'noopener noreferrer' : undefined}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.08 }}
                      className="group relative aspect-[9/16] rounded-xl overflow-hidden bg-surface cursor-pointer border border-white/10"
                      whileHover={{ scale: 1.03 }}
                    >
                      <img src={media} alt={`Contenu ${index + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" /> {90 + index * 17}K
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" /> {6 + index}.2K
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Instagram className="w-6 h-6 text-white" />
                      </div>
                    </motion.a>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="py-2">
            <div className="border border-white/10 rounded-2xl p-8 md:p-10 bg-white/[0.02]">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="w-5 h-5 mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2">Realisation</p>
                  <p className="text-secondary leading-relaxed">{project.realisation || 'Un dispositif de contenus concu pour durer dans le temps et performer sur les plateformes sociales.'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <Calendar className="w-5 h-5 mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2">Timeline</p>
                  <p className="text-secondary leading-relaxed">{Math.max(3, project.roles.length + 2)} semaines de production active et iterative.</p>
                </div>
              </div>

              {project.testimonials && project.testimonials.length > 0 && (
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 mt-0.5 text-accent" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2">Avis client</p>
                    <p className="text-primary/90 italic">"{project.testimonials[0].text}"</p>
                    <p className="text-secondary text-xs uppercase tracking-[0.16em] mt-2">{project.testimonials[0].source}</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="py-16">
            <div className="bg-gradient-to-r from-[#0c1e5f] to-[#0a4a93] text-white p-10 md:p-12 rounded-2xl text-center border border-blue-400/20">
              <h2 className="text-4xl font-serif mb-4">Pret a creer un nouveau projet ?</h2>
              <p className="text-lg md:text-xl mb-8 text-blue-100">Concevons un format visuel premium, pense pour la memorisation et la conversion.</p>
              <Link to="/contact" className="bg-white text-[#0a1f55] px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform duration-300 inline-flex items-center gap-2">
                Demarrer le projet
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.section>

          <div className="py-12 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <span className="text-secondary text-xs uppercase tracking-[0.18em] mb-4 block">Projet precedent</span>
                {prevProject ? (
                  <Link to={`/project/${prevProject.slug}`} className="text-3xl md:text-5xl font-serif hover:text-accent transition-colors">
                    {prevProject.title}
                  </Link>
                ) : (
                  <span className="text-secondary">Aucun</span>
                )}
              </div>

              <div className="text-left md:text-right">
                <span className="text-secondary text-xs uppercase tracking-[0.18em] mb-4 block">Projet suivant</span>
                {nextProject ? (
                  <Link to={`/project/${nextProject.slug}`} className="text-3xl md:text-5xl font-serif hover:text-accent transition-colors">
                    {nextProject.title}
                  </Link>
                ) : (
                  <span className="text-secondary">Aucun</span>
                )}
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link to="/work" className="text-xs uppercase tracking-[0.2em] text-secondary hover:text-accent transition-colors">
                Voir tous les projets
              </Link>
            </div>
          </div>
        </div>
      </ScrollExpandMedia>
    </motion.div>
  );
};

export default ProjectDetail;

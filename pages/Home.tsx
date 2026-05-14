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
import { ArrowDown, ArrowUpRight, Menu, Play, X, ChevronDown } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import BrandLogo from '../components/BrandLogo';
import { projects as fallbackProjects, testimonials as fallbackTestimonials } from '../data/mockData';
import { fetchProjects, fetchTestimonials } from '../data/supabaseData';
import { Project, Testimonial } from '../types';

type ClientLogo = {
  src: string;
  alt: string;
  keepOriginalColor?: boolean;
  filterOverride?: string;
  scale?: number;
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
      className="flex items-center justify-center will-change-transform"
      style={{
        scale: 1,
        y: 0,
        width: 'clamp(80px, 9vw, 130px)',
        height: 'clamp(48px, 5.5vw, 80px)',
      }}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className="w-full h-full object-contain"
        style={{
          transform: `scale(${logo.scale ?? 1})`,
          filter: logo.filterOverride ?? (logo.keepOriginalColor ? 'none' : 'var(--trusted-logo-filter)'),
          opacity: 'var(--trusted-logo-opacity)',
        }}
      />
    </motion.div>
  );
};

const FilosVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.04 }}
      className="group mb-4 lg:mb-5"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-[21/9]">
          {/* Vidéo */}
          <motion.video
            ref={videoRef}
            src="/videos/filos-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />

          {/* Overlay de base gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

          {/* Éclaircissement au hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />

          {/* Assombrissement léger sur les bords au hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />

          {/* Métadonnées top */}
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>

          {/* TC + numéro bas */}
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:00:00:00</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">03</span>
          </motion.div>

          {/* Bouton play — apparition progressive et lente */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>

        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const OdresVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-video">
          <motion.video
            ref={videoRef}
            src="/videos/odres-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:01:42:00</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">01</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const MorganKirchVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.07 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-[3/4]">
          <motion.video
            ref={videoRef}
            src="/videos/morgan-kirch-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:00:48:14</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">02</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const LaykoVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-video">
          <motion.video
            ref={videoRef}
            src="/videos/layko-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:00:22:08</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">04</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const MarcaparVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.07 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-video">
          <motion.video
            ref={videoRef}
            src="/videos/marcapar-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:03:08:14</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">05</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const TatianeVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.13 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-video">
          <motion.video
            ref={videoRef}
            src="/videos/tatiane-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:01:14:00</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">06</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const CouturiereVideoCard: React.FC<{ project: { slug: string; title: string; client: string; category: string; year: string }; revealEase: [number, number, number, number] }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.pause();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.05 }}
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/project/${project.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-surface aspect-video">
          <motion.video
            ref={videoRef}
            src="/videos/couturiere-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, transparent 100%)' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.30) 100%)' }}
          />
          <motion.div
            className="absolute top-4 left-4"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">{project.client} · {project.category}</span>
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 right-4 flex justify-between items-end"
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">TC 00:00:58:00</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">07</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              animate={hovered ? { scale: 1, y: 0 } : { scale: 0.72, y: 10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full border border-white/50 bg-black/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            >
              <Play size={20} className="text-white ml-0.5" />
            </motion.span>
          </motion.div>
        </div>
        <div className="mt-4">
          <h3 className="font-serif text-xl lg:text-2xl font-light leading-snug text-primary group-hover:text-accent transition-colors duration-300">{project.title}.</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-secondary">
            <span>{project.client}</span><span className="text-white/20">·</span><span>{project.category}</span><span className="text-white/20">·</span><span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const Home: React.FC = () => {
  const heroRevealDelay = 0.9;
  const heroRevealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLatestProjectIndex, setActiveLatestProjectIndex] = useState<number | null>(0);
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
  const latestSnapshotRef = useRef<{ offsetTop: number; viewportTop: number } | null>(null);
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
    { name: 'Avocats', path: '/avocats' },
    { name: 'A propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const heroNavbarLogo = (
    <BrandLogo
      variant="hero"
      sizeClassName="w-[96px] md:w-[108px] lg:w-[118px]"
      className="drop-shadow-lg"
    />
  );

  const clientLogos: ClientLogo[] = [
    { src: '/images/logo-deschamps-uniforme.png', alt: 'Deschamps', keepOriginalColor: true },
    { src: '/images/logo-img7721-uniforme.png', alt: 'Client', keepOriginalColor: true },
    { src: '/images/logo-typo-blanc-uniforme.png', alt: 'Logo + Typo Blanc', keepOriginalColor: true },
    { src: '/images/logo-blanc-fond-uniforme.png', alt: 'Logo Blanc Fond', keepOriginalColor: true },
    { src: '/images/logo-odres-uniforme.png', alt: 'ODRES', keepOriginalColor: true },
    { src: '/images/logo-morgan-kirch-uniforme.png', alt: 'Morgan Kirch Maison Francaise', keepOriginalColor: true },
    { src: '/images/logo-marcapar-uniforme.png', alt: 'Marcapar', keepOriginalColor: true },
    { src: '/images/logo-miss-rhone-pmf-uniforme.png', alt: 'Miss Rhone-Alpes PMF', keepOriginalColor: true, scale: 2.3 },
    { src: '/images/logo-credit-mutuel-uniforme.png', alt: 'Credit Mutuel Sud-Est', keepOriginalColor: true, scale: 2.3 },
    { src: '/images/logo-acairie-uniforme.png', alt: "L'Acairie", keepOriginalColor: true },
    { src: '/images/logo-gl-events-uniforme.png', alt: 'GL Events', keepOriginalColor: true },
    { src: '/images/logo-intl-uniforme.png', alt: 'INTL', keepOriginalColor: true },
    { src: '/images/logo-marron-uniforme.png', alt: 'Logo Marron', keepOriginalColor: true, scale: 4.5 },
    { src: '/images/logo-tatiane-uniforme.png', alt: 'Tatiane de Freitas', keepOriginalColor: true },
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
  const scheduleLatestProjectActivation = (index: number) => {
    if (latestHoverTimeoutRef.current !== null) {
      window.clearTimeout(latestHoverTimeoutRef.current);
    }

    if (index === activeLatestProjectIndex) {
      return;
    }

    latestHoverTimeoutRef.current = window.setTimeout(() => {
      const targetEl = latestItemRefs.current[index];
      if (targetEl) {
        latestSnapshotRef.current = {
          offsetTop: targetEl.offsetTop,
          viewportTop: targetEl.getBoundingClientRect().top,
        };
      }
      setActiveLatestProjectIndex(index);
      latestHoverTimeoutRef.current = null;
    }, 50);
  };
  const clearLatestProjectActivation = () => {
    if (latestHoverTimeoutRef.current !== null) {
      window.clearTimeout(latestHoverTimeoutRef.current);
      latestHoverTimeoutRef.current = null;
    }
  };

  useLayoutEffect(() => {
    if (activeLatestProjectIndex === null || latestSnapshotRef.current === null) return;
    const targetEl = latestItemRefs.current[activeLatestProjectIndex];
    if (!targetEl) return;
    const { offsetTop: snapOffsetTop, viewportTop: snapViewportTop } = latestSnapshotRef.current;
    latestSnapshotRef.current = null;
    // offsetTop gives document position unaffected by FM transforms
    const newOffsetTop = targetEl.offsetTop;
    const layoutDelta = newOffsetTop - snapOffsetTop;
    if (Math.abs(layoutDelta) > 1) {
      window.scrollBy({ top: layoutDelta, behavior: 'instant' });
    } else {
      // fallback via getBoundingClientRect if no layout shift
      const newViewportTop = targetEl.getBoundingClientRect().top;
      const delta = newViewportTop - snapViewportTop;
      if (Math.abs(delta) > 1) {
        window.scrollBy({ top: delta, behavior: 'instant' });
      }
    }
  }, [activeLatestProjectIndex]);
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
              <source src="/videos/hero.mp4" type="video/mp4" />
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
            <div className="hidden md:flex items-center justify-end w-full">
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
            <div className="flex md:hidden justify-end items-center w-full">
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
          <div className="absolute inset-0 flex items-center md:items-start md:pt-40 lg:pt-52 pl-8 md:pl-12 lg:pl-14" style={{ zIndex: 10 }}>
            <motion.div
              className="max-w-[520px]"
              style={{ y: heroContentY }}
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: heroRevealDelay + 0.22, ease: heroRevealEase }}
            >
              {/* Main Logo */}
              <motion.img
                src="/images/LOGO-BLANC-COMPLET.png"
                alt="RCH Production"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: heroRevealDelay + 0.3, duration: 0.9, ease: heroRevealEase }}
                className="w-full max-w-[220px] sm:max-w-[260px] md:max-w-[310px] lg:max-w-[360px] h-auto -my-3 md:-my-4 -ml-7 md:-ml-8"
              />

              {/* Main Title */}
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold leading-[1] mb-1 md:mb-2 text-white uppercase">
                <AnimatedText text="RÉALISATEUR DE" delay={heroRevealDelay + 0.5} className="text-white" trigger="load" />
                <AnimatedText text="RÉCITS VISUELS" delay={heroRevealDelay + 0.6} className="text-white" trigger="load" />
              </h1>

              {/* CTA Button — centered visually under the title on desktop via negative left margin */}
              <motion.div
                className="inline-block md:block md:w-fit rounded-full md:ml-[25px] lg:ml-[20px]"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: 1,
                  scale: [0.94, 1.03, 1],
                }}
                transition={{ delay: heroRevealDelay + 0.6, duration: 0.9, ease: heroRevealEase }}
                whileHover={{ scale: 1.03 }}
              >
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center border border-blue-700 text-blue-700 px-6 md:px-8 py-2 md:py-3 uppercase tracking-widest text-[10px] md:text-xs font-medium hover:bg-white hover:text-blue-700 hover:border-white transition-all duration-300 rounded-full"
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
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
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
              className="text-base md:text-lg text-primary/78 leading-relaxed"
            >
              Production vidéo<br />De la stratégie à l'image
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

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 justify-items-center items-center gap-y-10 gap-x-4 md:gap-x-8 lg:gap-x-12">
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

      {/* Nos réalisations - Featured Work Grid */}
      <section
        ref={latestSectionRef}
        className="bg-background px-6 md:px-12 lg:px-16 py-24 md:py-32 relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_10%,rgba(0,64,255,0.18),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(0,64,255,0.08),transparent_40%)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: latestRevealEase }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16 border-b border-white/10 pb-8"
          >
            <div>
              <span className="text-accent text-[11px] tracking-[0.2em] uppercase font-mono block mb-4">— 003 / Sélection</span>
              <h2 className="text-5xl md:text-7xl font-serif font-light leading-[1.0] text-primary">
                Quelques films <em>récents</em>.
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <span className="text-xs uppercase tracking-[0.14em] text-secondary">2022 — 2026</span>
              <span className="text-xs uppercase tracking-[0.14em] text-secondary">{projectsData.length} projets en portfolio</span>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-primary border-b border-primary/30 pb-0.5 hover:text-accent hover:border-accent transition-colors duration-200"
              >
                Tout voir <ArrowUpRight size={12} />
              </Link>
            </div>
          </motion.div>

          {/* Row 1: (landscape + landscape stacked) + portrait */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mb-4 lg:mb-5">
            {/* Left column: Odres + new project stacked */}
            <div className="flex flex-col gap-4 lg:gap-5">
              {/* Card 1 - landscape Odres vidéo */}
              {projectsData[0] && (
                <OdresVideoCard project={projectsData[0]} revealEase={heroRevealEase} />
              )}
              {/* Card 1b - landscape Couturière vidéo (slot ajouté) */}
              {projectsData[6] && (
                <CouturiereVideoCard project={projectsData[6]} revealEase={heroRevealEase} />
              )}
            </div>
            {/* Card 2 - portrait Morgan Kirch vidéo */}
            {projectsData[1] && (
              <MorganKirchVideoCard project={projectsData[1]} revealEase={heroRevealEase} />
            )}
          </div>

          {/* Row 2: wide card - Filos avec vidéo */}
          {projectsData[2] && (
            <FilosVideoCard
              project={{
                slug: projectsData[2].slug,
                title: projectsData[2].title,
                client: projectsData[2].client,
                category: projectsData[2].category,
                year: projectsData[2].year,
              }}
              revealEase={latestRevealEase}
            />
          )}

          {/* Row 3: 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {/* Card 4 - Layko */}
            {projectsData[3] && (
              <LaykoVideoCard
                project={{
                  slug: projectsData[3].slug,
                  title: projectsData[3].title,
                  client: projectsData[3].client,
                  category: projectsData[3].category,
                  year: projectsData[3].year,
                }}
                revealEase={heroRevealEase}
              />
            )}
            {/* Card 5 - Marcapar */}
            {projectsData[4] && (
              <MarcaparVideoCard
                project={{
                  slug: projectsData[4].slug,
                  title: projectsData[4].title,
                  client: projectsData[4].client,
                  category: projectsData[4].category,
                  year: projectsData[4].year,
                }}
                revealEase={heroRevealEase}
              />
            )}
            {/* Card 6 - Tatiane */}
            {projectsData[5] && (
              <TatianeVideoCard
                project={{
                  slug: projectsData[5].slug,
                  title: projectsData[5].title,
                  client: projectsData[5].client,
                  category: projectsData[5].category,
                  year: projectsData[5].year,
                }}
                revealEase={heroRevealEase}
              />
            )}
          </div>

          {/* Dummy div — keeps latestProjects variable used to avoid linting warnings */}
          <div className="hidden">{latestProjects.length}</div>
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
                  to="/contact"
                  className="inline-flex items-center gap-2 text-blue-700 text-sm uppercase tracking-widest font-medium border-b-2 border-blue-700 pb-1 hover:text-blue-800 hover:border-blue-800 transition-colors"
                >
                  Me contacter <span>→</span>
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
                  key="hero-video"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.08]"
                  src="/videos/hero.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  crossOrigin="anonymous"
                  controls={false}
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
        className="relative py-32 overflow-hidden feedback-section bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/business-card-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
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

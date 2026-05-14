import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { ArrowUpRight, Star } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const projectCardVideoBySlug: Record<string, string> = {
  'neon-drifter': '/videos/odres-hero.mp4',
  'morgan-kirch': '/videos/morgan-kirch-hero.mp4',
  'urban-flow': '/videos/filos-hero.mp4',
  'craftsman': '/videos/layko-hero.mp4',
  'marcapar': '/videos/marcapar-hero.mp4',
  'vogue-cover': '/videos/tatiane-hero.mp4',
  'tech-vision': '/videos/couturiere-hero.mp4',
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isEven = index % 2 === 0;
  const isFirstCard = index === 0;
  const cardVideoSrc = projectCardVideoBySlug[project.slug] || project.videoSrc;
  const hasCardVideo = Boolean(cardVideoSrc);

  return (
    <motion.div
      initial={isFirstCard ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={isFirstCard ? { opacity: 1, y: 0 } : undefined}
      whileInView={isFirstCard ? undefined : { opacity: 1, y: 0 }}
      viewport={isFirstCard ? undefined : { once: true, margin: "-50px", amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="w-full py-16 md:py-24 border-b border-white/5"
    >
      <Link to={`/project/${project.slug}`} className="block">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center`}>
          
          {/* Image Section */}
          <motion.div
            className={`relative overflow-hidden aspect-video group cursor-pointer ${!isEven ? 'md:order-2' : ''}`}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Overlay Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 z-10" />

            {/* Image with Zoom Effect */}
            {hasCardVideo ? (
              <motion.video
                src={cardVideoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: (project.slug === 'morgan-kirch' || project.slug === 'marcapar' || project.slug === 'vogue-cover') ? '#ffffff' : 'transparent' }}
              >
                <motion.img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className={`transform transition-transform duration-700 ease-out group-hover:scale-105 ${(project.slug === 'morgan-kirch' || project.slug === 'marcapar' || project.slug === 'vogue-cover') ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}`}
                />
              </div>
            )}

            {/* Award/Badge */}
            {project.award && (
              <div className="absolute top-6 left-6 z-20">
                <p className="text-xs uppercase tracking-wider text-white/70 font-light">
                  {project.year} | {project.award}
                </p>
              </div>
            )}

            {/* Hover Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
              <div className="bg-accent text-background rounded-full p-4 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                <ArrowUpRight size={32} strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className={`flex flex-col justify-start ${!isEven ? 'md:order-1' : ''}`}
            initial={isFirstCard ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -20 : 20 }}
            animate={isFirstCard ? { opacity: 1, x: 0 } : undefined}
            whileInView={isFirstCard ? undefined : { opacity: 1, x: 0 }}
            viewport={isFirstCard ? undefined : { once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.1 }}
          >
            {/* Category/Type */}
            <div className="mb-4">
              <span className="text-xs uppercase tracking-wider text-accent font-light">
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light mb-6 leading-tight">
              {project.title}
            </h2>

            {/* Director/Client Info */}
            {project.director && (
              <div className="mb-4">
                <p className="text-sm text-secondary uppercase tracking-wider font-light">
                  Director: {project.director}
                </p>
              </div>
            )}

            {/* Client */}
            <div className="mb-8">
              <p className="text-sm text-secondary uppercase tracking-wider font-light">
                Client: {project.client}
              </p>
            </div>

            {/* Description / Testimonials Section */}
            <div className="space-y-6 mb-8">
              {/* Main Description */}
              <p className="text-base text-secondary leading-relaxed max-w-lg">
                {project.shortDescription || project.description}
              </p>

              {/* Testimonials / Reviews */}
              {project.testimonials && project.testimonials.map((testimonial, idx) => (
                <div key={idx} className="space-y-2">
                  {project.rating && (
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < project.rating! ? 'fill-accent text-accent' : 'text-white/20'}
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-secondary italic">{testimonial.text}</p>
                  <p className="text-xs text-secondary/60 uppercase tracking-wider">
                    {testimonial.source}
                  </p>
                </div>
              ))}
            </div>

            {/* Explore Button */}
            <div className="inline-flex items-center gap-3 group">
              <span className="text-sm uppercase tracking-widest font-light text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Explore
              </span>
              <div className="text-accent text-xl transform group-hover:translate-x-1 transition-transform duration-300">
                ↳
              </div>
            </div>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;

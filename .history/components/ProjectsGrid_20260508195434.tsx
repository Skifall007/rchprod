import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '@/src/data/projects';

const ProjectsGrid: React.FC = () => {
  return (
    <section className="pt-32 px-6 md:px-16 min-h-screen bg-background">
      <div className="max-w-6xl mx-auto">
        <header className="mb-14 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Projets</p>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 leading-tight">Ce que je fais, et pour qui</h1>
          <p className="text-secondary text-lg leading-relaxed">
            Sept collaborations clients avec une approche sur-mesure, de la direction artistique aux formats reels.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.filter((p) => p.videoMain).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

type GridProject = (typeof projects)[number];

const ProjectCard: React.FC<{ project: GridProject }> = ({ project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <Link
      to={`/projets/${project.slug}`}
      className="group block rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-white/20 transition-colors"
      onMouseEnter={() => {
        videoRef.current?.play().catch(() => undefined);
      }}
      onMouseLeave={() => {
        if (!videoRef.current) return;
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }}
    >
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={project.videoMain || undefined}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          crossOrigin="anonymous"
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-[0.16em] rounded-full bg-white/90 text-black px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h2 className="text-2xl font-serif">{project.name}</h2>
          {project.duration ? (
            <span className="text-xs uppercase tracking-[0.14em] text-secondary">{project.duration}</span>
          ) : null}
        </div>
        <p className="text-sm text-secondary mb-3">{project.deliverables}</p>
        <p className="text-primary/90 italic">"{project.tagline}"</p>
      </div>
    </Link>
  );
};

export default ProjectsGrid;

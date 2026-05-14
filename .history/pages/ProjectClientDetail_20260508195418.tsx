import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '@/src/data/projects';

const ProjectClientDetail: React.FC = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/projets" replace />;
  }

  return (
    <div className="pt-32 px-6 md:px-16 pb-20 min-h-screen bg-background">
      <article className="max-w-6xl mx-auto">
        <Link to="/projets" className="text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent transition-colors">
          Retour projets
        </Link>

        <header className="mt-8 mb-10">
          <h1 className="text-5xl md:text-7xl font-serif font-light leading-tight mb-4">{project.name}</h1>
          <p className="text-accent text-sm uppercase tracking-[0.18em] mb-4">{project.deliverables}</p>
          <p className="text-2xl md:text-3xl font-serif italic text-primary/90">"{project.tagline}"</p>
        </header>

        <section className="grid lg:grid-cols-[1.4fr_1fr] gap-8 mb-12">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black">
            {project.videoMain ? (
              <video src={project.videoMain} poster={project.poster} controls playsInline preload="metadata" crossOrigin="anonymous" className="w-full h-full object-cover aspect-video" />
            ) : (
              <div className="aspect-video flex items-center justify-center text-secondary">Video hero non disponible</div>
            )}
          </div>
          <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs uppercase tracking-[0.12em] border border-white/15 rounded-full px-3 py-1.5 text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-2">Ville</p>
              <p className="text-primary">{project.city || 'Non specifiee'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-2">Duree</p>
              <p className="text-primary">{project.duration || 'Ponctuel'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-2">Highlight</p>
              <p className="text-primary">{project.highlight}</p>
            </div>
          </aside>
        </section>

        <section className="grid lg:grid-cols-2 gap-8 mb-12">
          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-3">Intro</p>
            <p className="text-secondary leading-relaxed">{project.intro}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-3">Description</p>
            <p className="text-secondary leading-relaxed">{project.description}</p>
          </article>
        </section>

        <section className="rounded-2xl overflow-hidden border border-white/10 bg-black">
          {project.videoReels ? (
            <video src={project.videoReels} poster={project.poster} controls playsInline preload="metadata" crossOrigin="anonymous" className="w-full h-full object-cover aspect-video" />
          ) : (
            <div className="aspect-video flex items-center justify-center text-secondary">Video reels non disponible</div>
          )}
          <div className="px-6 py-5 border-t border-white/10 bg-white/[0.02]">
            <p className="text-xs uppercase tracking-[0.16em] text-secondary mb-2">Reels</p>
            <p className="text-secondary">Version verticale et formats sociaux pour diffusion continue.</p>
          </div>
        </section>
      </article>
    </div>
  );
};

export default ProjectClientDetail;

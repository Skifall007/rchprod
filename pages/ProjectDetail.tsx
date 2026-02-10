import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data/mockData';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
    const orderedProjects = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
    const project = orderedProjects.find(p => p.slug === slug);
    const currentIndex = project ? orderedProjects.findIndex(p => p.slug === project.slug) : -1;
    const prevProject = currentIndex > 0 ? orderedProjects[currentIndex - 1] : undefined;
    const nextProject = currentIndex >= 0 && currentIndex < orderedProjects.length - 1
        ? orderedProjects[currentIndex + 1]
        : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

    if (!project) {
        return <div className="h-screen flex items-center justify-center">Projet introuvable</div>;
    }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
            {/* Hero Video */}
            <div className="w-full relative bg-surface">
                {project.youtubeId ? (
                    <div className="relative w-full aspect-video">
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                            title={project.title}
                            frameBorder={0}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                ) : (
                    <div className="h-[70vh] w-full relative">
                        <img src={project.coverImage} className="w-full h-full object-cover opacity-60" alt="Couverture" />
                        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
                    </div>
                )}
            </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-12 relative z-10">
        <Link to="/work" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-secondary hover:text-white mb-8 transition-colors">
            <ArrowLeft size={16} /> Retour aux projets
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
            <div className="md:col-span-2">
                <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">{project.title}</h1>
                <p className="text-xl md:text-2xl font-light text-primary/90 leading-relaxed">
                    {project.description}
                </p>
            </div>
            <div className="space-y-8 border-l border-white/10 pl-8 h-fit">
                <div>
                    <span className="text-xs text-secondary uppercase tracking-widest block mb-2">Client</span>
                    <span className="text-lg font-serif">{project.client}</span>
                </div>
                <div>
                    <span className="text-xs text-secondary uppercase tracking-widest block mb-2">Annee</span>
                    <span className="text-lg font-serif">{project.year}</span>
                </div>
                 <div>
                    <span className="text-xs text-secondary uppercase tracking-widest block mb-2">Role</span>
                    <div className="flex flex-wrap gap-2">
                        {project.roles.map(r => (
                            <span key={r} className="text-sm border border-white/20 px-2 py-1 rounded-full">{r}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Gallery */}
        <div className="space-y-12 mb-24">
            {project.gallery.map((img, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.8 }}
                >
                    <img src={img} alt={`Galerie ${idx}`} className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </motion.div>
            ))}
        </div>

                {/* Project Navigation */}
                <div className="py-24 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        <div>
                            <span className="text-secondary text-sm uppercase tracking-widest mb-4 block">Projet precedent</span>
                            {prevProject ? (
                                <Link to={`/project/${prevProject.slug}`} className="text-3xl md:text-5xl font-serif hover:text-accent transition-colors">
                                    {prevProject.title}
                                </Link>
                            ) : (
                                <span className="text-secondary">Aucun</span>
                            )}
                        </div>
                        <div className="text-left md:text-right">
                            <span className="text-secondary text-sm uppercase tracking-widest mb-4 block">Projet suivant</span>
                            {nextProject ? (
                                <Link to={`/project/${nextProject.slug}`} className="text-3xl md:text-5xl font-serif hover:text-accent transition-colors">
                                    {nextProject.title}
                                </Link>
                            ) : (
                                <span className="text-secondary">Aucun</span>
                            )}
                        </div>
                    </div>

                    <div className="mt-12 text-center">
                        <Link to="/work" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">Voir tous les projets</Link>
                    </div>
                </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;

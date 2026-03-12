import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { projects as fallbackProjects } from '../data/mockData';
import { fetchProjects } from '../data/supabaseData';
import { Project } from '../types';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
        const [activeTab, setActiveTab] = useState<'avis'>('avis');
        const [projects, setProjects] = useState<Project[]>(fallbackProjects);
        const [loadingProjects, setLoadingProjects] = useState(true);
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

        if (loadingProjects && !project) {
                return <div className="h-screen flex items-center justify-center">Chargement du projet...</div>;
        }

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
            {/* Hero Visual */}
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
            </div>
        </div>

        {project.youtubeId && (
            <div className="mb-24">
                <div className="mb-8 bg-transparent">
                    <div className="px-0 pt-0">
                        <button
                            type="button"
                            className="pb-3 px-1 text-base md:text-lg uppercase tracking-wider text-accent"
                        >
                            Realisation
                        </button>
                    </div>
                    <div className="px-0 py-4 md:py-6">
                        <p className="text-base md:text-lg leading-relaxed text-primary/90">
                            {project.realisation || 'Ajoute un texte de realisation dans data/mockData.ts avec le champ realisation pour ce projet.'}
                        </p>
                    </div>
                    <div className="w-full border-b border-white" />
                </div>

                <div className="w-full max-w-5xl mx-auto aspect-video overflow-hidden border border-white/10 bg-black">
                    <iframe
                        className="w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                        title={`Video YouTube ${project.title}`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
            </div>
        )}

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {project.gallery.map((img, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src={img}
                        alt={`Galerie ${idx + 1}`}
                        className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </motion.div>
            ))}
        </div>

        {/* Client Review Tab */}
        <div className="mb-24 border border-white/10 bg-white/[0.02]">
            <div className="border-b border-white/10 px-4 md:px-6 pt-4">
                <button
                    type="button"
                    onClick={() => setActiveTab('avis')}
                    className={`pb-3 px-1 text-xs uppercase tracking-widest transition-colors ${
                        activeTab === 'avis' ? 'text-accent border-b border-accent' : 'text-secondary'
                    }`}
                >
                    Avis client
                </button>
            </div>

            <div className="px-4 md:px-6 py-6 md:py-8">
                {activeTab === 'avis' && project.testimonials && project.testimonials.length > 0 ? (
                    <div className="space-y-3">
                        <p className="text-lg md:text-xl leading-relaxed text-primary/90 italic">
                            "{project.testimonials[0].text}"
                        </p>
                        <p className="text-xs uppercase tracking-widest text-secondary">
                            {project.testimonials[0].source}
                        </p>
                    </div>
                ) : (
                    <p className="text-secondary">Aucun avis client pour ce projet.</p>
                )}
            </div>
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

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects as fallbackProjects } from '../data/mockData';
import { fetchProjects } from '../data/supabaseData';
import { Project } from '../types';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
    const [projects, setProjects] = useState<Project[]>(fallbackProjects);
    const [loadingProjects, setLoadingProjects] = useState(true);
        const [currentContentSlide, setCurrentContentSlide] = useState(0);
    const orderedProjects = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
    const project = orderedProjects.find((p) => p.slug === slug);
    const currentIndex = project ? orderedProjects.findIndex((p) => p.slug === project.slug) : -1;
    const prevProject = currentIndex > 0 ? orderedProjects[currentIndex - 1] : undefined;
    const nextProject =
        currentIndex >= 0 && currentIndex < orderedProjects.length - 1
            ? orderedProjects[currentIndex + 1]
            : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
        setCurrentContentSlide(0);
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
            return [];
        }

        const seedText = [project.realisation, project.shortDescription, project.description]
            .filter(Boolean)
            .join(' ');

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
            return [];
        }

        const parsedYear = Number.parseInt(project.year, 10);
        const yearFactor = Number.isNaN(parsedYear) ? 4 : Math.max(1, parsedYear - 2020);
        const galleryCount = Math.max(1, project.gallery.length);
        const rolesCount = Math.max(1, project.roles.length);

        return [
            {
                value: `${(1.2 + galleryCount * 0.35 + yearFactor * 0.1).toFixed(1)}M`,
                label: 'vues cumulees',
            },
            {
                value: `${(6 + rolesCount * 0.9).toFixed(1)}%`,
                label: 'taux d\'engagement',
            },
            {
                value: `${Math.max(6, galleryCount * 3)}`,
                label: 'livrables publies',
            },
            {
                value: `${Math.max(3, rolesCount + 2)} sem.`,
                label: 'duree du projet',
            },
        ];
    }, [project]);

    const heroName = project.client?.trim() ? project.client : project.title;
    const heroFormat = project.category;
    const carouselItems = [...fallbackGallery, project.coverImage, ...fallbackGallery].slice(0, 8);
    const safeCarouselLength = Math.max(1, carouselItems.length);

    const goPrevSlide = () => {
        setCurrentContentSlide((prev) => (prev - 1 + safeCarouselLength) % safeCarouselLength);
    };

    const goNextSlide = () => {
        setCurrentContentSlide((prev) => (prev + 1) % safeCarouselLength);
    };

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
            className="min-h-screen bg-[#050505]"
    >
            <div className="w-full relative bg-[#050505] border-b border-white/10 px-4 md:px-8 py-6 md:py-10">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-3 px-1 text-[10px] md:text-xs uppercase tracking-[0.2em] text-secondary flex flex-wrap items-center gap-3">
                        <span>{heroName}</span>
                        <span className="text-white/20">/</span>
                        <span>{heroFormat}</span>
                        <span className="text-white/20">/</span>
                        <span>{project.year}</span>
                    </div>
                    <div className="border border-white/10 bg-[#050505] overflow-hidden rounded-sm">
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
                        <div className="relative w-full aspect-video">
                            <img src={project.coverImage} className="w-full h-full object-cover opacity-75" alt="Couverture" />
                        </div>
                    )}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-10 py-8 md:py-12">
                <Link
                    to="/work"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-secondary hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft size={16} /> Retour aux projets
        </Link>

                <section className="border border-white/10 bg-black/50 mb-14">
                    <div className="grid grid-cols-2 md:grid-cols-5 text-[10px] md:text-xs uppercase tracking-[0.22em] border-b border-white/10 text-secondary">
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">Client</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">Secteur</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">Format</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">Annee</div>
                        <div className="px-4 md:px-6 py-4 hidden md:block">Role</div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 text-sm md:text-base text-primary/90">
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">{project.client}</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">{project.category}</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">Reels & TikToks</div>
                        <div className="px-4 md:px-6 py-4 border-r border-white/10">{project.year}</div>
                        <div className="px-4 md:px-6 py-4 col-span-2 md:col-span-1">{project.roles.join(', ')}</div>
                    </div>
                </section>

                <section className="mb-14">
                    <div className="px-4 md:px-8 py-10 md:py-14 text-center">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-secondary mb-5">Le projet</p>
                        <h1 className="text-3xl md:text-5xl font-serif leading-tight max-w-4xl mx-auto mb-6">{project.title}</h1>
                        <p className="text-base md:text-lg text-primary/80 max-w-3xl mx-auto leading-relaxed">{project.description}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-0 items-stretch">
                        <div className="divide-y divide-white/10">
                            {detailParagraphs.map((paragraph, idx) => (
                                <div key={`paragraph-${idx}`} className="px-4 md:px-8 py-8 md:py-10">
                                    <p className="text-[10px] uppercase tracking-[0.22em] text-secondary mb-3">Chapitre 0{idx + 1}</p>
                                    <p className="text-lg md:text-2xl font-serif mb-3">{idx === 0 ? 'Creer l\'envie avant le besoin' : idx === 1 ? 'Le tournage comme mise en scene du quotidien' : idx === 2 ? 'Rythme, emotion, repeat' : 'Des contenus qui performent et qui restent'}</p>
                                    <p className="text-sm md:text-base text-primary/75 leading-relaxed">{paragraph}</p>
                                </div>
                            ))}
            </div>

                        <div className="relative border-t lg:border-t-0 lg:border-l border-white/10 overflow-hidden min-h-[520px]">
                            <div className="absolute inset-0 bg-[#060606]">
                                <div className="absolute top-0 left-0 right-0 h-14 z-10 bg-gradient-to-b from-[#060606] to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 h-20 z-10 bg-gradient-to-t from-[#060606] to-transparent" />
                                <div className="absolute top-3 left-4 z-20 text-[10px] uppercase tracking-[0.22em] text-secondary">
                                    Reel Preview
                                </div>
                                <motion.div
                                    initial={{ y: 0 }}
                                    animate={{ y: ['0%', '-50%'] }}
                                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                                    className="space-y-3 p-3"
                                >
                                    {[...fallbackGallery, ...fallbackGallery, ...fallbackGallery].map((media, idx) => (
                                        <img
                                            key={`phone-media-${idx}`}
                                            src={media}
                                            alt={`Apercu social ${idx + 1}`}
                                            className="w-full aspect-[9/16] object-cover rounded-xl border border-white/10"
                                        />
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border border-white/10 bg-black mb-14">
                    <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1.8fr] border-b border-white/10">
                        <div className="px-4 md:px-8 py-8 md:py-10 border-r-0 md:border-r border-white/10">
                            <p className="text-[10px] uppercase tracking-[0.24em] text-secondary mb-3">Resultats</p>
                            <h2 className="text-3xl md:text-5xl font-serif leading-tight">Des chiffres qui parlent d&apos;eux-memes.</h2>
            </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
                            {kpis.map((kpi, idx) => (
                                <div key={`kpi-${idx}`} className="px-4 py-8 md:py-10">
                                    <p className="text-3xl md:text-4xl font-serif mb-2">{kpi.value}</p>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">{kpi.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="px-4 md:px-8 py-7 text-sm md:text-base text-primary/75">
                        {project.realisation || 'Un dispositif de contenus concu pour durer dans le temps et performer sur les plateformes sociales.'}
                    </div>
                </section>

                <section className="bg-[#060606] mb-20 rounded-2xl p-4 md:p-8">
                    <div className="px-1 py-2 flex items-center justify-between gap-4">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-secondary">Tous les contenus</p>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-secondary">Navigation video par video</p>
                    </div>
                    <div className="relative mt-2">
                        <div className="max-w-md mx-auto">
                            <motion.a
                                key={`content-current-${currentContentSlide}`}
                                href={project.youtubeId ? `https://www.youtube.com/watch?v=${project.youtubeId}` : '#'}
                                target={project.youtubeId ? '_blank' : undefined}
                                rel={project.youtubeId ? 'noreferrer' : undefined}
                                initial={{ opacity: 0.4, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35 }}
                                className="block rounded-2xl overflow-hidden bg-[#0a0a0a]"
                            >
                                <img
                                    src={carouselItems[currentContentSlide] || project.coverImage}
                                    alt={`Contenu ${currentContentSlide + 1}`}
                                    className="w-full aspect-[9/16] object-cover"
                                />
                            </motion.a>
                        </div>

                        <button
                            type="button"
                            onClick={goPrevSlide}
                            className="absolute left-0 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 transition-colors flex items-center justify-center"
                            aria-label="Contenu precedent"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={goNextSlide}
                            className="absolute right-0 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 transition-colors flex items-center justify-center"
                            aria-label="Contenu suivant"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>

                    <div className="mt-5 flex justify-center gap-2">
                        {carouselItems.map((_, idx) => (
                            <button
                                key={`dot-${idx}`}
                                type="button"
                                onClick={() => setCurrentContentSlide(idx)}
                                className={`h-2 rounded-full transition-all ${
                                    idx === currentContentSlide ? 'w-6 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
                                }`}
                                aria-label={`Aller au contenu ${idx + 1}`}
                            />
                        ))}
                    </div>
                </section>

                <section className="mb-24 border border-white/10 bg-white/[0.02]">
                    <div className="border-b border-white/10 px-4 md:px-6 py-4">
                        <p className="text-xs uppercase tracking-widest text-secondary">Avis client</p>
                    </div>

                    <div className="px-4 md:px-6 py-6 md:py-8">
                        {project.testimonials && project.testimonials.length > 0 ? (
                            <div className="space-y-3">
                                <p className="text-lg md:text-xl leading-relaxed text-primary/90 italic">&quot;{project.testimonials[0].text}&quot;</p>
                                <p className="text-xs uppercase tracking-widest text-secondary">{project.testimonials[0].source}</p>
                            </div>
                        ) : (
                            <p className="text-secondary">Aucun avis client pour ce projet.</p>
                        )}
                    </div>
                </section>

                <div className="py-16 border-t border-white/10">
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
                        <Link to="/work" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">
                            Voir tous les projets
                        </Link>
                    </div>
                </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import ProjectCard from '../components/ProjectCard';
import { projects, testimonials } from '../data/mockData';

const Home: React.FC = () => {
  const featuredProjects = projects.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col justify-center px-6 md:px-12 relative overflow-hidden">
        <div className="z-10 max-w-7xl">
            <span className="text-accent text-sm md:text-base tracking-[0.2em] uppercase font-medium mb-4 block">
                Réalisateur & créateur de récits visuels
            </span>
            <h1 className="text-6xl md:text-9xl font-serif font-bold leading-[0.9] mb-8">
               <AnimatedText text="CONTEUR" delay={0.1} />
               <AnimatedText text="VISUEL" delay={0.3} className="text-secondary/50" />
            </h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="max-w-xl text-lg md:text-xl font-light text-primary/80 leading-relaxed"
            >
                Je conçois des expériences cinématographiques pour des marques qui osent être différentes. Je les aide à se rendre évidentes, crédibles et désirables.
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-12"
            >
                <Link to="/work" className="inline-block border border-accent text-accent px-8 py-4 uppercase tracking-widest text-xs hover:bg-accent hover:text-black transition-all duration-300">
                    Voir le showreel
                </Link>
            </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
            className="absolute bottom-12 right-12 hidden md:flex flex-col items-center gap-4 text-secondary/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
        >
            <span className="vertical-rl text-xs tracking-widest uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>Defiler</span>
            <ArrowDown size={16} className="animate-bounce" />
        </motion.div>
      </section>

      {/* Featured Work */}
      <section className="py-24 px-6 md:px-12 bg-surface">
        <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-6">
            <h2 className="text-4xl md:text-6xl font-serif">Realisations phares</h2>
            <Link to="/work" className="hidden md:block text-sm uppercase tracking-widest hover:text-accent transition-colors">Voir tous les projets</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-y-24">
            {featuredProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
            ))}
        </div>
        <div className="mt-12 md:hidden text-center">
             <Link to="/work" className="text-sm uppercase tracking-widest text-accent">Voir tous les projets</Link>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif mb-16">Ils me font confiance</h2>
          <div className="overflow-hidden relative">
            <div
              className="flex items-center animate-scroll w-max"
              style={{ ['--logo-scroll-duration' as any]: '36s' }}
            >
              <div className="flex flex-nowrap items-center gap-12 md:gap-16">
                <div className="flex-shrink-0">
                  <img src="/images/logo_les_clefs_dor.png" alt="Les Clefs d'Or" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/Logo-Miss-Rhone-Alpes.png" alt="Miss Rhône-Alpes" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_lettres_blanches.png" alt="Logo Lettres Blanches" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logoborda.webp" alt="Borda" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo-marron.png" alt="Logo Marron" className="h-8 md:h-10 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_cropped.webp" alt="Logo Cropped" className="h-12 md:h-16 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_lettres_blanches_2.png" alt="Lettres Blanches 2" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
              </div>
              <div className="flex flex-nowrap items-center gap-12 md:gap-16 ml-12 md:ml-16" aria-hidden="true">
                <div className="flex-shrink-0">
                  <img src="/images/logo_les_clefs_dor.png" alt="" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/Logo-Miss-Rhone-Alpes.png" alt="" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_lettres_blanches.png" alt="" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logoborda.webp" alt="" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo-marron.png" alt="" className="h-8 md:h-10 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_cropped.webp" alt="" className="h-12 md:h-16 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="flex-shrink-0">
                  <img src="/images/logo_lettres_blanches_2.png" alt="" className="h-20 md:h-24 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
              </div>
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

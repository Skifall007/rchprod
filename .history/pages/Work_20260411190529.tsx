import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects as fallbackProjects } from '../data/mockData';
import { fetchProjects } from '../data/supabaseData';
import ProjectCard from '../components/ProjectCard';
import { useSmoothScroll } from '../lib/useSmoothScroll';
import { Project } from '../types';

const Work: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const categories = ['Tous', 'Publicite', 'Clip', 'Documentaire', 'Contenu de marque'];

  useSmoothScroll();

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
      }
    };

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-6 md:px-16 min-h-screen"
    >
      {/* Header Section */}
      <div className="mb-24 md:mb-32">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs uppercase tracking-widest text-accent mb-4 font-light"
          >
            Projets phares
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif font-light mb-6 leading-tight max-w-4xl"
          >
            Selection de projets
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-secondary max-w-2xl leading-relaxed"
          >
            Une collection de projets commerciaux et artistiques qui repoussent les limites du récit visuel. Chaque projet raconte une histoire, chaque image porte une émotion.
          </motion.p>
        </div>

        {/* Filter Bar - Optional but kept for refinement */}
        <div className="flex flex-wrap gap-3 mt-12">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.05 }}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-widest px-4 py-2 border transition-all duration-300 font-light ${
                filter === cat 
                  ? 'border-accent text-accent bg-accent/5' 
                  : 'border-white/10 text-secondary hover:border-white/30'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Projects Grid - Now single column for full-width layout */}
      <motion.div 
        layout
        className="space-y-0"
      >
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24 text-secondary"
        >
          Aucun projet dans cette category.
        </motion.div>
      )}
    </motion.div>
  );
};

export default Work;

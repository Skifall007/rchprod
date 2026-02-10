import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';

const Work: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const categories = ['Tous', 'Publicite', 'Clip', 'Documentaire', 'Contenu de marque'];

  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-6 md:px-12 min-h-screen"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
            <h1 className="text-5xl md:text-7xl font-serif mb-4">Selection de projets</h1>
            <p className="text-secondary max-w-md">Une collection de projets commerciaux et artistiques qui repoussent les limites du recit visuel.</p>
        </div>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mt-8 md:mt-0">
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`text-sm uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${filter === cat ? 'border-accent text-accent' : 'border-white/10 text-secondary hover:border-white/30'}`}
                >
                    {cat}
                </button>
            ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-12 gap-y-24"
      >
        <AnimatePresence>
            {filteredProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
            ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
          <div className="text-center py-24 text-secondary">
              Aucun projet dans cette categorie.
          </div>
      )}
    </motion.div>
  );
};

export default Work;

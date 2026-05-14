import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, Users } from 'lucide-react';
import { projects as fallbackProjects } from '../data/mockData';
import { fetchProjects } from '../data/supabaseData';
import ProjectCard from '../components/ProjectCard';
import { useSmoothScroll } from '../lib/useSmoothScroll';
import { Project } from '../types';

const Work: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(projects.map((project) => project.category)));
    return ['Tous', ...uniqueCategories];
  }, [projects]);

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

  useEffect(() => {
    if (filter !== 'Tous' && !categories.includes(filter)) {
      setFilter('Tous');
    }
  }, [categories, filter]);

  const statItems = [
    { icon: <Sparkles className="w-4 h-4" />, label: 'Projets', value: projects.length },
    { icon: <Users className="w-4 h-4" />, label: 'Clients', value: new Set(projects.map((project) => project.client)).size },
    { icon: <TrendingUp className="w-4 h-4" />, label: 'Categories', value: new Set(projects.map((project) => project.category)).size },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-6 md:px-16 min-h-screen bg-background"
    >
      {/* Header Section */}
      <div className="mb-20 md:mb-24">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs uppercase tracking-[0.2em] text-accent mb-4 font-light"
          >
            Portfolio selection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-6 leading-tight max-w-4xl"
          >
            Projets signature
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-secondary max-w-2xl leading-relaxed"
          >
            Une collection de projets commerciaux et artistiques qui melangent narration, direction photo et impact digital.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-10"
        >
          {statItems.map((item) => (
            <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-secondary text-xs uppercase tracking-[0.16em]">
                {item.icon}
                {item.label}
              </div>
              <span className="text-primary text-lg font-medium">{item.value}</span>
            </div>
          ))}
        </motion.div>

        {/* Filter Bar - Optional but kept for refinement */}
        <div className="flex flex-wrap gap-2 mt-10 rounded-full border border-white/10 bg-white/[0.02] p-2 w-fit">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.05 }}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-[0.16em] px-4 py-2 rounded-full border transition-all duration-300 font-light ${
                filter === cat 
                  ? 'border-accent/50 text-primary bg-accent/20' 
                  : 'border-transparent text-secondary hover:border-white/20 hover:text-primary'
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

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative cursor-pointer"
    >
      <Link to={`/project/${project.slug}`} className="block">
        <div className="relative overflow-hidden aspect-video bg-surface mb-4">
           {/* Image Overlay */}
           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
           
           {/* Zoom Effect */}
           <motion.img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105 grayscale group-hover:grayscale-0"
          />
          
          {/* Hover Reveal Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
             <div className="bg-accent text-background rounded-full p-4 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                <ArrowUpRight size={24} />
             </div>
          </div>
        </div>

        <div className="flex justify-between items-start border-b border-white/10 pb-4 group-hover:border-accent transition-colors duration-500">
            <div>
                <h3 className="text-xl md:text-2xl font-serif font-medium">{project.title}</h3>
                <span className="text-xs text-secondary uppercase tracking-wider mt-1 block">{project.category} — {project.year}</span>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                <span className="text-accent text-sm font-medium">Voir le projet</span>
            </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;

import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-6 md:px-12 min-h-screen"
    >
        <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-24">
                <div className="relative">
                    <motion.div 
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        className="overflow-hidden aspect-[3/4]"
                    >
                        <img src="/images/portrait.png" alt="Portrait" className="w-full h-full object-cover grayscale" />
                    </motion.div>
                </div>
                <div className="flex flex-col justify-center">
                    <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
                        A propos du realisateur
                    </span>
                    <h1 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                        Obsede par la lumiere, le mouvement et les espaces entre les deux.
                    </h1>
                    <div className="space-y-6 text-secondary text-lg font-light leading-relaxed">
                        <p>
                            Je suis un conteur visuel base a Paris, specialise dans la production video commerciale et artistique haut de gamme. Mon approche est simple : le style sert le fond.
                        </p>
                        <p>
                            Avec une formation en photographie d'art, j'apporte un regard de composition singulier aux films. Je ne me contente pas de capter des evenements, je cree des ambiances.
                        </p>
                        <p>
                            Qu'il s'agisse d'un spot de 30 secondes pour une marque de luxe ou d'un court documentaire, je traite chaque plan avec la rigueur d'une production cinema.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/10">
                        <div>
                            <span className="text-3xl md:text-4xl font-serif block text-primary">8+</span>
                            <span className="text-xs text-secondary uppercase tracking-widest">Ans d'exp.</span>
                        </div>
                         <div>
                            <span className="text-3xl md:text-4xl font-serif block text-primary">50+</span>
                            <span className="text-xs text-secondary uppercase tracking-widest">Projets</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mb-24">
                 <h2 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4">Clients</h2>
                 <div className="flex flex-wrap gap-8 md:gap-16 text-secondary text-xl md:text-2xl font-serif opacity-70">
                    <span>Les Clefs d'Or</span>
                    <span>Maison Morgan Kirch</span>
                    <span>Miss France</span>
                    <span>Carnet d'une couturière</span>
                    <span>Tatiane de Freitas</span>
                    <span>MARCAPAR</span>
                 </div>
            </div>
        </div>
    </motion.div>
  );
};

export default About;

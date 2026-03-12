  import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
  import { services as fallbackServices } from '../data/mockData';
  import { fetchServices } from '../data/supabaseData';
  import { Service } from '../types';

const Services: React.FC = () => {
    const [services, setServices] = useState<Service[]>(fallbackServices);

    useEffect(() => {
      let isMounted = true;

      const loadServices = async () => {
        try {
          const data = await fetchServices();
          if (isMounted && data.length > 0) {
            setServices(data);
          }
        } catch (error) {
          console.warn('Falling back to local services data:', error);
        }
      };

      loadServices();

      return () => {
        isMounted = false;
      };
    }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full pt-24"
    >
      {/* Hero Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-accent text-sm tracking-widest uppercase">Ce que je fais</span>
          <h1 className="text-5xl md:text-8xl font-serif mt-4 mb-6">Expertise</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Une approche complète de la réalisation, du concept à la livraison finale.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="border border-white/10 p-8 hover:border-accent/50 transition-colors duration-300 group"
              >
                <span className="text-4xl font-serif text-white/10 group-hover:text-accent transition-colors duration-300">0{index + 1}</span>
                <h3 className="text-2xl font-serif mt-4 mb-4">{service.title}</h3>
                <p className="text-secondary text-sm leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.deliverables.map(item => (
                    <li key={item} className="text-xs uppercase tracking-wider text-accent">• {item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section (Scroll Driven) */}
      <section className="py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <span className="text-accent text-sm tracking-widest uppercase">Processus</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">De l'idee a la livraison</h2>
          </div>
          
          <div className="relative border-l border-white/10 ml-4 md:ml-0 pl-8 md:pl-16 space-y-16">
            {[
              { title: 'Decouverte & brief', desc: "Comprendre la vision, l'audience et les objectifs." },
              { title: 'Pre-production', desc: 'Storyboard, reperages, casting et logistique.' },
              { title: 'Production', desc: 'Tournage avec du materiel cinema haut de gamme et une equipe dediee.' },
              { title: 'Post-production', desc: 'Montage, etalonnage, design sonore et mastering final.' }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative"
              >
                <span className="absolute -left-[41px] md:-left-[73px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background" />
                <h3 className="text-2xl font-serif mb-2">{step.title}</h3>
                <p className="text-secondary max-w-md">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;

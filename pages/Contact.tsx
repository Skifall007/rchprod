import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(true);
        setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  const copyEmail = () => {
      navigator.clipboard.writeText('contact@comeroche-videaste.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          >
            <div className="flex flex-col items-center px-6">
              <motion.div
                className="text-4xl md:text-7xl font-serif font-bold text-accent text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                Vous avez une idée en tête ?
              </motion.div>
              <motion.div 
                className="w-0 h-[1px] bg-accent mt-4"
                animate={{ width: "200px" }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-32 px-6 md:px-12 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24"
      >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-serif mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          Parlons
        </motion.h1>
        <motion.p 
          className="text-xl text-secondary font-light mb-12 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        >
            Un projet en tete ? Vous cherchez un realisateur qui comprend votre vision ? Envoyez-moi un brief.
        </motion.p>

        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
        >
            <div>
                <span className="text-xs text-secondary uppercase tracking-widest block mb-2">Contact direct</span>
                <div 
                    onClick={copyEmail}
                    className="flex items-center gap-4 text-2xl md:text-3xl font-serif cursor-pointer hover:text-accent transition-colors group"
                >
                    contact@comeroche-videaste.com 
                    <span className="text-sm p-2 border border-white/20 rounded-full group-hover:border-accent group-hover:bg-accent group-hover:text-black transition-all">
                        {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                    </span>
                </div>
            </div>
        </motion.div>
      </motion.div>

      <motion.div 
        className="bg-surface p-8 md:p-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
      >
        {isSent ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-black">
                    <Check size={32} />
                </div>
                <h3 className="text-2xl font-serif">Message recu</h3>
                <p className="text-secondary">Je reviens vers vous sous 48 heures.</p>
                <button onClick={() => setIsSent(false)} className="text-sm border-b border-white/30 pb-1 mt-4 hover:text-accent">Envoyer un autre</button>
            </div>
        ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <label className="block text-xs uppercase tracking-widest text-secondary mb-2">Nom</label>
                    <input 
                        required
                        type="text" 
                        value={formState.name}
                        onChange={e => setFormState({...formState, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-accent transition-colors"
                        placeholder="Votre nom"
                    />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-widest text-secondary mb-2">Email</label>
                    <input 
                        required
                        type="email" 
                        value={formState.email}
                        onChange={e => setFormState({...formState, email: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-accent transition-colors"
                        placeholder="votre@email.com"
                    />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-widest text-secondary mb-2">Details du projet</label>
                    <textarea 
                        required
                        rows={4}
                        value={formState.message}
                        onChange={e => setFormState({...formState, message: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:outline-none focus:border-accent transition-colors resize-none"
                        placeholder="Parlez-moi de votre projet..."
                    />
                </div>
                <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-white text-black py-4 uppercase tracking-widest font-bold hover:bg-accent transition-colors duration-300 disabled:opacity-50"
                >
                    {isSubmitting ? 'Envoi...' : 'Envoyer le message'}
                </button>
            </form>
        )}
      </motion.div>
    </motion.div>
    </>
  );
};

export default Contact;

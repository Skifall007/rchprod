import React from 'react';
import { motion } from 'framer-motion';

const Loader: React.FC = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          className="text-6xl md:text-9xl font-serif font-bold text-accent mix-blend-difference"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Côme Roche
        </motion.div>
        <motion.div 
            className="w-0 h-[1px] bg-accent mt-4"
            animate={{ width: "200px" }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

export default Loader;

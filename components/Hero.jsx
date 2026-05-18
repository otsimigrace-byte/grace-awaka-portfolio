'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 10,
        y: (e.clientY / window.innerHeight) * 10,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-5 bg-burgundy"
          style={{ x: mousePosition.x, y: mousePosition.y }}
          transition={{ type: 'spring', stiffness: 20, damping: 15 }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-5 dark:opacity-3 bg-muted-olive"
          style={{ x: -mousePosition.x, y: -mousePosition.y }}
          transition={{ type: 'spring', stiffness: 20, damping: 15 }}
        />
      </div>

      <motion.div
        className="max-w-5xl mx-auto px-6 lg:px-8 text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-8 opacity-80"
        >
          Creative Strategist & Brand Designer
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight"
        >
          Grace Awaka Otsimi
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg lg:text-xl font-sans text-soft-black/70 dark:text-off-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Crafting thoughtful brand strategies and visual identities that resonate with purpose. Specializing in packaging design, brand architecture, and integrated marketing communications.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-soft-black dark:bg-off-white text-off-white dark:text-soft-black font-sans font-semibold text-sm tracking-wide uppercase hover:shadow-lg transition-all"
          >
            View Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 border-2 border-soft-black dark:border-off-white text-soft-black dark:text-off-white font-sans font-semibold text-sm tracking-wide uppercase hover:bg-soft-black/5 dark:hover:bg-off-white/5 transition-all"
          >
            Let's Talk
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-16 flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-5 h-5 text-muted-olive dark:text-warm-beige" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

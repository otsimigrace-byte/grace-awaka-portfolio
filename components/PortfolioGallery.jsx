'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, categories } from '@/data/projects';
import Image from 'next/image';

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="relative py-32 bg-off-white/50 dark:bg-soft-black/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Portfolio</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-8">Selected Work</h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-sm font-sans font-semibold tracking-wide uppercase transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-soft-black dark:bg-off-white text-off-white dark:text-soft-black'
                  : 'bg-off-white dark:bg-soft-black/50 text-soft-black dark:text-off-white border border-soft-black/20 dark:border-off-white/20 hover:border-burgundy dark:hover:border-warm-beige'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <div className="bg-off-white dark:bg-soft-black/50 border border-soft-black/10 dark:border-off-white/10 overflow-hidden group hover:border-burgundy dark:hover:border-warm-beige transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-64 bg-gradient-to-br from-burgundy/20 to-muted-olive/20 dark:from-warm-beige/10 dark:to-muted-olive/10 overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-4xl mb-2">🎨</p>
                          <p className="text-sm text-soft-black/40 dark:text-off-white/40">Gallery Available</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-2">{project.type}</p>
                    <h3 className="text-2xl font-serif font-bold mb-3">{project.title}</h3>
                    
                    <p className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans mb-4 leading-relaxed">
                      {project.problem}
                    </p>

                    <div className="space-y-3 mb-6 text-xs">
                      <div>
                        <p className="text-muted-olive dark:text-warm-beige font-semibold mb-1">Solution</p>
                        <p className="text-soft-black/60 dark:text-off-white/60 font-sans">{project.solution}</p>
                      </div>
                      <div>
                        <p className="text-muted-olive dark:text-warm-beige font-semibold mb-1">Achievement</p>
                        <p className="text-soft-black/60 dark:text-off-white/60 font-sans">{project.achievement}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs bg-soft-black/5 dark:bg-off-white/5 text-soft-black dark:text-off-white px-3 py-1 font-sans"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-soft-black/10 dark:border-off-white/10">
                      <span className="text-xs text-soft-black/50 dark:text-off-white/50 font-sans">{project.year}</span>
                      <span className="text-xs font-sans text-soft-black/50 dark:text-off-white/50">{project.client}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

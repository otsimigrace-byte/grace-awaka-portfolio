'use client';

import { motion } from 'framer-motion';
import { about } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">About</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold">Strategic Design, Authentic Brand Voices</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg lg:text-xl leading-relaxed text-soft-black/80 dark:text-off-white/80 font-sans">{about.bio}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="border-t border-soft-black/20 dark:border-off-white/20 pt-6">
              <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Philosophy</p>
              <p className="text-base lg:text-lg font-sans text-soft-black/70 dark:text-off-white/70">{about.philosophy}</p>
            </div>

            <div className="border-t border-soft-black/20 dark:border-off-white/20 pt-6">
              <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">What Makes Me Different</p>
              <p className="text-base lg:text-lg font-sans text-soft-black/70 dark:text-off-white/70">{about.whatMakesMeDifferent}</p>
            </div>

            <div className="border-t border-soft-black/20 dark:border-off-white/20 pt-6">
              <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Location</p>
              <p className="text-base lg:text-lg font-sans text-soft-black/70 dark:text-off-white/70">{about.location} • Available for global remote work</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

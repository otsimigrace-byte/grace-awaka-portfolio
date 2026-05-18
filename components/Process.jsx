'use client';

import { motion } from 'framer-motion';
import { processSteps } from '@/data/content';

export default function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">How I Work</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold">My Creative Process</h2>
        </motion.div>

        <div className="space-y-16">
          {processSteps.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-start pb-16 border-b border-soft-black/10 dark:border-off-white/10 last:border-b-0 last:pb-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="lg:col-span-1">
                <div className="mb-4">
                  <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-2">Phase {phase.phase}</p>
                  <h3 className="text-3xl lg:text-4xl font-serif font-bold">{phase.title}</h3>
                  <p className="text-sm text-burgundy dark:text-warm-beige mt-2 font-sans">{phase.timeline}</p>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-8">
                {phase.activities && (
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">What Happens</p>
                    <ul className="space-y-2">
                      {phase.activities.map((activity, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-burgundy mt-1 font-bold">•</span>
                          <span className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {phase.deliverables && (
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Deliverables</p>
                    <ul className="space-y-2">
                      {phase.deliverables.map((deliverable, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-muted-olive mt-1 font-bold">✓</span>
                          <span className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20 pt-12 border-t border-soft-black/10 dark:border-off-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">My Methodology</p>
          <p className="text-lg leading-relaxed text-soft-black/80 dark:text-off-white/80 max-w-3xl font-sans">
            I believe great design should do more than look good—it should work. My process combines consumer insight, brand strategy, and premium visual execution to create designs that feel relevant, commercially effective, and memorable. Every phase builds on the previous, ensuring strategic alignment and exceptional outcomes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

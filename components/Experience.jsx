'use client';

import { motion } from 'framer-motion';
import { experience } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 bg-off-white/50 dark:bg-soft-black/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Experience</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold">Work History</h2>
        </motion.div>

        <div className="space-y-12">
          {experience.map((job, index) => (
            <motion.div
              key={job.id}
              className="relative pl-8 lg:pl-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 lg:left-1/2 transform lg:-translate-x-1/2 w-4 h-4 bg-burgundy rounded-full border-4 border-off-white dark:border-soft-black -ml-2 lg:ml-0"></div>

              {/* Content */}
              <div className="lg:w-1/2 lg:mr-auto lg:pr-16 pb-12 border-b border-soft-black/10 dark:border-off-white/10 last:border-b-0">
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between mb-4 gap-2 lg:gap-4">
                  <h3 className="text-2xl lg:text-3xl font-serif font-bold">{job.title}</h3>
                  <span className="text-sm text-burgundy dark:text-warm-beige font-sans font-semibold">{job.duration}</span>
                </div>

                <p className="text-sm text-muted-olive dark:text-warm-beige font-sans tracking-wide mb-2">{job.company}</p>
                <p className="text-xs text-soft-black/50 dark:text-off-white/50 font-sans mb-6">{job.startDate} – {job.endDate}</p>

                <p className="text-base text-soft-black/70 dark:text-off-white/70 font-sans leading-relaxed mb-6">{job.description}</p>

                {job.keyResponsibilities && (
                  <div className="mb-6">
                    <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige font-semibold mb-3">Key Responsibilities</p>
                    <ul className="space-y-2">
                      {job.keyResponsibilities.slice(0, 4).map((responsibility, i) => (
                        responsibility && (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-burgundy mt-1">•</span>
                            <span className="text-sm text-soft-black/60 dark:text-off-white/60 font-sans">{responsibility}</span>
                          </li>
                        )
                      ))}
                    </ul>
                  </div>
                )}

                {job.achievements && (
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige font-semibold mb-3">Achievements</p>
                    <ul className="space-y-2">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-muted-olive mt-1">✓</span>
                          <span className="text-sm text-soft-black/60 dark:text-off-white/60 font-sans">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

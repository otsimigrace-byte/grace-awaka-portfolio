'use client';

import { motion } from 'framer-motion';
import { services } from '@/data/content';

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="relative py-32 bg-off-white/50 dark:bg-soft-black/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Services</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-6">What I Offer</h2>
          <p className="text-lg text-soft-black/70 dark:text-off-white/70 max-w-2xl">Complete creative solutions spanning strategy, design, and execution across multiple disciplines.</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="group bg-off-white dark:bg-soft-black/50 backdrop-blur-sm border border-soft-black/10 dark:border-off-white/10 p-8 hover:border-burgundy dark:hover:border-warm-beige transition-all duration-300 hover:shadow-lg"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-sm text-soft-black/70 dark:text-off-white/70 mb-6 font-sans leading-relaxed">{service.description}</p>
              <div className="space-y-2">
                {service.deliverables.map((deliverable, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-burgundy font-bold mt-1">→</span>
                    <span className="text-xs text-soft-black/60 dark:text-off-white/60 font-sans">{deliverable}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-20 pt-16 border-t border-soft-black/10 dark:border-off-white/10 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-2">Pricing Model</p>
            <p className="text-sm font-sans text-soft-black/70 dark:text-off-white/70">Flexible engagement: project-based, hourly, or retainer arrangements tailored to your needs.</p>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-2">Availability</p>
            <p className="text-sm font-sans text-soft-black/70 dark:text-off-white/70">Open to new projects. Available for global remote work with flexible timelines and engagement models.</p>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-2">Collaboration</p>
            <p className="text-sm font-sans text-soft-black/70 dark:text-off-white/70">I work seamlessly with internal teams, agencies, and stakeholders to ensure alignment and exceptional outcomes.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

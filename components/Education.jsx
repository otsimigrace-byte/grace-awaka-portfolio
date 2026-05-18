'use client';

import { motion } from 'framer-motion';
import { education, skills } from '@/data/education';

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="education" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Education & Skills</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-8">Learning & Expertise</h2>
        </motion.div>

        {/* Education */}
        <div className="mb-20 pb-16 border-b border-soft-black/10 dark:border-off-white/10">
          <h3 className="text-3xl font-serif font-bold mb-12">Qualifications</h3>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                className="bg-off-white dark:bg-soft-black/50 border border-soft-black/10 dark:border-off-white/10 p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-4 mb-4">
                  <h4 className="text-xl font-serif font-bold">{edu.title}</h4>
                  <span className={`text-xs font-sans px-3 py-1 rounded ${
                    edu.status === 'Completed'
                      ? 'bg-muted-olive/20 text-muted-olive dark:bg-warm-beige/20 dark:text-warm-beige'
                      : 'bg-burgundy/20 text-burgundy dark:bg-warm-beige/20 dark:text-warm-beige'
                  }`}>
                    {edu.status}
                  </span>
                </div>
                
                <p className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans mb-3">{edu.institution} • {edu.year}</p>
                <p className="text-sm text-soft-black/60 dark:text-off-white/60 font-sans mb-4">{edu.description}</p>

                <div className="flex flex-wrap gap-2">
                  {edu.focus.map((item, i) => (
                    <span key={i} className="text-xs bg-soft-black/5 dark:bg-off-white/5 px-3 py-1 text-soft-black dark:text-off-white font-sans">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-3xl font-serif font-bold mb-12">Skills & Expertise</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {skills.expertise.map((skillGroup, groupIndex) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-serif font-bold mb-6 text-soft-black dark:text-off-white">{skillGroup.category}</h4>
                
                <motion.div
                  className="space-y-3"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {skillGroup.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.skill}
                      className="flex items-center justify-between p-3 bg-off-white dark:bg-soft-black/50 border border-soft-black/5 dark:border-off-white/5 hover:border-burgundy dark:hover:border-warm-beige transition-colors"
                      variants={itemVariants}
                    >
                      <span className="text-sm font-sans text-soft-black dark:text-off-white">{item.skill}</span>
                      <span className="text-xs font-semibold text-muted-olive dark:text-warm-beige px-3 py-1 bg-muted-olive/10 dark:bg-warm-beige/10 rounded">
                        {item.level}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Languages */}
          <motion.div
            className="mt-12 pt-12 border-t border-soft-black/10 dark:border-off-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-bold mb-6">Languages</h4>
            <div className="flex flex-wrap gap-6">
              {skills.languages.map((lang, i) => (
                <div key={i} className="text-sm">
                  <p className="font-sans text-soft-black dark:text-off-white">{lang.language}</p>
                  <p className="text-xs text-soft-black/50 dark:text-off-white/50">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

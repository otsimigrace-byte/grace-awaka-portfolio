'use client';

import { motion } from 'framer-motion';

export default function DigitalServices() {
  const digitalServices = [
    {
      title: 'Responsive Web Design',
      description: 'User-centered websites that are beautiful, functional, and strategically aligned with business goals. From concept to deployment.',
      features: ['Mobile-first design', 'Performance optimization', 'Accessibility standards', 'SEO foundation'],
    },
    {
      title: 'Digital Brand Systems',
      description: 'Comprehensive design systems and guidelines for digital products and platforms. Ensuring consistency and scalability.',
      features: ['Component libraries', 'Design tokens', 'Brand guidelines', 'Implementation support'],
    },
    {
      title: 'Social Media Design',
      description: 'Platform-optimized visual content and strategy. From content calendars to creative execution across all channels.',
      features: ['Content creation', 'Platform strategy', 'Visual guidelines', 'Community management'],
    },
    {
      title: 'E-commerce Solutions',
      description: 'Strategic design for online retail environments. Product visualization, user experience, and conversion optimization.',
      features: ['Product design', 'User journey mapping', 'Conversion optimization', 'Payment experience'],
    },
  ];

  return (
    <section id="digital" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Digital Expertise</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold">Digital Services</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {digitalServices.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-off-white dark:bg-soft-black/50 border border-soft-black/10 dark:border-off-white/10 p-12 hover:border-burgundy dark:hover:border-warm-beige transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-2xl lg:text-3xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-base text-soft-black/70 dark:text-off-white/70 font-sans mb-8 leading-relaxed">{service.description}</p>
              
              <div className="space-y-3">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-burgundy rounded-full"></span>
                    <span className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans">{feature}</span>
                  </div>
                ))}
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
          <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Why Digital Design Matters</p>
          <p className="text-lg leading-relaxed text-soft-black/80 dark:text-off-white/80 max-w-3xl font-sans">
            In today's landscape, digital presence is critical. I design digital experiences that align with your brand voice, engage your audience, and drive measurable business results. Every pixel serves a purpose—aesthetics and strategy working in harmony.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

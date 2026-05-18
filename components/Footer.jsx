'use client';

import { motion } from 'framer-motion';
import { contact } from '@/data/content';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { label: 'Instagram', url: contact.instagram, icon: '📷' },
    { label: 'LinkedIn', url: contact.linkedin, icon: '💼' },
    { label: 'Behance', url: contact.behance, icon: '🎨' },
  ];

  return (
    <footer className="relative bg-soft-black dark:bg-soft-black text-off-white border-t border-off-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-off-white/10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <a href="#hero" className="text-2xl font-serif font-bold mb-4 inline-block hover:text-warm-beige transition-colors">
              Grace Awaka
            </a>
            <p className="text-sm text-off-white/70 font-sans">Creative Strategist & Brand Designer</p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xs tracking-widest uppercase text-warm-beige mb-6 font-semibold">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.slice(0, 3).map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-off-white/70 hover:text-warm-beige transition-colors font-sans">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xs tracking-widest uppercase text-warm-beige mb-6 font-semibold">More</h4>
            <ul className="space-y-3">
              {navLinks.slice(3).map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-off-white/70 hover:text-warm-beige transition-colors font-sans">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xs tracking-widest uppercase text-warm-beige mb-6 font-semibold">Social</h4>
            <ul className="space-y-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-off-white/70 hover:text-warm-beige transition-colors font-sans flex items-center gap-2"
                  >
                    <span>{social.icon}</span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-off-white/50 font-sans">
            © {currentYear} Grace Awaka. All rights reserved. Based in Nairobi, Kenya.
          </p>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${contact.email}`}
              className="text-xs text-off-white/70 hover:text-warm-beige transition-colors font-sans"
            >
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="text-xs text-off-white/70 hover:text-warm-beige transition-colors font-sans"
            >
              {contact.phone}
            </a>
          </div>

          <a
            href="#hero"
            className="text-xs tracking-widest uppercase text-off-white/70 hover:text-warm-beige transition-colors font-semibold"
          >
            Back to Top ↑
          </a>
        </motion.div>
      </div>
    </footer>
  );
}

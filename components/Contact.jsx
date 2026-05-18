'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { contact } from '@/data/content';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send to email
      const response = await fetch('mailto:' + contact.email + '?subject=' + formState.subject + '&body=' + formState.message);
      
      // Alternative: Use a simple approach with local storage for now
      setSubmitStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'Instagram', url: contact.instagram, icon: '📷' },
    { name: 'LinkedIn', url: contact.linkedin, icon: '💼' },
    { name: 'Behance', url: contact.behance, icon: '🎨' },
  ];

  return (
    <section id="contact" className="relative py-32 bg-off-white/50 dark:bg-soft-black/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs lg:text-sm tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-4">Get In Touch</p>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-8">Let's Work Together</h2>
          <p className="text-lg text-soft-black/70 dark:text-off-white/70 max-w-2xl font-sans">
            Ready to discuss your next project? I'm available for new engagements. Reach out with details about your brief and vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Name</label>
              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full bg-off-white dark:bg-soft-black/50 border border-soft-black/20 dark:border-off-white/20 px-6 py-4 text-sm font-sans focus:outline-none focus:border-burgundy dark:focus:border-warm-beige transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Email</label>
              <input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full bg-off-white dark:bg-soft-black/50 border border-soft-black/20 dark:border-off-white/20 px-6 py-4 text-sm font-sans focus:outline-none focus:border-burgundy dark:focus:border-warm-beige transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Subject</label>
              <input
                type="text"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                required
                className="w-full bg-off-white dark:bg-soft-black/50 border border-soft-black/20 dark:border-off-white/20 px-6 py-4 text-sm font-sans focus:outline-none focus:border-burgundy dark:focus:border-warm-beige transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Message</label>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                rows={6}
                className="w-full bg-off-white dark:bg-soft-black/50 border border-soft-black/20 dark:border-off-white/20 px-6 py-4 text-sm font-sans focus:outline-none focus:border-burgundy dark:focus:border-warm-beige transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-soft-black dark:bg-off-white text-off-white dark:text-soft-black px-8 py-4 font-sans font-semibold text-sm tracking-wide uppercase hover:shadow-lg transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>

            {submitStatus === 'success' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-muted-olive dark:text-warm-beige font-sans"
              >
                ✓ Thank you! I'll be in touch soon.
              </motion.p>
            )}

            {submitStatus === 'error' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-burgundy dark:text-warm-beige font-sans"
              >
                Something went wrong. Please try again.
              </motion.p>
            )}
          </motion.form>

          {/* Contact Info & Social */}
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Email</p>
              <a
                href={`mailto:${contact.email}`}
                className="text-2xl font-serif font-bold hover:text-burgundy dark:hover:text-warm-beige transition-colors"
              >
                {contact.email}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Phone</p>
              <a
                href={`tel:${contact.phone}`}
                className="text-2xl font-serif font-bold hover:text-burgundy dark:hover:text-warm-beige transition-colors"
              >
                {contact.phone}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Location</p>
              <p className="text-lg text-soft-black/70 dark:text-off-white/70 font-sans">{contact.location}</p>
            </div>

            <div className="pt-8 border-t border-soft-black/20 dark:border-off-white/20">
              <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-6">Follow</p>
              <div className="flex gap-6">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-soft-black dark:text-off-white hover:text-burgundy dark:hover:text-warm-beige transition-colors"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-2xl">{social.icon}</span>
                    <span className="text-sm font-sans tracking-wide">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-soft-black/20 dark:border-off-white/20">
              <p className="text-xs tracking-widest uppercase text-muted-olive dark:text-warm-beige mb-3">Availability</p>
              <p className="text-sm text-soft-black/70 dark:text-off-white/70 font-sans leading-relaxed">{contact.availability}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

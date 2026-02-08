import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Linkedin, Github, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'omtripathi177@gmail.com',
      href: 'mailto:omtripathi177@gmail.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/omtripathi',
      href: 'https://linkedin.com/in/omtripathi',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/omtripathi',
      href: 'https://github.com/omtripathi',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 6388142727',
      href: 'tel:+916388142727',
    },
  ];

  return (
    <section id="contact" className="relative py-32" ref={ref}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Contact
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Let's Build Something
              <br />
              <span className="text-gradient">Remarkable</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Open to opportunities, collaborations, and interesting conversations about 
              technology and engineering.
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-2 text-muted-foreground mb-12"
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span>Ghaziabad, Uttar Pradesh, India</span>
          </motion.div>

          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group flex items-center gap-4 p-5 rounded-xl bg-card/30 border border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <link.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-xs text-muted-foreground mb-0.5">{link.label}</p>
                  <p className="text-sm font-medium text-foreground truncate">{link.value}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16"
          >
            <a
              href="mailto:omtripathi177@gmail.com"
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-display font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 glow"
            >
              Get In Touch
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

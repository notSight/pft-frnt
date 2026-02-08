import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Database, Cpu } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const pillars = [
    {
      icon: Database,
      title: 'Scalable Architecture',
      description: 'Building systems designed to handle growth',
    },
    {
      icon: Shield,
      title: 'Security-First',
      description: 'JWT auth, secure APIs, data protection',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: '25%+ response time improvements',
    },
    {
      icon: Cpu,
      title: 'AI Integration',
      description: 'LLMs, RAG systems, intelligent agents',
    },
  ];

  return (
    <section id="about" className="relative py-32" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              Engineering mindset,
              <br />
              <span className="text-muted-foreground">production-grade results.</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Full-Stack Engineer specializing in the{' '}
                <span className="text-foreground font-medium">MERN stack</span>. 
                I build scalable web applications, secure RESTful APIs, and 
                high-performance backend systems.
              </p>
              <p>
                My approach: understand the problem deeply, architect for scale, 
                and deliver clean, production-ready code. Whether it's optimizing 
                database schemas or integrating AI capabilities, I focus on 
                solutions that perform under real-world conditions.
              </p>
              <p>
                Currently exploring the intersection of{' '}
                <span className="text-foreground font-medium">AI agents</span> and 
                full-stack development—building systems where LLMs handle complex 
                task decomposition and automated workflows.
              </p>
            </div>
          </motion.div>

          {/* Right column - Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-2 gap-6"
          >
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

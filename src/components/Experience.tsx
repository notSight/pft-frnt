import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Calendar, TrendingUp } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experience = {
    title: 'Full Stack Developer',
    company: 'BM Digital Utilization',
    period: 'July 2025 – October 2025',
    highlights: [
      {
        metric: '15+',
        label: 'Reusable Components',
        description: 'React components and backend services built for internal dashboard',
      },
      {
        metric: '25%',
        label: 'Faster API Response',
        description: 'Optimized data models and endpoints for better performance',
      },
      {
        metric: 'Real-time',
        label: 'Data Operations',
        description: 'RESTful APIs with Node.js, Express, and MongoDB',
      },
    ],
    responsibilities: [
      'Developed and maintained reusable React components and backend services for an internal dashboard used by multiple cross-functional teams',
      'Built and integrated RESTful APIs with Node.js, Express, and MongoDB to support real-time data operations and scalable application features',
      'Designed optimized data models and API endpoints, improving system performance and reducing average API response time by 25%',
    ],
  };

  return (
    <section id="experience" className="relative py-32" ref={ref}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Experience
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            Professional Journey
          </h2>
        </motion.div>

        {/* Experience card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" />

          <div className="md:pl-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-5 h-5 rounded-full border-2 border-primary bg-background hidden md:block" />
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                    {experience.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    {experience.company}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    {experience.period}
                  </span>
                </div>
              </div>
            </div>

            {/* Metrics grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {experience.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="font-display text-2xl font-bold text-gradient">
                      {highlight.metric}
                    </span>
                  </div>
                  <p className="font-medium text-foreground mb-1">{highlight.label}</p>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Responsibilities */}
            <div className="space-y-4">
              {experience.responsibilities.map((responsibility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <p className="text-muted-foreground leading-relaxed">{responsibility}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

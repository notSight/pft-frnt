import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Users } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const certifications = [
    {
      title: 'Introduction to Retrieval Augmented Generation (RAG)',
      issuer: 'Adobe Learning Manager',
      date: 'Jan 2026',
    },
    {
      title: 'Fundamentals of Machine Learning with scikit-learn',
      issuer: 'Infosys Springboard',
      date: 'Jun 2025',
    },
  ];

  return (
    <section id="education" className="relative py-32" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-bold">Education</h2>
            </div>
            
            <div className="p-6 rounded-2xl bg-card/30 border border-border/50">
              <h3 className="font-display font-semibold text-foreground mb-1">
                B.Tech in Computer Science Engineering
              </h3>
              <p className="text-muted-foreground mb-2">
                Ajay Kumar Garg Engineering College
              </p>
              <p className="text-sm text-primary font-medium">Expected 2026</p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-bold">Certifications</h2>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="p-5 rounded-xl bg-card/30 border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <h3 className="font-medium text-foreground text-sm mb-1 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {cert.issuer} • {cert.date}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-bold">Leadership</h2>
            </div>
            
            <div className="p-6 rounded-2xl bg-card/30 border border-border/50">
              <h3 className="font-display font-semibold text-foreground mb-1">
                Head Coordinator
              </h3>
              <p className="text-primary text-sm font-medium mb-3">
                Euphony - Music Society
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Led event planning, team coordination, and inter-college performances. 
                Managed operations for a 30+ member society and drove successful 
                execution of multiple campus and external events.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Layers, Zap, Bot, FileText } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'App Builder Agent',
      icon: Bot,
      description:
        'AI-powered agent that transforms natural language prompts into structured application plans using LangGraph workflows. Reduces manual planning by 70%+.',
      impact: 'Automated task decomposition, system design, and workflow execution',
      tech: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'Pydantic'],
      featured: true,
    },
    {
      title: 'SnapCuts',
      icon: Zap,
      description:
        'Full-stack web platform delivering real-time, location-based queue data for nearby barber shops within a 5 km radius.',
      impact: '40%+ improvement in API reliability and data consistency',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      featured: true,
    },
    {
      title: 'PDF Chatbot',
      icon: FileText,
      description:
        'Full-stack AI system enabling users to upload PDFs and perform semantic search and contextual querying with JWT authentication.',
      impact: 'Multi-user sessions with persistent chat history',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT'],
      featured: false,
    },
  ];

  return (
    <section id="projects" className="relative py-32" ref={ref}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Projects
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Selected Work
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Production-grade applications built with scalability, security, and performance in mind.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              className={`group relative p-8 md:p-10 rounded-3xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift ${
                project.featured ? 'md:p-12' : ''
              }`}
            >
              {/* Featured badge */}
              {project.featured && (
                <div className="absolute top-6 right-6 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                  Featured
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Impact highlight */}
                  <div className="flex items-center gap-2 mb-6 p-3 rounded-lg bg-primary/5 border border-primary/10 w-fit">
                    <Layers className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      {project.impact}
                    </span>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-medium bg-muted/50 text-muted-foreground rounded-md border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 md:self-start">
                  <a
                    href="#"
                    className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
                    aria-label="View on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
                    aria-label="View live demo"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

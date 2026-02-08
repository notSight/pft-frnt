import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedGridProps {
  className?: string;
}

const AnimatedGrid = ({ className = '' }: AnimatedGridProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Calculate parallax offset based on mouse position
  const offsetX = (mousePosition.x - 0.5) * 30;
  const offsetY = (mousePosition.y - 0.5) * 30;

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
      
      {/* Radial glow following cursor */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full z-5"
        style={{
          background: 'radial-gradient(circle, hsl(180 100% 50% / 0.08) 0%, transparent 70%)',
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Animated grid container with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          transform: `translate(${offsetX}px, ${offsetY}px)`,
        }}
        animate={{
          transform: `translate(${offsetX}px, ${offsetY}px)`,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 300 }}
      >
        {/* Vertical lines */}
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid-pattern"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              {/* Vertical line */}
              <line
                x1="80"
                y1="0"
                x2="80"
                y2="80"
                stroke="hsl(180 100% 50% / 0.04)"
                strokeWidth="1"
              />
              {/* Horizontal line */}
              <line
                x1="0"
                y1="80"
                x2="80"
                y2="80"
                stroke="hsl(180 100% 50% / 0.04)"
                strokeWidth="1"
              />
            </pattern>
            
            {/* Gradient mask for fading edges */}
            <radialGradient id="grid-fade" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            
            <mask id="grid-mask">
              <rect width="100%" height="100%" fill="url(#grid-fade)" />
            </mask>
          </defs>
          
          <rect
            width="100%"
            height="100%"
            fill="url(#grid-pattern)"
            mask="url(#grid-mask)"
          />
        </svg>

        {/* Floating accent dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Subtle vignette */}
      <div 
        className="absolute inset-0 z-20"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, hsl(240 10% 4% / 0.4) 100%)',
        }}
      />
    </div>
  );
};

export default AnimatedGrid;

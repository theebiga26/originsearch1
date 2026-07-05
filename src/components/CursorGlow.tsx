import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CursorGlow: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);
  
  // Motion values for smooth cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out coordinate tracking using spring physics
  const springConfig = { damping: 30, stiffness: 120, mass: 0.8 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect mobile/tablet to avoid unnecessary rendering/listeners
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    if (window.innerWidth >= 1024 && !('ontouchstart' in window)) {
      const handleMouseMove = (e: MouseEvent) => {
        // Adjust coordinate center offsets
        mouseX.set(e.clientX - 150);
        mouseY.set(e.clientY - 150);
      };
      
      window.addEventListener('mousemove', handleMouseMove);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', checkMobile);
      };
    }
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, [mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* Dynamic Cursor Light Source */}
      <motion.div
        className="w-[300px] h-[300px] rounded-full bg-[#C6F135]/5 blur-[120px] absolute"
        style={{
          x: glowX,
          y: glowY,
        }}
      />
    </div>
  );
};

export const SubtleGrid: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] ${className}`} />
  );
};

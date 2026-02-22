import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
 const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
 const [isHovering, setIsHovering] = useState(false);

 const springConfig = { damping: 20, stiffness: 200 };
 const cursorX = useSpring(0, springConfig);
 const cursorY = useSpring(0, springConfig);

 useEffect(() => {
  const moveMouse = (e) => {
   cursorX.set(e.clientX - 16);
   cursorY.set(e.clientY - 16);
  };

  const handleHover = (e) => {
   if (
    e.target.closest('button') ||
    e.target.closest('a') ||
    e.target.closest('.cursor-pointer')
   ) {
    setIsHovering(true);
   } else {
    setIsHovering(false);
   }
  };

  window.addEventListener('mousemove', moveMouse);
  window.addEventListener('mouseover', handleHover);

  return () => {
   window.removeEventListener('mousemove', moveMouse);
   window.removeEventListener('mouseover', handleHover);
  };
 }, [cursorX, cursorY]);

 return (
  <motion.div
   className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-eco-500/30 pointer-events-none z-[999] hidden lg:block"
   style={{
    x: cursorX,
    y: cursorY,
    scale: isHovering ? 2 : 1,
    backgroundColor: isHovering ? 'rgba(109, 140, 109, 0.1)' : 'transparent',
    borderColor: isHovering ? 'rgba(109, 140, 109, 0.5)' : 'rgba(109, 140, 109, 0.3)',
   }}
   transition={{ type: 'spring', damping: 20, stiffness: 200 }}
  >
   <div className="absolute inset-0 m-auto w-1 h-1 bg-eco-500 rounded-full" />
  </motion.div>
 );
};

export default CustomCursor;

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Zap } from 'lucide-react';

const StoryOverlay = ({ food, onComplete, onSkip }) => {
 const [progress, setProgress] = useState(0);

 useEffect(() => {
  const startTime = Date.now();
  const duration = 4000;

  const updateProgress = () => {
   const elapsed = Date.now() - startTime;
   const nextProgress = Math.min((elapsed / duration) * 100, 100);
   setProgress(nextProgress);

   if (nextProgress < 100) {
    requestAnimationFrame(updateProgress);
   } else {
    onComplete();
   }
  };

  const animationFrame = requestAnimationFrame(updateProgress);
  return () => cancelAnimationFrame(animationFrame);
 }, [onComplete]);

 const highlightVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
   opacity: 1,
   x: 0,
   transition: {
    delay: 0.5 + i * 0.8,
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1]
   },
  }),
 };

 return (
  <motion.div
   initial={{ opacity: 0 }}
   animate={{ opacity: 1 }}
   exit={{ opacity: 0 }}
   className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-eco-950/80 backdrop-blur-[20px]"
  >
   {/* Progress Bar Container */}
   <div className="absolute top-0 left-0 w-full h-1 bg-white/5 overflow-hidden">
    <motion.div
     className="h-full bg-eco-500 shadow-[0_0_15px_rgba(109,140,109,0.5)]"
     style={{ width: `${progress}%` }}
    />
   </div>

   {/* Skip Button */}
   <button
    onClick={onSkip}
    className="absolute top-10 right-10 z-20 px-6 py-3 rounded-2xl bg-white/10 hover:bg-white text-white hover:text-eco-950 text-[10px] font-black uppercase tracking-[0.2em] transition-all backdrop-blur-md border border-white/10"
   >
    Skip Story
   </button>

   <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center gap-16">
    {/* Animated Image Section */}
    <div className="w-full md:w-1/2 flex justify-center relative">
     <motion.div
      initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
      animate={{
       scale: [0.5, 1.1, 1],
       opacity: 1,
       rotate: [0, 10, -10, 0]
      }}
      transition={{
       duration: 4,
       times: [0, 0.3, 1],
       ease: "easeInOut"
      }}
      className="relative"
     >
      <div
       className="absolute inset-0 blur-[120px] opacity-40 animate-pulse"
       style={{ backgroundColor: food.glowColor }}
      />
      <img
       src={food.image}
       alt={food.name}
       className="w-72 h-72 md:w-96 md:h-96 object-contain relative z-10 drop-shadow-[0_40px_80px_rgba(0,0,0,0.3)]"
      />
     </motion.div>
    </div>

    {/* Text Highlights Section */}
    <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-center md:text-left">
     <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 px-4 py-2 rounded-full bg-eco-500/10 border border-eco-500/20"
     >
      <Zap size={14} className="text-eco-400 fill-eco-400" />
      <span className="text-[10px] font-black text-eco-400 uppercase tracking-[0.4em]">
       Nutritional Snapshot
      </span>
     </motion.div>

     <div className="space-y-6">
      {food.storyHighlights.map((line, i) => (
       <div key={i} className="overflow-hidden">
        <motion.p
         custom={i}
         variants={highlightVariants}
         initial="hidden"
         animate="visible"
         className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-[1.1]"
        >
         {line}
        </motion.p>
       </div>
      ))}
     </div>

     <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3 }}
      className="flex items-center gap-3 text-eco-400/60 font-medium italic text-lg mt-4"
     >
      <Sparkles size={20} />
      <span>Discovering deeper intelligence...</span>
     </motion.div>
    </div>
   </div>
  </motion.div>
 );
};

export default StoryOverlay;

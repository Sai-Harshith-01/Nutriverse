import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, Shield } from 'lucide-react';

const Hero = () => {
 // 1. Mouse Tracking for 3D Tilt Effect on Right Card
 const mouseX = useMotionValue(0);
 const mouseY = useMotionValue(0);
 const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 30 });
 const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 30 });

 const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  mouseX.set((e.clientX - centerX) / rect.width);
  mouseY.set((e.clientY - centerY) / rect.height);
 };

 const handleMouseLeave = () => {
  mouseX.set(0);
  mouseY.set(0);
 };

 // 2. Animation Variants (Staggered Entrance)
 const containerVariants = {
  hidden: { opacity: 0 },
  show: {
   opacity: 1,
   transition: {
    staggerChildren: 0.15,
    delayChildren: 0.3,
    ease: [0.22, 1, 0.36, 1]
   }
  }
 };

 const textRevealVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
   opacity: 1,
   y: 0,
   transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
 };

 return (
  <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 lg:px-20 pt-32 pb-20 overflow-hidden bg-eco-50 dark:bg-eco-950 transition-colors duration-700">

   {/* BACKGROUND DEPTH: Radial Glow & Subtle Texture */}
   <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Soft Radial Green Glow behind headline */}
    <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-eco-500/10 dark:bg-eco-500/5 blur-[120px] rounded-full" />

    {/* Subtle Organic Texture (Asphalt light pattern at 3% opacity) */}
    <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-light.png")' }} />

    {/* Abstract Eco Blobs */}
    <motion.div
     animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
     transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
     className="absolute -top-24 -right-24 w-96 h-96 bg-eco-200/20 dark:bg-eco-900/10 blur-[80px] rounded-full"
    />
   </div>

   <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="show"
    className="w-full lg:w-1/2 flex flex-col items-start gap-8 z-10 relative"
   >
    {/* NOURISH TAG */}
    <motion.div variants={textRevealVariants}>
     <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eco-100 dark:bg-eco-900/40 text-eco-600 dark:text-eco-400 font-bold text-[10px] tracking-[0.2em] uppercase border border-eco-200/50 dark:border-eco-800/30">
      <span className="w-2 h-2 rounded-full bg-eco-500 animate-pulse" />
      Nourish Your Body Naturally
     </div>
    </motion.div>

    {/* 1. HEADLINE ENHANCEMENT */}
    <motion.h1
     variants={textRevealVariants}
     className="text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.95] tracking-tighter"
    >
     <span className="text-soil-dark dark:text-stone-50 drop-shadow-sm">Eat Clean.</span> <br />
     <motion.span
      className="text-eco-500 inline-block mt-2 relative"
      style={{ fontSize: '105%' }}
     >
      Live Green.
      {/* Subtle underlined accent */}
      <motion.span
       initial={{ scaleX: 0 }}
       animate={{ scaleX: 1 }}
       transition={{ delay: 1.2, duration: 1 }}
       className="absolute -bottom-2 left-0 w-full h-[6px] bg-eco-500/20 rounded-full origin-left"
      />
     </motion.span>
    </motion.h1>

    {/* SUBTEXT */}
    <motion.p
     variants={textRevealVariants}
     className="text-xl text-stone-600 dark:text-stone-400 max-w-xl leading-relaxed font-medium mt-4"
    >
     Experience the harmony of nature. Interact with our superfoods to discover exact nutritional maps built for your premium lifestyle.
    </motion.p>

    {/* 4. BUTTON IMPROVEMENT */}
    <motion.div
     variants={textRevealVariants}
     className="flex flex-wrap gap-5 mt-4"
    >
     {/* PRIMARY: Deep Green Gradient */}
     <button
      onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
      className="group relative px-10 py-5 bg-gradient-to-br from-eco-600 to-eco-800 text-white font-black rounded-3xl shadow-[0_20px_40px_rgba(109,140,109,0.3)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-eco-800/50 active:scale-95 overflow-hidden"
     >
      <span className="relative z-10 flex items-center gap-2">
       Start Exploring <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </span>
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
     </button>

     {/* SECONDARY: Light Eco Outline */}
     <button className="px-10 py-5 border-2 border-eco-200 dark:border-eco-800/50 text-eco-700 dark:text-eco-200 font-bold rounded-3xl transition-all duration-500 hover:bg-eco-200/20 dark:hover:bg-eco-800/20 hover:border-eco-500/50 active:scale-95">
      Our Vision
     </button>
    </motion.div>
   </motion.div>

   {/* 3. RIGHT IMAGE CARD UPGRADE */}
   <motion.div
    variants={textRevealVariants}
    className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end z-10 relative mt-16 lg:mt-0"
    style={{ perspective: 2000 }}
   >
    <motion.div
     onMouseMove={handleMouseMove}
     onMouseLeave={handleMouseLeave}
     style={{ rotateX, rotateY }}
     className="relative group cursor-pointer"
    >
     {/* Auto-Zoom Outer Wrapper */}
     <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[8px] border-white dark:border-eco-900 shadow-eco-500/10 transition-shadow duration-500 group-hover:shadow-[0_60px_120px_-20px_rgba(109,140,109,0.3)]"
     >
      {/* Main Premium Image (Organic Bounty) */}
      <img
       src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000"
       alt="NutriVerse Organic Selection"
       className="w-[450px] aspect-[4/5] object-cover"
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-soil-dark/60 via-transparent to-transparent opacity-60" />

      {/* Quality Badge */}
      <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between">
       <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-eco-400 mb-1">Estate Grown</span>
        <span className="text-2xl font-black text-white italic">Pure Harmony</span>
       </div>
       <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20">
        <Shield className="text-white" size={24} />
       </div>
      </div>
     </motion.div>

     {/* Soft Eco Glow on Hover */}
     <div className="absolute -inset-4 bg-eco-500/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-full" />
    </motion.div>
   </motion.div>

   {/* 6. SCROLL INDICATOR */}
   <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 1.5 }}
    className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3 opacity-60"
   >
    <div className="w-[24px] h-[42px] rounded-full border-2 border-eco-300 dark:border-eco-700 flex justify-center p-1.5 overflow-hidden">
     <motion.div
      animate={{
       y: [0, 18, 0],
       opacity: [1, 0, 1]
      }}
      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      className="w-1.5 h-1.5 rounded-full bg-eco-500"
     />
    </div>
    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-eco-500/60 font-sans">
     Scroll
    </span>
   </motion.div>

  </section>
 );
};

export default Hero;

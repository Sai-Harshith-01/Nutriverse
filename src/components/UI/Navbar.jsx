import React, { useState, useEffect } from 'react';
import { Moon, Sun, Leaf, Search } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';

const Navbar = ({ darkMode, setDarkMode }) => {
 const { scrollYProgress } = useScroll();
 const scaleX = useSpring(scrollYProgress, {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001
 });

 return (
  <nav className="fixed top-0 left-0 w-full z-[100] px-6 lg:px-20 py-6 flex justify-between items-center bg-soil-light/80 dark:bg-soil-dark/80 backdrop-blur-2xl border-b border-stone-200/50 dark:border-stone-800/30">
   <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
    <div className="w-10 h-10 bg-soil-dark dark:bg-stone-50 rounded-2xl flex items-center justify-center text-white dark:text-soil-dark shadow-2xl transition-transform duration-500 group-hover:rotate-12">
     <Leaf size={22} className="text-eco-400" />
    </div>
    <span className="text-2xl font-black tracking-tighter text-soil-dark dark:text-stone-50">
     Nutri<span className="text-eco-500">Verse</span>
    </span>
   </div>

   <div className="flex items-center gap-4 md:gap-6">
    <button
     onClick={() => setDarkMode(!darkMode)}
     className="p-3 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 transition-all duration-300 border border-stone-200/50 dark:border-stone-800/20"
     aria-label="Toggle Dark Mode"
    >
     {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
    <button className="hidden md:flex px-8 py-3 bg-soil-dark dark:bg-stone-50 text-white dark:text-soil-dark font-black rounded-2xl shadow-xl transition-all hover:-translate-y-1 hover:shadow-soil-dark/20 dark:hover:shadow-white/10">
     Join Community
    </button>
   </div>

   {/* Premium Scroll Progress Line */}
   <motion.div
    className="absolute bottom-0 left-0 h-[3px] bg-eco-500 origin-left"
    style={{ scaleX }}
   />
  </nav>
 );
};

export default Navbar;

import React from 'react';
import { Leaf, Instagram, Twitter, Mail, ArrowRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
 const currentYear = new Date().getFullYear();

 return (
  <footer className="bg-soil-light dark:bg-soil-dark py-24 px-6 border-t border-stone-200 dark:border-stone-800/50 relative overflow-hidden transition-colors duration-700">
   {/* Subtle Background Glow */}
   <div className="absolute top-0 right-0 w-96 h-96 bg-eco-500/5 dark:bg-eco-500/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />

   <div className="max-w-7xl mx-auto">
    {/* Main Footer Content */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20 items-start">
     <div className="space-y-8">
      <h3 className="text-4xl md:text-5xl font-black text-soil-dark dark:text-stone-50 tracking-tighter leading-[1.1]">
       Join our <br />
       <span className="text-eco-500">Wellness Circle</span>
      </h3>
      <p className="text-stone-600 dark:text-stone-400 text-lg max-w-md leading-relaxed">
       Curated biological insights into organic nutrition and clean living, delivered to your inbox.
      </p>

      {/* Newsletter Input Component */}
      <div className="relative max-w-md group">
       <div className="absolute inset-y-0 left-6 flex items-center text-stone-300 group-focus-within:text-eco-500 transition-colors">
        <Mail size={20} />
       </div>
       <input
        type="email"
        placeholder="naturally@nutriverse.com"
        className="w-full pl-16 pr-20 py-5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-[2rem] outline-none text-soil-dark dark:text-stone-50 font-medium focus:ring-4 ring-eco-500/10 transition-all shadow-xl shadow-black/5"
       />
       <button className="absolute right-2 top-2 bottom-2 px-6 rounded-2xl bg-gradient-to-br from-eco-500 to-eco-700 hover:from-eco-600 hover:to-eco-800 text-white flex items-center justify-center transition-all shadow-lg shadow-eco-500/20 active:scale-95">
        <ArrowRight size={20} />
       </button>
      </div>
     </div>

     {/* Quick Links Group - Expanded to 3 columns for resources */}
     <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 lg:pl-10">
      <div className="space-y-6">
       <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 dark:text-stone-500">Philosophy</h4>
       <ul className="space-y-4 text-sm font-bold text-soil-dark dark:text-stone-200">
        <li className="hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">Clean Eating</li>
        <li className="hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">Ethical Sourcing</li>
        <li className="hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">Bio-Harmony</li>
        <li className="hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">Traceability</li>
       </ul>
      </div>

      <div className="space-y-6">
       <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 dark:text-stone-500">Resources</h4>
       <ul className="space-y-4 text-[11px] font-bold text-stone-500 dark:text-stone-400">
        <li>
         <a href="https://www.who.int" target="_blank" rel="noopener noreferrer" className="hover:text-eco-500 transition-colors">World Health Organization</a>
        </li>
        <li>
         <a href="https://www.hsph.harvard.edu/nutritionsource/" target="_blank" rel="noopener noreferrer" className="hover:text-eco-500 transition-colors">Harvard T.H. Chan</a>
        </li>
        <li>
         <a href="https://www.nih.gov" target="_blank" rel="noopener noreferrer" className="hover:text-eco-500 transition-colors">National Institutes of Health</a>
        </li>
        <li>
         <a href="https://www.mayoclinic.org" target="_blank" rel="noopener noreferrer" className="hover:text-eco-500 transition-colors">Mayo Clinic</a>
        </li>
        <li>
         <a href="https://www.eatright.org" target="_blank" rel="noopener noreferrer" className="hover:text-eco-500 transition-colors">EatRight.org</a>
        </li>
       </ul>
      </div>

      <div className="space-y-6">
       <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 dark:text-stone-500">Connect</h4>
       <ul className="space-y-4 text-sm font-bold text-soil-dark dark:text-stone-200">
        <li className="flex items-center gap-3 hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">
         <div className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
          <Instagram size={16} />
         </div>
         @nutriverse
        </li>
        <li className="flex items-center gap-3 hover:text-eco-500 cursor-pointer transition-all hover:translate-x-1">
         <div className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
          <Twitter size={16} />
         </div>
         @nutriverse_life
        </li>
       </ul>
      </div>
     </div>
    </div>

    {/* 1️⃣ USER REQUESTED FOOTER SECTION */}
    <div className="pt-12 border-t border-stone-200 dark:border-stone-800/30 flex flex-col items-center text-center space-y-8 lg:space-y-0 lg:flex-row lg:justify-between lg:text-left">
     {/* Logo Brand Section */}
     <div className="flex items-center gap-3 group cursor-pointer">
      <div className="w-10 h-10 bg-soil-dark dark:bg-stone-50 rounded-2xl flex items-center justify-center text-white dark:text-soil-dark shadow-2xl transition-transform duration-500 group-hover:rotate-12">
       <Leaf size={22} className="text-eco-400" />
      </div>
      <span className="text-2xl font-black text-soil-dark dark:text-stone-50 tracking-tighter">
       Nutri<span className="text-eco-500">Verse</span>
      </span>
     </div>

     {/* Copyright & Dev Info Section */}
     <div className="flex flex-col items-center lg:items-end gap-2">
      <p className="text-sm font-bold text-stone-400 dark:text-stone-600 flex items-center gap-2">
       © {currentYear} NutriVerse <span className="text-eco-500 opacity-30">·</span> All Rights Reserved.
      </p>
      <p className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 dark:text-stone-700">
       Developed by <span className="text-eco-600 dark:text-eco-500 hover:text-eco-400 transition-colors">Harshith</span>
      </p>
     </div>
    </div>
   </div>
  </footer>
 );
};

export default Footer;

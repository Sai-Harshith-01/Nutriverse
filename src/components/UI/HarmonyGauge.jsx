import React from 'react';
import { motion } from 'framer-motion';

const HarmonyGauge = ({ score }) => {
 const radius = 35;
 const circumference = 2 * Math.PI * radius;
 const offset = circumference - (score / 100) * circumference;

 return (
  <div className="relative flex items-center justify-center group">
   <svg className="w-24 h-24 transform -rotate-90">
    {/* Background Circle */}
    <circle
     cx="48"
     cy="48"
     r={radius}
     stroke="currentColor"
     strokeWidth="6"
     fill="transparent"
     className="text-eco-100 dark:text-eco-900/40"
    />
    {/* Progress Circle */}
    <motion.circle
     cx="48"
     cy="48"
     r={radius}
     stroke="currentColor"
     strokeWidth="6"
     strokeDasharray={circumference}
     initial={{ strokeDashoffset: circumference }}
     animate={{ strokeDashoffset: offset }}
     transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
     strokeLinecap="round"
     fill="transparent"
     className="text-eco-500"
    />
   </svg>
   <div className="absolute inset-0 flex flex-col items-center justify-center">
    <span className="text-xl font-black text-stone-900 dark:text-stone-50 leading-none">{score}</span>
    <span className="text-[8px] font-black uppercase tracking-widest text-eco-400 mt-1">Bio-Match</span>
   </div>

   {/* Tooltip on Hover */}
   <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900 text-white text-[8px] px-2 py-1 rounded-md pointer-events-none whitespace-nowrap">
    Eco-harmony Score
   </div>
  </div>
 );
};

export default HarmonyGauge;

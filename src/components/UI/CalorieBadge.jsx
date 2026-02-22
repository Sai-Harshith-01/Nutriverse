import React from 'react';
import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const CalorieBadge = ({ calories }) => {
 // Logic for the calorie bar: max represents 600kcal
 const percentage = Math.min((calories / 600) * 100, 100);

 return (
  <div className="flex flex-col gap-2 mt-4 w-full px-1">
   <div className="flex items-center gap-2 self-start px-3 py-1 rounded-full bg-eco-100 dark:bg-stone-800/40 border border-stone-200/30 dark:border-stone-800/20">
    <Flame size={12} className="text-eco-500 fill-eco-500" />
    <span className="text-[11px] font-bold text-stone-700 dark:text-stone-300">
     {calories} kcal <span className="opacity-50 font-normal">/ 100g</span>
    </span>
   </div>

   {/* 2. CALORIE BAR ANIMATION: Animated from 0% to value */}
   <div className="w-full h-1 bg-stone-100 dark:bg-stone-900/50 rounded-full overflow-hidden">
    <motion.div
     initial={{ width: 0 }}
     whileInView={{ width: `${percentage}%` }}
     viewport={{ once: true, amount: 0.3 }}
     transition={{
      duration: 1.2,
      delay: 0.5, // Start after the card animation finishes
      ease: "easeOut"
     }}
     className="h-full bg-eco-500/60 rounded-full shadow-[0_0_10px_rgba(109,140,109,0.3)]"
    />
   </div>
  </div>
 );
};

export default CalorieBadge;

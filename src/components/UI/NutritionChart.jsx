import React from 'react';
import { motion } from 'framer-motion';

const NutritionChart = ({ nutrition }) => {
 if (!nutrition) return null;

 const nutrients = [
  { label: 'Protein', value: nutrition.protein, color: 'bg-orange-400' },
  { label: 'Fiber', value: nutrition.fiber, color: 'bg-eco-500' },
  { label: 'Vitamins', value: nutrition.vitamins, color: 'bg-yellow-400' },
  { label: 'Antioxidants', value: nutrition.antioxidants, color: 'bg-purple-400' },
 ];

 return (
  <div className="space-y-4">
   <h4 className="text-[10px] font-black underline decoration-eco-500/30 underline-offset-4 text-eco-500 uppercase tracking-[0.3em] mb-4">
    Nutrient Projections
   </h4>
   <div className="space-y-4">
    {nutrients.map((n, i) => (
     <div key={i} className="space-y-2">
      <div className="flex justify-between items-center text-[10px] font-black text-stone-600 dark:text-stone-400 uppercase tracking-widest">
       <span>{n.label}</span>
       <span>{n.value}%</span>
      </div>
      <div className="h-2 w-full bg-stone-100 dark:bg-stone-800/50 rounded-full overflow-hidden">
       <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${n.value}%` }}
        transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full ${n.color} rounded-full shadow-lg shadow-black/5`}
       />
      </div>
     </div>
    ))}
   </div>
  </div>
 );
};

export default NutritionChart;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckSquare, Zap, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import NutritionTags from './NutritionTags';

const PopupCard = ({ food, onClose }) => {
 if (!food) return null;

 return (
  <AnimatePresence>
   <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 overflow-y-auto">
    {/* Backdrop */}
    <motion.div
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     exit={{ opacity: 0 }}
     onClick={onClose}
     className="fixed inset-0 bg-eco-950/40 backdrop-blur-md"
    />

    {/* Card */}
    <motion.div
     initial={{ opacity: 0, scale: 0.95, y: 30 }}
     animate={{ opacity: 1, scale: 1, y: 0 }}
     exit={{ opacity: 0, scale: 0.9, y: 30 }}
     className="relative w-full max-w-4xl glass rounded-4xl md:rounded-5xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] flex flex-col md:flex-row border border-white/20"
    >
     <button
      onClick={onClose}
      className="absolute top-6 right-6 z-10 p-3 rounded-2xl bg-white/50 backdrop-blur-lg hover:bg-eco-100 dark:bg-eco-900/50 dark:hover:bg-eco-800 text-eco-500 transition-all border border-eco-200/30"
     >
      <X size={20} />
     </button>

     {/* Visual Side */}
     <div className="w-full md:w-1/2 p-10 md:p-20 flex items-center justify-center relative bg-gradient-to-br from-eco-50 to-transparent dark:from-eco-900/40">
      <div
       className="absolute inset-x-10 inset-y-20 blur-[100px] opacity-20 pointer-events-none"
       style={{ backgroundColor: food.glowColor }}
      />
      <motion.img
       initial={{ scale: 0.8, rotate: -10 }}
       animate={{ scale: 1, rotate: 0 }}
       transition={{ delay: 0.2, type: 'spring', damping: 15 }}
       src={food.image}
       alt={food.name}
       className="w-full h-auto object-contain z-10 drop-shadow-[0_40px_60px_rgba(0,0,0,0.15)] filter animate-float"
      />
     </div>

     {/* Content Side */}
     <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white/20 dark:bg-eco-950/20">
      <div>
       <div className="flex items-center gap-2 mb-4">
        <span className="badge-eco">Organic Superfood</span>
       </div>
       <h2 className="text-5xl font-black text-eco-950 dark:text-white leading-tight mb-2 tracking-tighter">
        {food.name}
       </h2>
       <p className="text-xl text-eco-500 font-bold italic mb-6">
        {food.localName}
       </p>

       <NutritionTags tags={food.tags} />
      </div>

      <div className="mt-10 space-y-6">
       <h4 className="flex items-center gap-2 text-xs font-black text-eco-400 dark:text-eco-500 uppercase tracking-[0.2em]">
        <Sparkles size={14} /> Health Optimization
       </h4>
       <ul className="space-y-4">
        {food.benefits.map((benefit, index) => (
         <motion.li
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + index * 0.1 }}
          className="flex gap-4 group"
         >
          <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-eco-500/10 dark:bg-eco-500/20 text-eco-600 dark:text-eco-400 flex items-center justify-center group-hover:scale-110 transition-transform">
           <ShieldCheck size={16} />
          </div>
          <p className="text-eco-800/80 dark:text-eco-100/70 leading-relaxed font-medium">
           {benefit}
          </p>
         </motion.li>
        ))}
       </ul>
      </div>

      <button
       onClick={onClose}
       className="mt-12 w-full py-5 bg-eco-950 dark:bg-white text-white dark:text-eco-950 font-black rounded-3xl hover:shadow-2xl transition-all active:scale-95"
      >
       Back to Collection
      </button>
     </div>
    </motion.div>
   </div>
  </AnimatePresence>
 );
};

export default PopupCard;

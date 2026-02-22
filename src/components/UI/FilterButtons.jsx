import React from 'react';
import { motion } from 'framer-motion';

const FilterButtons = ({ activeFilter, setActiveFilter }) => {
 const categories = ['All', 'Weight Loss', 'Muscle Gain', 'Skin Glow', 'Immunity', 'Detox'];

 return (
  <div className="flex flex-wrap justify-center gap-3 mb-12">
   {categories.map((cat) => (
    <motion.button
     key={cat}
     whileHover={{ scale: 1.05 }}
     whileTap={{ scale: 0.95 }}
     onClick={() => setActiveFilter(cat)}
     className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 border ${activeFilter === cat
       ? 'bg-eco-500 text-white border-eco-500 shadow-lg shadow-eco-500/20'
       : 'bg-white/50 dark:bg-eco-900/50 text-eco-600 dark:text-eco-400 border-eco-200/50 dark:border-eco-800/30 hover:border-eco-400'
      }`}
    >
     {cat}
    </motion.button>
   ))}
  </div>
 );
};

export default FilterButtons;

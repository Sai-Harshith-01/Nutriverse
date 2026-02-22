import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import FilterButtons from './FilterButtons';
import ExpandableFoodCard from './ExpandableFoodCard';
import StoryOverlay from './StoryOverlay';

const FoodGrid = ({ foodData }) => {
 const [activeFilter, setActiveFilter] = useState('All');
 const [searchQuery, setSearchQuery] = useState('');
 const [expandedId, setExpandedId] = useState(null);
 const [storyPlayingId, setStoryPlayingId] = useState(null);

 const filteredData = useMemo(() => {
  return foodData.filter(food => {
   const matchesFilter = activeFilter === 'All' ||
    (food.categories && food.categories.includes(activeFilter)) ||
    (food.tags && food.tags.includes(activeFilter));

   const searchStr = `${food.name} ${food.localName} ${food.tagline} ${food.tags?.join(' ')}`.toLowerCase();
   const matchesSearch = searchStr.includes(searchQuery.toLowerCase());

   return matchesFilter && matchesSearch;
  });
 }, [activeFilter, searchQuery, foodData]);

 const handleCardClick = (id) => {
  if (expandedId === id) {
   setExpandedId(null);
   return;
  }
  setStoryPlayingId(id);
 };

 const completeStory = () => {
  setExpandedId(storyPlayingId);
  setStoryPlayingId(null);
 };

 const storyFood = foodData.find(f => f.id === storyPlayingId);

 // 1️⃣ STAGGER ANIMATION VARIANTS
 const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
   opacity: 1,
   transition: {
    staggerChildren: 0.1, // Stagger effect: 0.1s between cards
    delayChildren: 0.1,
   }
  }
 };

 return (
  <section id="collection" className="py-24 px-6 max-w-7xl mx-auto">
   <AnimatePresence>
    {storyPlayingId && storyFood && (
     <StoryOverlay
      food={storyFood}
      onComplete={completeStory}
      onSkip={completeStory}
     />
    )}
   </AnimatePresence>

   <div className="text-center mb-20">
    <motion.div
     initial={{ opacity: 0, y: 30 }}
     whileInView={{ opacity: 1, y: 0 }}
     viewport={{ once: true, amount: 0.3 }}
     transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
     <div className="inline-block px-4 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
      Curated Discovery
     </div>
     <h2 className="text-5xl md:text-7xl font-black text-soil-dark dark:text-stone-50 mb-6 tracking-tighter leading-tight">
      Nature’s <br className="md:hidden" /> <span className="text-eco-500">Superfoods</span>
     </h2>
     <div className="w-20 h-1.5 bg-eco-500/20 mx-auto rounded-full mb-8" />

     <div className="max-w-xl mx-auto relative mb-12 group">
      <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none group-focus-within:text-eco-500 transition-colors">
       <Search size={20} className="text-stone-300" />
      </div>
      <input
       type="text"
       placeholder="Search by benefit, nutrient, or name..."
       value={searchQuery}
       onChange={(e) => setSearchQuery(e.target.value)}
       className="w-full pl-16 pr-6 py-5 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 focus:border-eco-500/50 outline-none transition-all text-soil-dark dark:text-stone-50 font-medium placeholder:text-stone-300 shadow-xl"
      />
      {searchQuery && (
       <button
        onClick={() => setSearchQuery('')}
        className="absolute inset-y-0 right-6 flex items-center text-stone-300 hover:text-eco-500 transition-colors"
       >
        <X size={18} />
       </button>
      )}
     </div>
    </motion.div>
   </div>

   <div className="mb-16">
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
     <div className="flex items-center gap-2 text-xs font-black text-stone-400 uppercase tracking-widest">
      <SlidersHorizontal size={14} />
      <span>Filters & Vitality</span>
     </div>
     {activeFilter !== 'All' && (
      <button
       onClick={() => setActiveFilter('All')}
       className="text-[10px] font-black text-eco-500 uppercase tracking-widest border-b border-eco-500/20 pb-0.5"
      >
       Clear Filter: {activeFilter}
      </button>
     )}
    </div>
    <FilterButtons activeFilter={activeFilter} setActiveFilter={(filter) => {
     setActiveFilter(filter);
     setExpandedId(null);
     // Smooth scroll to grid top on filter change
     const gridTop = document.getElementById('collection').offsetTop - 120;
     window.scrollTo({ top: gridTop, behavior: 'smooth' });
    }} />
   </div>

   {/* Grid wrapper with staggerChildren */}
   <motion.div
    variants={gridContainerVariants}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
   >
    <AnimatePresence mode='popLayout'>
     {filteredData.map((food, index) => (
      <motion.div
       layout
       key={food.id}
       className={expandedId === food.id ? "col-span-1 lg:col-span-2" : "col-span-1"}
      >
       <ExpandableFoodCard
        food={food}
        isExpanded={expandedId === food.id}
        onToggle={() => handleCardClick(food.id)}
       />
      </motion.div>
     ))}
    </AnimatePresence>
   </motion.div>

   {filteredData.length === 0 && (
    <motion.div
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     className="text-center py-24 bg-white/20 dark:bg-stone-900/20 rounded-[3rem] border border-dashed border-stone-200 dark:border-stone-800"
    >
     <div className="w-20 h-20 bg-stone-100 dark:bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-6">
      <Search size={32} className="text-stone-300" />
     </div>
     <p className="text-xl font-black text-soil-dark dark:text-stone-50 mb-2">No matching superfoods</p>
     <p className="text-stone-400 font-bold italic">Try searching for "Muscle Gain", "Skin Glow", or "Morning"</p>
    </motion.div>
   )}
  </section>
 );
};

export default FoodGrid;

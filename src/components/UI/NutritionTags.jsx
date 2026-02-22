import React from 'react';

const NutritionTags = ({ tags }) => {
 return (
  <div className="flex flex-wrap gap-1.5 mt-5">
   {tags?.map((tag) => (
    <span
     key={tag}
     className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-stone-100/50 dark:bg-stone-800/30 text-stone-600 dark:text-stone-400 border border-stone-200/20 dark:border-stone-800/20 rounded-lg"
    >
     {tag}
    </span>
   ))}
  </div>
 );
};

export default NutritionTags;

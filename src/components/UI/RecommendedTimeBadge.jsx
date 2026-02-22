import React from 'react';
import { Clock } from 'lucide-react';

const RecommendedTimeBadge = ({ times }) => {
 return (
  <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-eco-200/20 dark:border-eco-800/20">
   <div className="flex items-center gap-1.5 text-[10px] font-black text-eco-400 dark:text-eco-500 uppercase tracking-[0.15em]">
    <Clock size={12} />
    <span>Best Enjoyed</span>
   </div>
   <div className="flex flex-wrap gap-1.5 w-full">
    {times?.map((time) => (
     <span
      key={time}
      className="px-2.5 py-1 text-[10px] font-bold bg-white dark:bg-eco-900/40 text-eco-700 dark:text-eco-300 border border-eco-200/30 dark:border-eco-800/20 rounded-full"
     >
      {time}
     </span>
    ))}
   </div>
  </div>
 );
};

export default RecommendedTimeBadge;

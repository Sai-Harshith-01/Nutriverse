import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { ChevronDown, ShieldCheck, Utensils, Scale, Clock, Sparkles, Activity, Lightbulb } from 'lucide-react';
import NutritionTags from './NutritionTags';
import CalorieBadge from './CalorieBadge';
import NutritionChart from './NutritionChart';
import HarmonyGauge from './HarmonyGauge';

const ExpandableFoodCard = ({ food, isExpanded, onToggle }) => {
  const cardRef = useRef(null);

  // 3. Mouse Parallax Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    if (isExpanded) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Smooth scroll logic with header offset
  useEffect(() => {
    if (isExpanded) {
      const timer = setTimeout(() => {
        const headerOffset = 120;
        const elementPosition = cardRef.current?.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isExpanded]);

  // 1️⃣ VIEWPORT ENTRANCE VARIANTS
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier
      }
    }
  };

  const internalContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const internalItemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // 5. HOVER EFFECTS (Scale 1.02, Shadow Deepen)
      whileHover={!isExpanded ? {
        scale: 1.02,
        boxShadow: "0 30px 60px -12px rgba(109,140,109,0.25)",
        zIndex: 10
      } : {}}
      className={`relative w-full rounded-[3rem] overflow-hidden transition-all duration-700 border z-0 ${isExpanded
        ? 'border-eco-500/40 shadow-[0_45px_100px_rgba(109,140,109,0.15)] z-20 bg-[#ecf7ec] dark:bg-stone-900'
        : 'border-stone-200 dark:border-stone-800 bg-white/40 dark:bg-stone-900/10 backdrop-blur-xl'
        }`}
    >
      {/* Header Section */}
      <div
        onClick={onToggle}
        className="p-10 pb-8 cursor-pointer group select-none relative"
      >
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-eco-500/40 to-transparent"
            />
          )}
        </AnimatePresence>

        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-[10px] font-black uppercase tracking-widest border border-stone-200 dark:border-stone-700">
                {food.categories?.[0]}
              </span>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-eco-500"
                >
                  <Sparkles size={14} />
                </motion.span>
              )}
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-stone-900 dark:text-stone-50 group-hover:text-eco-600 transition-colors tracking-tighter leading-none mb-3">
              {food.name}
            </h3>
            <p className="text-base text-stone-400 dark:text-stone-500 font-bold italic">
              {food.localName}
            </p>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center -mr-4">
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative w-full h-full flex items-center justify-center transition-all duration-700"
            >
              <motion.div
                className="absolute inset-0 blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: food.glowColor }}
              />
              <motion.img
                layoutId={`img-${food.id}`}
                src={food.image}
                alt={food.name}
                animate={{
                  scale: isExpanded ? 1.15 : 1,
                  rotate: isExpanded ? 8 : 0,
                  y: isExpanded ? -10 : 0
                }}
                className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] z-10 transition-all duration-700"
              />
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <CalorieBadge calories={food.calories} />
          <NutritionTags tags={food.tags} />
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-stone-200/50 dark:border-stone-800/50 pt-6">
          <div className="flex items-center gap-2 text-[10px] font-black text-stone-400 dark:text-stone-500 uppercase tracking-widest">
            <Clock size={12} />
            <span>Optimal: {food.times?.[0]}</span>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0, scale: isExpanded ? 1.2 : 1 }}
            className={`p-2 rounded-full transition-colors duration-300 ${isExpanded ? 'bg-eco-500 text-white' : 'text-stone-300 dark:text-stone-600'}`}
          >
            <ChevronDown size={18} />
          </motion.div>
        </div>
      </div>

      {/* Expandable Section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <motion.div
              variants={internalContainerVariants}
              initial="hidden"
              animate="show"
              className="p-10 pt-0 space-y-12"
            >
              {/* Top Summary Row */}
              <div className="flex flex-col md:flex-row gap-8 items-center justify-between p-8 rounded-[2.5rem] bg-white/60 dark:bg-stone-800/40 border border-white/40 dark:border-stone-700/20">
                <div className="flex-1 space-y-2">
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-eco-500 uppercase tracking-[0.2em]">
                    <Lightbulb size={14} /> Kitchen Secret
                  </h4>
                  <p className="text-sm font-bold text-stone-900 dark:text-stone-100 leading-relaxed italic">
                    "{food.proTip}"
                  </p>
                </div>
                <HarmonyGauge score={food.harmonyScore} />
              </div>

              {/* Internal Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Visual Data Column */}
                <motion.div variants={internalItemVariants} className="space-y-10">
                  <NutritionChart nutrition={food.nutrition} />

                  <div className="space-y-4">
                    <h4 className="flex items-center gap-2 text-[10px] font-black text-eco-500 uppercase tracking-[0.2em]">
                      <Activity size={14} /> Living Organic
                    </h4>
                    <ul className="space-y-3">
                      {food.usage.map((suggestion, i) => (
                        <li key={i} className="text-sm font-medium text-stone-800 dark:text-stone-300 flex items-start gap-4 p-4 bg-white/40 dark:bg-stone-800/20 rounded-2xl border border-white/20 dark:border-stone-700/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-eco-500 mt-2 flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Text Benefits Column */}
                <motion.div variants={internalItemVariants} className="space-y-10">
                  <div className="space-y-5">
                    <h4 className="flex items-center gap-2 text-[10px] font-black text-eco-500 uppercase tracking-[0.2em]">
                      <ShieldCheck size={14} /> Health Optimization
                    </h4>
                    <div className="space-y-4">
                      {food.benefits.map((benefit, i) => (
                        <motion.div
                          key={i}
                          variants={internalItemVariants}
                          className="flex gap-4 text-sm text-stone-800 dark:text-stone-300 leading-relaxed items-center"
                        >
                          <div className="w-6 h-6 rounded-full bg-eco-500/10 flex items-center justify-center text-eco-500 flex-shrink-0">
                            <span className="text-[10px] font-black">0{i + 1}</span>
                          </div>
                          <p className="font-medium underline decoration-stone-200 dark:decoration-stone-800 underline-offset-4">{benefit}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="flex items-center gap-2 text-[10px] font-black text-eco-500 uppercase tracking-[0.2em]">
                      <Scale size={14} /> Precise Serving
                    </h4>
                    <div className="p-8 rounded-[2.5rem] bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 shadow-2xl shadow-eco-500/20 text-center relative overflow-hidden group">
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <p className="text-lg font-black relative z-10">{food.quantity}</p>
                      <p className="text-[10px] opacity-60 uppercase tracking-widest mt-2 relative z-10">Scientific Daily Dose</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Action Button */}
              <motion.div variants={internalItemVariants} className="pt-4 max-w-sm mx-auto">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggle();
                  }}
                  className="w-full py-5 rounded-3xl bg-eco-500/10 hover:bg-eco-500 text-eco-500 hover:text-white font-black text-[10px] uppercase tracking-widest transition-all duration-500 border border-eco-500/20"
                >
                  Hide Insights
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ExpandableFoodCard;

import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineTrendingUp, HiOutlineTrendingDown } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const StatCard = ({ title, subtitleAr, value, icon: Icon, trend, color, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft hover:shadow-premium transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300",
          color === 'blue' && "bg-blue-50 text-blue-600 dark:bg-blue-900/20",
          color === 'green' && "bg-green-50 text-green-600 dark:bg-green-900/20",
          color === 'purple' && "bg-purple-50 text-purple-600 dark:bg-purple-900/20",
          color === 'orange' && "bg-orange-50 text-orange-600 dark:bg-orange-900/20"
        )}>
          <Icon size={26} />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
          trend >= 0 ? "text-medical-green bg-green-50 dark:bg-green-900/10" : "text-medical-red bg-red-50 dark:bg-red-900/10"
        )}>
          {trend >= 0 ? <HiOutlineTrendingUp size={14} /> : <HiOutlineTrendingDown size={14} />}
          {Math.abs(trend)}%
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {title}
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-arabic mb-2" dir="rtl">
          {subtitleAr}
        </p>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">
          {value}
        </p>
      </div>
    </motion.div>
  );
};

export const StatCardsSection = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} delay={index * 0.1} />
      ))}
    </div>
  );
};

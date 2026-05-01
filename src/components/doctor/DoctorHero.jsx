import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineClock } from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';

export const DoctorHero = () => {
  const { t } = useLanguage();

  const now = new Date();
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const dayNameAr = now.toLocaleDateString('ar-EG', { weekday: 'long' });
  const dayNum = now.getDate();
  const monthName = now.toLocaleDateString('en-US', { month: 'short' });
  const monthNameAr = now.toLocaleDateString('ar-EG', { month: 'short' });

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-[#1D4ED8] rounded-[2rem] p-8 mb-6 shadow-lg text-white"
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold font-arabic leading-tight">
            مساء الخير، د.محمد جابر
          </h1>
          <h2 className="text-lg font-medium opacity-90">
            Good Morning, Dr.Mohammed gaber
          </h2>
          <p className="text-sm font-medium mt-2 opacity-80">
            لديك 4 مواعيد متبقية اليوم • You have 4
            <br />
            appointments remaining today
          </p>
        </div>

        {/* Calendar Widget */}
        <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 w-28 h-32 flex flex-col items-center justify-center border border-white/10 shadow-inner">
          <span className="text-4xl font-bold leading-none mb-1">9</span>
          <span className="text-xs font-bold uppercase tracking-widest opacity-80">Mar</span>
          <span className="text-xs font-bold opacity-80">2026</span>
        </div>
      </div>
    </motion.div>
  );
};

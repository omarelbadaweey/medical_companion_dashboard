import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineClock, HiOutlineChevronRight } from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const AppointmentItem = ({ name, time, department, status, delay }) => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const statusColors = {
    'Scheduled': 'bg-blue-50 text-blue-600',
    'Completed': 'bg-green-50 text-green-600',
    'Waiting': 'bg-purple-50 text-purple-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between p-4 mb-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-100 dark:hover:border-slate-700 transition-all cursor-pointer group"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} 
            alt={name} 
            className="w-10 h-10 rounded-lg"
          />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{name}</h4>
          <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
            <span className="flex items-center gap-1">
              <HiOutlineClock size={12} />
              {time}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 uppercase">
              {department}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className={cn("px-3 py-1 text-[10px] font-bold rounded-lg uppercase", statusColors[status] || 'bg-slate-100 text-slate-600')}>
          {status}
        </span>
        <HiOutlineChevronRight className={cn("text-slate-300 group-hover:text-primary-500 transition-colors", isRTL && "rotate-180")} size={20} />
      </div>
    </motion.div>
  );
};

export const DailySchedule = () => {
  const { t } = useLanguage();

  const appointments = [
    { name: 'Sarah Connor', time: '09:30 AM', department: 'Cardiology', status: 'Scheduled' },
    { name: 'John Doe', time: '10:15 AM', department: 'Neurology', status: 'Waiting' },
    { name: 'Ellen Ripley', time: '11:00 AM', department: 'General', status: 'Completed' },
    { name: 'Arthur Dent', time: '01:30 PM', department: 'Pediatrics', status: 'Scheduled' },
  ];

  return (
    <div className="p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Daily Schedule</h3>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mt-1">Today, {new Date().toLocaleDateString()}</p>
        </div>
        <button className="text-sm font-bold text-primary-600 hover:underline">View All</button>
      </div>

      <div className="space-y-1">
        {appointments.map((apt, index) => (
          <AppointmentItem key={index} {...apt} delay={0.8 + index * 0.1} />
        ))}
      </div>
    </div>
  );
};

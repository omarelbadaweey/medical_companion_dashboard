import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineClock, 
  HiOutlineInformationCircle, 
  HiOutlineCheckCircle 
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const AssistantStatCard = ({ label, labelAr, subLabelAr, value, icon: Icon, color, delay }) => {
  const { t } = useLanguage();

  const colors = {
    orange: "bg-[#FFF7ED] text-[#EA580C]",
    blue: "bg-[#EFF6FF] text-[#2563EB]",
    green: "bg-[#F0FDF4] text-[#16A34A]",
  };

  const iconBg = {
    orange: "bg-[#FFEDD5]",
    blue: "bg-[#DBEAFE]",
    green: "bg-[#DCFCE7]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-6"
    >
      <div className={cn("w-20 h-20 rounded-[1.5rem] flex items-center justify-center shrink-0", iconBg[color])}>
        <Icon size={36} className={colors[color].split(' ')[1]} />
      </div>
      
      <div className="flex flex-col">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-slate-900 dark:text-white">
            {value}
          </span>
          <span className="text-lg font-bold text-slate-500 dark:text-slate-400">
            {label}
          </span>
        </div>
        <div className="mt-2 text-right">
          <p className="text-sm font-bold text-slate-400 dark:text-slate-500 font-arabic" dir="rtl">
            {labelAr}
          </p>
          {subLabelAr && (
            <p className="text-xs font-medium text-slate-300 dark:text-slate-600 font-arabic mt-1" dir="rtl">
              {subLabelAr}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const AssistantStats = () => {
  const stats = [
    { label: "Waiting", labelAr: 'في الانتظار', value: '4', icon: HiOutlineClock, color: 'orange' },
    { label: 'In Progress', labelAr: 'مواعيد اليوم', value: '1', icon: HiOutlineInformationCircle, color: 'blue' },
    { label: 'Completed', labelAr: 'مكتمل', value: '1', icon: HiOutlineCheckCircle, color: 'green' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <AssistantStatCard key={index} {...stat} delay={index * 0.1} />
      ))}
    </div>
  );
};

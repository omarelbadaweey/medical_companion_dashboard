import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineUserGroup, 
  HiOutlineCheckCircle, 
  HiOutlineClipboardList, 
  HiOutlineExclamationCircle 
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const StatCard = ({ label, labelAr, value, icon: Icon, color, delay, subLabelAr }) => {
  const { t } = useLanguage();

  const colors = {
    blue: "bg-[#DBEAFE] text-[#1D4ED8]",
    green: "bg-[#DCFCE7] text-[#16A34A]",
    purple: "bg-[#F3E8FF] text-[#9333EA]",
    red: "bg-[#FEE2E2] text-[#DC2626]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="p-6 bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-6 mb-4"
    >
      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0", colors[color])}>
        <Icon size={28} />
      </div>
      
      <div className="flex flex-col">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">
          {value}
        </span>
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 font-arabic mt-3" dir="rtl">
          {subLabelAr}
        </span>
      </div>
    </motion.div>
  );
};

export const DoctorStats = () => {
  const stats = [
    { label: "Today's Appointments", subLabelAr: 'المواعيد اليوم', value: '6', icon: HiOutlineUserGroup, color: 'blue' },
    { label: 'Completed', subLabelAr: 'المكتملة', value: '2', icon: HiOutlineCheckCircle, color: 'green' },
    { label: 'Waiting List', subLabelAr: 'في الانتظار', value: '4', icon: HiOutlineClipboardList, color: 'purple' },
  ];

  return (
    <div className="flex flex-col gap-2 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} delay={index * 0.1} />
      ))}
    </div>
  );
};

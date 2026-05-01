import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineUserGroup, 
  HiOutlinePlus, 
  HiOutlineClipboardCheck, 
  HiOutlinePhoneIncoming 
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const ActionButton = ({ label, labelAr, icon: Icon, color, delay }) => {
  const { t } = useLanguage();

  const colors = {
    blue: "text-blue-600 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100",
    green: "text-green-600 bg-green-50 dark:bg-green-900/20 hover:bg-green-100",
    purple: "text-purple-600 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100",
    red: "text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100",
  };

  return (
    <motion.button
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-6 rounded-[2rem] border border-transparent transition-all active:scale-95 shadow-sm hover:shadow-md",
        colors[color]
      )}
    >
      <div className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm">
        <Icon size={24} />
      </div>
      <div className="text-center">
        <p className="text-sm font-bold">{t(label, labelAr)}</p>
        <p className="text-[10px] opacity-70 font-arabic leading-tight">{labelAr}</p>
      </div>
    </motion.button>
  );
};

export const QuickActions = () => {
  const actions = [
    { label: 'View Patients', labelAr: 'عرض المرضى', icon: HiOutlineUserGroup, color: 'blue' },
    { label: 'New Appointment', labelAr: 'موعد جديد', icon: HiOutlinePlus, color: 'green' },
    { label: 'Medical Reports', labelAr: 'التقارير الطبية', icon: HiOutlineClipboardCheck, color: 'purple' },
    { label: 'Emergency Calls', labelAr: 'اتصالات الطوارئ', icon: HiOutlinePhoneIncoming, color: 'red' },
  ];

  return (
    <div className="mb-10">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 px-2">
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <ActionButton key={index} {...action} delay={0.5 + index * 0.1} />
        ))}
      </div>
    </div>
  );
};

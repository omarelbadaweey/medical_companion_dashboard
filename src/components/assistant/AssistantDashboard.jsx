import React from 'react';
import { motion } from 'framer-motion';
import { AssistantStats } from './AssistantStats';
import { PatientRegistration } from './PatientRegistration';
import { AppointmentQueue } from './AppointmentQueue';
import { useLanguage } from '../../context/LanguageContext';

export const AssistantDashboard = () => {
  const { t } = useLanguage();

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1200px] mx-auto animate-fade-in pb-20 flex flex-col gap-10">
      <header>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
          Assistant Dashboard
        </h1>
        <p className="text-lg font-bold text-slate-400 dark:text-slate-500 font-arabic" dir="rtl">
          {t('Assistant Dashboard - Appointments and Patients Management', 'لوحة المساعد - إدارة المواعيد والمرضى')}
        </p>
      </header>

      <AssistantStats />
      
      <div className="flex flex-col gap-10 items-center w-full">
        <PatientRegistration />
        <AppointmentQueue />
      </div>
    </div>
  );
};

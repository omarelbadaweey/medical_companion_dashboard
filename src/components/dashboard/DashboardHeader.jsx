import React from 'react';
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

export const DashboardHeader = ({ title, subtitleAr }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          {title}
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 font-arabic" dir="rtl">
          {subtitleAr}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button 
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all shadow-sm"
        >
          {isDarkMode ? <HiOutlineSun size={22} /> : <HiOutlineMoon size={22} />}
        </button>
      </div>
    </header>
  );
};

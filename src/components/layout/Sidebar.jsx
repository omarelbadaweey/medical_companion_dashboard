import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiOutlineViewGrid, 
  HiOutlineUserGroup, 
  HiOutlineUserCircle, 
  HiOutlineClipboardList, 
  HiOutlineChartBar, 
  HiOutlineCog,
  HiLogout,
  HiOutlineShieldCheck
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

export const Sidebar = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const navItems = [
    { id: 'super-admin', path: '/super-admin', icon: HiOutlineShieldCheck, label: t('Super Admin', 'المشرف العام') },
    { id: 'overview', path: '/', icon: HiOutlineViewGrid, label: t('Admin Overview', 'نظرة عامة إدارية') },
    { id: 'doctors', path: '/doctors', icon: HiOutlineUserGroup, label: t('Doctor Management', 'إدارة الأطباء') },
    { id: 'assistant', path: '/assistant', icon: HiOutlineClipboardList, label: t('Assistant Dashboard', 'لوحة المساعد') },
    { id: 'patients', path: '/patients', icon: HiOutlineUserCircle, label: t('Patients Management', 'إدارة المرضى') },
  ];

  return (
    <aside className={cn(
      "fixed top-0 bottom-0 z-40 w-72 h-screen transition-transform -translate-x-full lg:translate-x-0",
      isRTL ? "right-0 border-l" : "left-0 border-r",
      "bg-sidebar-light dark:bg-sidebar-dark border-slate-200 dark:border-slate-800"
    )}>
      <div className="flex flex-col h-full px-6 py-8">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10  flex items-center justify-center ">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t('Medical Dashboard', 'لوحة التحكم الطبية')}
            </h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t('Multi-Role System', 'نظام متعدد الأدوار')}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-500/30" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400"
              )}
            >
              <item.icon size={20} className="flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Profile */}
        <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary-100 dark:border-slate-700">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                alt="Admin" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-medical-green border-2 border-white dark:border-slate-900 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                Admin User
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                admin@clinic.com
              </p>
            </div>
            <button className="p-2 text-slate-400 hover:text-medical-red transition-colors">
              <HiLogout size={20} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

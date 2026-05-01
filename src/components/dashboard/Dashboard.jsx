import React from 'react';
import { 
  HiOutlineUserGroup, 
  HiOutlineUserCircle, 
  HiOutlineCurrencyDollar, 
  HiOutlineCalendar 
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { DashboardHeader } from './DashboardHeader';
import { StatCardsSection } from './StatCardsSection';
import { WeeklyActivity } from './WeeklyActivity';
import { DoctorManagement } from './DoctorManagement';

export const Dashboard = () => {
  const { t } = useLanguage();

  const stats = [
    { 
      title: t('Total Doctors', 'إجمالي الأطباء'), 
      subtitleAr: 'إجمالي عدد الأطباء المسجلين', 
      value: '42', 
      icon: HiOutlineUserGroup, 
      trend: 12, 
      color: 'blue' 
    },
    { 
      title: t('Total Patients', 'إجمالي المرضى'), 
      subtitleAr: 'عدد المرضى النشطين في النظام', 
      value: '1,240', 
      icon: HiOutlineUserCircle, 
      trend: 8, 
      color: 'purple' 
    },
    { 
      title: t('Monthly Revenue', 'الدخل الشهري'), 
      subtitleAr: 'إجمالي الإيرادات لهذا الشهر', 
      value: '$24,500', 
      icon: HiOutlineCurrencyDollar, 
      trend: 15, 
      color: 'green' 
    },
    { 
      title: t('Appointments Today', 'مواعيد اليوم'), 
      subtitleAr: 'عدد المواعيد المجدولة لهذا اليوم', 
      value: '18', 
      icon: HiOutlineCalendar, 
      trend: -5, 
      color: 'orange' 
    },
  ];

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto animate-fade-in">
      <DashboardHeader 
        title={t('Admin Overview', 'لوحة التحكم الإدارية')} 
        subtitleAr="لوحة التحكم الإدارية - نظرة شاملة" 
      />
      
      <StatCardsSection stats={stats} />
      
      <div className="grid grid-cols-1 gap-8">
        <WeeklyActivity />
        <DoctorManagement />
      </div>
    </div>
  );
};

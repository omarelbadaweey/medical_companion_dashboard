import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const data = [
  { name: 'Mon', patients: 45, visits: 60 },
  { name: 'Tue', patients: 52, visits: 75 },
  { name: 'Wed', patients: 48, visits: 65 },
  { name: 'Thu', patients: 61, visits: 85 },
  { name: 'Fri', patients: 55, visits: 70 },
  { name: 'Sat', patients: 40, visits: 50 },
  { name: 'Sun', patients: 35, visits: 45 },
];

const dataArabic = [
  { name: 'الاثنين', patients: 45, visits: 60 },
  { name: 'الثلاثاء', patients: 52, visits: 75 },
  { name: 'الأربعاء', patients: 48, visits: 65 },
  { name: 'الخميس', patients: 61, visits: 85 },
  { name: 'الجمعة', patients: 55, visits: 70 },
  { name: 'السبت', patients: 40, visits: 50 },
  { name: 'الأحد', patients: 35, visits: 45 },
];

export const WeeklyActivity = () => {
  const { language, t } = useLanguage();
  const currentData = language === 'ar' ? dataArabic : data;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft mb-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t('Weekly Activity', 'النشاط الأسبوعي')}
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 font-arabic" dir="rtl">
            {t('Patients and visits overview', 'نظرة عامة على المرضى والزيارات')}
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-500"></div>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{t('Visits', 'الزيارات')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-medical-purple"></div>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{t('Patients', 'المرضى')}</span>
          </div>
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={currentData}>
            <defs>
              <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              dy={10}
              reversed={language === 'ar'}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              dx={-10}
              orientation={language === 'ar' ? 'right' : 'left'}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                padding: '12px'
              }}
              itemStyle={{ fontSize: '12px', fontWeight: 600 }}
              labelStyle={{ marginBottom: '4px', fontWeight: 700, color: '#1e293b' }}
            />
            <Area 
              type="monotone" 
              dataKey="visits" 
              stroke="#3b82f6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorVisits)" 
            />
            <Area 
              type="monotone" 
              dataKey="patients" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPatients)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

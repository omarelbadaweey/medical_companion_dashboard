import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlinePlus, 
  HiOutlineOfficeBuilding, 
  HiOutlineMap,
  HiOutlineTrash,
  HiOutlinePencilAlt
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';
import { DashboardHeader } from '../dashboard/DashboardHeader';

const initialGovernorates = [
  { id: 1, name: 'Cairo', nameAr: 'القاهرة' },
  { id: 2, name: 'Alexandria', nameAr: 'الإسكندرية' },
  { id: 3, name: 'Giza', nameAr: 'الجيزة' },
];

const initialHospitals = [
  { id: 1, name: 'Cairo General Hospital', nameAr: 'مستشفى القاهرة العام', governorate: 'Cairo', governorateAr: 'القاهرة' },
  { id: 2, name: 'Alexandria Medical Center', nameAr: 'مركز الإسكندرية الطبي', governorate: 'Alexandria', governorateAr: 'الإسكندرية' },
];

export const SuperAdminPage = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const [activeTab, setActiveTab] = useState('governorates');
  const [governorates, setGovernorates] = useState(initialGovernorates);
  const [hospitals, setHospitals] = useState(initialHospitals);

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto animate-fade-in pb-20">
      <DashboardHeader 
        title={t('Super Admin Panel', 'لوحة تحكم المشرف العام')} 
        subtitleAr="إدارة المحافظات والمستشفيات في النظام" 
      />

      <div className="mt-8 flex flex-col gap-8">
        {/* Tabs */}
        <div className="flex p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
          <button
            onClick={() => setActiveTab('governorates')}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === 'governorates' 
                ? "bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-sm" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            <div className="flex items-center gap-2">
              <HiOutlineMap size={18} />
              {t('Governorates', 'المحافظات')}
            </div>
          </button>
          <button
            onClick={() => setActiveTab('hospitals')}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === 'hospitals' 
                ? "bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-sm" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            <div className="flex items-center gap-2">
              <HiOutlineOfficeBuilding size={18} />
              {t('Hospitals', 'المستشفيات')}
            </div>
          </button>
        </div>

        {/* Content Section */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft p-6 md:p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeTab === 'governorates' ? t('Manage Governorates', 'إدارة المحافظات') : t('Manage Hospitals', 'إدارة المستشفيات')}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {activeTab === 'governorates' 
                  ? t('Add and manage medical regions', 'إضافة وإدارة المناطق الطبية') 
                  : t('Add and manage healthcare facilities', 'إضافة وإدارة المرافق الصحية')}
              </p>
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all active:scale-95 shadow-lg shadow-primary-500/20">
              <HiOutlinePlus size={20} />
              <span>{activeTab === 'governorates' ? t('Add Governorate', 'إضافة محافظة') : t('Add Hospital', 'إضافة مستشفى')}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" dir={isRTL ? 'rtl' : 'ltr'}>
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                    {t('Name', 'الاسم')}
                  </th>
                  {activeTab === 'hospitals' && (
                    <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                      {t('Governorate', 'المحافظة')}
                    </th>
                  )}
                  <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                    {t('Actions', 'الإجراءات')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(activeTab === 'governorates' ? governorates : hospitals).map((item) => (
                  <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary-500">
                          {activeTab === 'governorates' ? <HiOutlineMap size={20} /> : <HiOutlineOfficeBuilding size={20} />}
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {t(item.name, item.nameAr)}
                        </span>
                      </div>
                    </td>
                    {activeTab === 'hospitals' && (
                      <td className="py-5">
                        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                          {t(item.governorate, item.governorateAr)}
                        </span>
                      </td>
                    )}
                    <td className="py-5">
                      <div className="flex items-center gap-2">
                        <button className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-all">
                          <HiOutlinePencilAlt size={18} />
                        </button>
                        <button className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-all">
                          <HiOutlineTrash size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

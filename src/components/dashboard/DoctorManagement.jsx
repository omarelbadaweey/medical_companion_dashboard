import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineSearch, 
  HiOutlinePlus, 
  HiOutlineMail, 
  HiOutlinePhone,
  HiOutlinePencilAlt,
  HiOutlineTrash,
  HiOutlineEye
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const doctors = [
  { id: 1, name: 'Dr. Sarah Ahmed', nameAr: 'د. سارة أحمد', specialty: 'Cardiologist', specialtyAr: 'طبيبة قلب', patients: 124, email: 'sarah@clinic.com', phone: '+123456789', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 2, name: 'Dr. James Wilson', nameAr: 'د. جيمس ويلسون', specialty: 'Neurologist', specialtyAr: 'طبيب أعصاب', patients: 98, email: 'james@clinic.com', phone: '+123456780', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
  { id: 3, name: 'Dr. Amira Hassan', nameAr: 'د. أميرة حسن', specialty: 'Pediatrician', specialtyAr: 'طبيبة أطفال', patients: 156, email: 'amira@clinic.com', phone: '+123456781', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amira' },
  { id: 4, name: 'Dr. Robert Fox', nameAr: 'د. روبرت فوكس', specialty: 'Dermatologist', specialtyAr: 'طبيب جلدية', patients: 87, email: 'robert@clinic.com', phone: '+123456782', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert' },
];

export const DoctorManagement = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft"
    >
      {/* Table Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t('Doctor Management', 'إدارة الأطباء')}
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 font-arabic" dir="rtl">
            {t('Manage your medical staff and specialists', 'إدارة الطاقم الطبي والمتخصصين')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="relative">
            <HiOutlineSearch className={cn("absolute top-1/2 -translate-y-1/2 text-slate-400", isRTL ? "right-3.5" : "left-3.5")} size={18} />
            <input 
              type="text" 
              placeholder={t('Search doctor...', 'بحث عن طبيب...')}
              className={cn(
                "w-full sm:w-64 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white dark:focus:bg-slate-900 transition-all",
                isRTL ? "pr-10 pl-4" : "pl-10 pr-4"
              )}
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/30 transition-all active:scale-95">
            <HiOutlinePlus size={20} />
            <span>{t('Add Doctor', 'إضافة طبيب')}</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" dir={isRTL ? 'rtl' : 'ltr'}>
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Doctor Name', 'اسم الطبيب')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Specialty', 'التخصص')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Patients Count', 'عدد المرضى')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Contact Info', 'معلومات الاتصال')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Actions', 'الإجراءات')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {doctors.map((doctor) => (
              <tr key={doctor.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="py-5">
                  <div className="flex items-center gap-3">
                    <img src={doctor.avatar} alt={doctor.name} className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {t(doctor.name, doctor.nameAr)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        ID: #DOC-00{doctor.id}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <span className="px-3 py-1 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                    {t(doctor.specialty, doctor.specialtyAr)}
                  </span>
                </td>
                <td className="py-5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{doctor.patients}</span>
                    <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: `${(doctor.patients / 200) * 100}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary-500">
                        <HiOutlineMail size={14} />
                      </div>
                      <span className="text-xs font-medium">{doctor.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-medical-green">
                        <HiOutlinePhone size={14} />
                      </div>
                      <span className="text-xs font-medium">{doctor.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-all">
                      <HiOutlineEye size={18} />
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
  );
};

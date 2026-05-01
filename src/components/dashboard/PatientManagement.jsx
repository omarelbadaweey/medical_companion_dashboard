import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HiOutlineSearch, 
  HiOutlinePlus, 
  HiOutlineMail, 
  HiOutlinePhone,
  HiOutlineEye,
  HiOutlineTrash
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

const initialPatients = [
  { id: 1, name: 'Ahmed Hassan', nameAr: 'أحمد حسن', condition: 'Diabetes Type 2', conditionAr: 'سكري النوع الثاني', role: 'patient', email: 'ahmed@example.com', phone: '+123456789', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed' },
  { id: 2, name: 'Sara Ali', nameAr: 'سارة علي', condition: 'Hypertension', conditionAr: 'ضغط دم مرتفع', role: 'patient', email: 'sara@example.com', phone: '+123456780', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara' },
  { id: 3, name: 'Omar Khaled', nameAr: 'عمر خالد', condition: 'Asthma', conditionAr: 'ربو', role: 'patient', email: 'omar@example.com', phone: '+123456781', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omar' },
  { id: 4, name: 'Laila Mahmoud', nameAr: 'ليلى محمود', condition: 'Healthy', conditionAr: 'صحة جيدة', role: 'patient', email: 'laila@example.com', phone: '+123456782', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laila' },
];

export const PatientManagement = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const [patients, setPatients] = useState(initialPatients);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRoleChange = (patientId, newRole) => {
    setPatients(patients.map(p => 
      p.id === patientId ? { ...p, role: newRole } : p
    ));
  };

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    patient.nameAr.includes(searchTerm)
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft"
    >
      {/* Table Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t('Patients Management', 'إدارة المرضى')}
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 font-arabic" dir="rtl">
            {t('Manage your patients and their roles', 'إدارة سجلات المرضى وتحديد صلاحياتهم')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="relative">
            <HiOutlineSearch className={cn("absolute top-1/2 -translate-y-1/2 text-slate-400", isRTL ? "right-3.5" : "left-3.5")} size={18} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('Search patient...', 'بحث عن مريض...')}
              className={cn(
                "w-full sm:w-64 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-900 dark:text-white",
                isRTL ? "pr-10 pl-4" : "pl-10 pr-4"
              )}
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/30 transition-all active:scale-95">
            <HiOutlinePlus size={20} />
            <span>{t('Add Patient', 'إضافة مريض')}</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" dir={isRTL ? 'rtl' : 'ltr'}>
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Patient Name', 'اسم المريض')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Condition', 'الحالة')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Contact Info', 'معلومات الاتصال')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Role', 'الرتبة')}
              </th>
              <th className={cn("pb-4 text-xs font-bold uppercase tracking-wider text-slate-400", isRTL ? "text-right" : "text-left")}>
                {t('Actions', 'الإجراءات')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="py-5">
                  <div className="flex items-center gap-3">
                    <img src={patient.avatar} alt={patient.name} className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {t(patient.name, patient.nameAr)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        ID: #PAT-00{patient.id}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <span className="px-3 py-1 text-xs font-bold rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                    {t(patient.condition, patient.conditionAr)}
                  </span>
                </td>
                <td className="py-5">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary-500">
                        <HiOutlineMail size={14} />
                      </div>
                      <span className="text-xs font-medium">{patient.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-medical-green">
                        <HiOutlinePhone size={14} />
                      </div>
                      <span className="text-xs font-medium">{patient.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <select 
                    value={patient.role}
                    onChange={(e) => handleRoleChange(patient.id, e.target.value)}
                    className="py-1.5 px-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all cursor-pointer"
                  >
                    <option value="patient">{t('Patient', 'مريض')}</option>
                    <option value="doctor">{t('Doctor', 'دكتور')}</option>
                    <option value="nurse">{t('Nurse', 'ممرض')}</option>
                    <option value="admin">{t('Admin', 'مسؤول')}</option>
                  </select>
                </td>
                <td className="py-5">
                  <div className="flex items-center gap-2">
                    <Link 
                      to={`/patient/${patient.id}`}
                      className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-all flex items-center justify-center"
                      title={t('View Details', 'عرض التفاصيل')}
                    >
                      <HiOutlineEye size={18} />
                    </Link>
                    <button className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-all">
                      <HiOutlineTrash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredPatients.length === 0 && (
              <tr>
                <td colSpan="5" className="py-8 text-center text-slate-500 dark:text-slate-400">
                  {t('No patients found', 'لم يتم العثور على مرضى')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

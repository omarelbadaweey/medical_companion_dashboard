import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiOutlineArrowLeft,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineClipboardList,
  HiOutlineCalendar,
  HiOutlineHeart,
  HiOutlineExclamationCircle,
  HiOutlineBadgeCheck,
  HiOutlineUserCircle
} from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

// Extended mock data for the profile
const mockPatientsDb = {
  '1': {
    id: 1, name: 'Ahmed Hassan', nameAr: 'أحمد حسن', condition: 'Diabetes Type 2', conditionAr: 'سكري النوع الثاني', 
    email: 'ahmed@example.com', phone: '+123456789', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
    age: 45, gender: 'Male', genderAr: 'ذكر', bloodType: 'O+', weight: '82 kg', height: '175 cm',
    address: '123 Main St, Cairo', addressAr: '123 شارع الرئيسي، القاهرة',
    emergencyContact: '+198765432 (Wife)', emergencyContactAr: '+198765432 (الزوجة)',
    allergies: ['Penicillin', 'Peanuts'], allergiesAr: ['بنسلين', 'فول سوداني'],
    chronicDiseases: ['Diabetes Type 2', 'Mild Hypertension'], chronicDiseasesAr: ['سكري النوع الثاني', 'ارتفاع طفيف في ضغط الدم'],
    appointments: [
      { id: 101, date: '2023-11-15', doctor: 'Dr. Sarah Ahmed', doctorAr: 'د. سارة أحمد', type: 'Follow-up', typeAr: 'متابعة', status: 'Completed', statusAr: 'مكتمل' },
      { id: 102, date: '2023-12-20', doctor: 'Dr. James Wilson', doctorAr: 'د. جيمس ويلسون', type: 'Consultation', typeAr: 'استشارة', status: 'Upcoming', statusAr: 'قادم' }
    ]
  },
  '2': {
    id: 2, name: 'Sara Ali', nameAr: 'سارة علي', condition: 'Hypertension', conditionAr: 'ضغط دم مرتفع', 
    email: 'sara@example.com', phone: '+123456780', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara',
    age: 34, gender: 'Female', genderAr: 'أنثى', bloodType: 'A-', weight: '65 kg', height: '162 cm',
    address: '45 Nile St, Alexandria', addressAr: '45 شارع النيل، الإسكندرية',
    emergencyContact: '+112233445 (Brother)', emergencyContactAr: '+112233445 (الأخ)',
    allergies: ['Dust', 'Pollen'], allergiesAr: ['غبار', 'حبوب اللقاح'],
    chronicDiseases: ['Hypertension'], chronicDiseasesAr: ['ضغط دم مرتفع'],
    appointments: [
      { id: 201, date: '2023-10-05', doctor: 'Dr. Robert Fox', doctorAr: 'د. روبرت فوكس', type: 'Routine Checkup', typeAr: 'فحص دوري', status: 'Completed', statusAr: 'مكتمل' }
    ]
  }
};

export const PatientProfile = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  // Fallback data if patient ID is not found in mock DB
  const patient = mockPatientsDb[id] || mockPatientsDb['1'];

  const InfoCard = ({ icon: Icon, title, value, className }) => (
    <div className={cn("p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-start gap-4", className)}>
      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-primary-500 shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <p className="text-sm font-bold text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto animate-fade-in pb-20">
      
      {/* Back Navigation */}
      <div className="mb-6">
        <Link to="/patients" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <HiOutlineArrowLeft className={cn(isRTL && "rotate-180")} size={16} />
          <span>{t('Back to Patients', 'الرجوع للمرضى')}</span>
        </Link>
      </div>

      {/* Main Profile Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft p-6 md:p-8 mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img src={patient.avatar} alt={patient.name} className="w-24 h-24 rounded-2xl bg-slate-100 dark:bg-slate-800 object-cover border-4 border-white dark:border-slate-900 shadow-lg" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 border-4 border-white dark:border-slate-900 flex items-center justify-center text-white" title={t('Active Patient', 'مريض نشط')}>
                <HiOutlineBadgeCheck size={16} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                {t(patient.name, patient.nameAr)}
              </h1>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className="px-3 py-1 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                  ID: #PAT-00{patient.id}
                </span>
                <span className="px-3 py-1 text-xs font-bold rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  {t(patient.condition, patient.conditionAr)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="px-6 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              {t('Edit Profile', 'تعديل البروفايل')}
            </button>
            <button className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 shadow-lg shadow-primary-500/30 transition-all active:scale-95">
              {t('Schedule Appt', 'حجز موعد')}
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Vitals & Info */}
        <motion.div 
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8"
        >
          {/* Vitals Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <HiOutlineHeart className="text-medical-red" />
              {t('Vitals & Measurements', 'القياسات الحيوية')}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <InfoCard icon={HiOutlineHeart} title={t('Blood Type', 'فصيلة الدم')} value={patient.bloodType} className="col-span-1" />
              <InfoCard icon={HiOutlineUserCircle} title={t('Age', 'العمر')} value={`${patient.age} ${t('Years', 'سنة')}`} className="col-span-1" />
              <InfoCard icon={HiOutlineUserCircle} title={t('Weight', 'الوزن')} value={patient.weight} className="col-span-1" />
              <InfoCard icon={HiOutlineUserCircle} title={t('Height', 'الطول')} value={patient.height} className="col-span-1" />
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <HiOutlineLocationMarker className="text-primary-500" />
              {t('Contact Information', 'بيانات التواصل')}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <HiOutlinePhone size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('Phone Number', 'رقم الهاتف')}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white" dir="ltr">{patient.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <HiOutlineMail size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('Email Address', 'البريد الإلكتروني')}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{patient.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
                  <HiOutlineLocationMarker size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('Home Address', 'عنوان المنزل')}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{t(patient.address, patient.addressAr)}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30">
              <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mb-1 flex items-center gap-2">
                <HiOutlineExclamationCircle />
                {t('Emergency Contact', 'طوارئ')}
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white" dir="ltr">
                {t(patient.emergencyContact, patient.emergencyContactAr)}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Medical History & Appointments */}
        <motion.div 
          initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Medical History */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <HiOutlineClipboardList className="text-blue-500" />
              {t('Medical History', 'التاريخ المرضي')}
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Allergies */}
              <div className="p-5 rounded-2xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400 mb-3">
                  {t('Allergies', 'الحساسية')}
                </h4>
                <ul className="space-y-2">
                  {(isRTL ? patient.allergiesAr : patient.allergies).map((allergy, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                      {allergy}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Chronic Diseases */}
              <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                <h4 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-3">
                  {t('Chronic Diseases', 'الأمراض المزمنة')}
                </h4>
                <ul className="space-y-2">
                  {(isRTL ? patient.chronicDiseasesAr : patient.chronicDiseases).map((disease, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                      {disease}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Recent Appointments */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HiOutlineCalendar className="text-purple-500" />
                {t('Recent Appointments', 'المواعيد الأخيرة')}
              </h3>
              <button className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline">
                {t('View All', 'عرض الكل')}
              </button>
            </div>

            <div className="space-y-4">
              {patient.appointments.map((appt) => (
                <div key={appt.id} className="flex items-start sm:items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex flex-col items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase">
                      {new Date(appt.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-lg font-black text-purple-700 dark:text-purple-300 leading-tight">
                      {new Date(appt.date).getDate()}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {t(appt.type, appt.typeAr)}
                    </p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {t('with', 'مع')} {t(appt.doctor, appt.doctorAr)}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <span className={cn(
                      "px-3 py-1 text-xs font-bold rounded-lg",
                      appt.status === 'Completed' 
                        ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                        : "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                    )}>
                      {t(appt.status, appt.statusAr)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

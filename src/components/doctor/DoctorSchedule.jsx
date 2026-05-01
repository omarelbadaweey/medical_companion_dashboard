import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineVideoCamera, 
  HiOutlineSearch, 
  HiOutlineCalendar, 
  HiOutlineClock,
  HiOutlineDocumentText
} from 'react-icons/hi';
import { cn } from '../../utils/cn';

const AppointmentCard = ({ id, time, duration, patientAr, patientEn, typeAr, typeEn, status, isActive, onClick, delay }) => {
  const isCompleted = status === 'Completed';

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="relative flex gap-6 pb-8 last:pb-0 group cursor-pointer"
      onClick={() => onClick(id)}
    >
      {/* Timeline Line and Dot */}
      <div className="absolute left-[7px] top-2 bottom-0 w-[2px] bg-slate-100 dark:bg-slate-800 last:hidden"></div>
      <div className={cn(
        "relative z-10 w-4 h-4 rounded-full mt-2 ring-4 ring-white dark:ring-slate-950 transition-all duration-300",
        isActive ? "bg-primary-500 scale-125 shadow-[0_0_10px_rgba(59,130,246,0.5)]" : isCompleted ? "bg-medical-green" : "bg-slate-300"
      )}></div>

      {/* Card */}
      <div className={cn(
        "flex-1 p-6 rounded-3xl border transition-all duration-300",
        isActive 
          ? "bg-blue-50/80 dark:bg-blue-900/20 border-primary-300 shadow-md transform -translate-y-1" 
          : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 shadow-sm"
      )}>
        <div className="flex justify-between items-start mb-4">
          <div className={cn(
            "flex items-center gap-2 font-bold text-sm transition-colors",
            isActive ? "text-primary-600 dark:text-primary-400" : "text-slate-500 dark:text-slate-400"
          )}>
            <HiOutlineClock size={18} />
            <span>{time}</span>
            <span className="opacity-50">• {duration}</span>
          </div>
          
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all",
            isCompleted ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600",
            isActive && "ring-2 ring-primary-500/20"
          )}>
            {isCompleted ? '✓' : 'ⓘ'} {status}
          </span>
        </div>

        <div className="mb-4">
          <h4 className={cn(
            "text-xl font-bold mb-1 font-arabic transition-colors",
            isActive ? "text-primary-900 dark:text-primary-100" : "text-slate-900 dark:text-white"
          )}>
            {patientAr}
          </h4>
          <p className={cn(
            "text-sm font-medium transition-colors",
            isActive ? "text-primary-600/70 dark:text-primary-300/70" : "text-slate-400"
          )}>
            {patientEn}
          </p>
        </div>

        <div className="flex justify-between items-end h-10">
          <div>
            <p className={cn(
              "text-xs font-bold font-arabic transition-colors",
              isActive ? "text-primary-700 dark:text-primary-300" : "text-slate-500 dark:text-slate-400"
            )}>
              {typeAr}
            </p>
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
              {typeEn}
            </p>
          </div>
          
          {isActive && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary-600 text-white text-xs font-bold shadow-lg shadow-primary-500/30 active:scale-95 transition-all"
            >
              <HiOutlineDocumentText size={16} />
              View Details
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const DoctorSchedule = () => {
  const [activeId, setActiveId] = React.useState(3);

  const appointments = [
    { 
      id: 1, time: '09:00', duration: '30 min', 
      patientAr: 'أحمد عبدالله', patientEn: 'Ahmed Abdullah', 
      typeAr: 'استشارة عامة', typeEn: 'General Consultation', 
      status: 'Completed' 
    },
    { 
      id: 2, time: '09:45', duration: '20 min', 
      patientAr: 'فاطمة محمد', patientEn: 'Fatima Mohammed', 
      typeAr: 'متابعة', typeEn: 'Follow-up', 
      status: 'Completed' 
    },
    { 
      id: 3, time: '10:30', duration: '45 min', 
      patientAr: 'خالد حسن', patientEn: 'Khaled Hassan', 
      typeAr: 'فحص دوري', typeEn: 'Routine Check', 
      status: 'In Progress' 
    },
  ];

  return (
    <div className="mt-8">
      {/* ... previous code ... */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
        <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-primary-600 text-white font-bold shadow-lg shadow-primary-500/40 hover:bg-primary-700 transition-all active:scale-95">
          <HiOutlineVideoCamera size={22} />
          <span className="font-arabic">بدء الاستشارة • Start Consultation</span>
        </button>
        
        <div className="relative w-full sm:flex-1">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="research...."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 shadow-sm"
          />
        </div>
      </div>

      {/* Schedule Container */}
      <div className="p-8 bg-white/60 dark:bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Daily Schedule
          </h2>
          <div className="flex flex-col items-end">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 shadow-sm">
              <HiOutlineCalendar size={18} />
              View Calendar
            </button>
            <p className="text-xs font-bold text-slate-400 mt-2 font-arabic" dir="rtl">
              الجدول اليومي - الاثنين، 9 مارس 2026
            </p>
          </div>
        </div>

        <div className="max-w-2xl">
          {appointments.map((apt, index) => (
            <AppointmentCard 
              key={apt.id} 
              {...apt} 
              isActive={activeId === apt.id}
              onClick={setActiveId}
              delay={index * 0.15} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

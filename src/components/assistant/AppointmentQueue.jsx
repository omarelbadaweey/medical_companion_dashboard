import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineUser, 
  HiOutlineSearch, 
  HiOutlineDocumentText,
  HiOutlineDotsHorizontal
} from 'react-icons/hi';
import { cn } from '../../utils/cn';

const QueueItem = ({ id, code, time, patientAr, patientEn, doctorAr, typeAr, typeEn, status, delay }) => {
  const isWaiting = status === 'Waiting';
  const isInProgress = status === 'In Progress';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm mb-4 transition-all"
    >
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
          <HiOutlineUser size={28} />
        </div>

        <div className="flex-1">
          {/* Header Row */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-primary-600">{code}</span>
              <span className="text-sm font-bold text-slate-300 dark:text-slate-600">•</span>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">{time}</span>
            </div>
            
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1",
              isWaiting ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"
            )}>
              {isWaiting ? '🕒' : 'ⓘ'} {status}
            </span>
          </div>

          {/* Patient Name */}
          <div className="mb-3">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white font-arabic">{patientAr}</h4>
            <p className="text-xs font-medium text-slate-400">{patientEn}</p>
          </div>

          {/* Info Details */}
          <div className="space-y-1 mb-4 text-xs font-bold">
            <p className="text-slate-500 dark:text-slate-400">
              <span className="text-slate-400 dark:text-slate-500">Doctor: </span>
              <span className="font-arabic">{doctorAr}</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              <span className="text-slate-400 dark:text-slate-500">Type: </span>
              <span className="font-arabic">{typeAr}</span>
              <span className="text-slate-300 dark:text-slate-600 mx-2">•</span>
              <span>{typeEn}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-bold hover:bg-primary-700 transition-all active:scale-95 shadow-md shadow-primary-500/20">
              Call Patient
            </button>
            <button className="flex-1 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
              Reschedule
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const AppointmentQueue = () => {
  const queue = [
    { 
      id: 1, code: 'A-101', time: '09:30', 
      patientAr: 'عمر سعيد', patientEn: 'Omar Saeed', 
      doctorAr: 'د. أحمد محمد', 
      typeAr: 'استشارة عامة', typeEn: 'General Consultation', 
      status: 'Waiting' 
    },
    { 
      id: 2, code: 'B-205', time: '10:00', 
      patientAr: 'ليلى حسن', patientEn: 'Layla Hassan', 
      doctorAr: 'د. فاطمة علي', 
      typeAr: 'طب الأطفال', typeEn: 'Pediatrics', 
      status: 'In Progress' 
    },
    { 
      id: 3, code: 'A-102', time: '10:30', 
      patientAr: 'يوسف خالد', patientEn: 'Youssef Khaled', 
      doctorAr: 'د. أحمد محمد', 
      typeAr: 'متابعة', typeEn: 'Follow-up', 
      status: 'Waiting' 
    },
  ];

  return (
    <div className="p-8 bg-white dark:bg-slate-950 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-soft w-full">
      {/* ... previous header code ... */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
            <HiOutlineDocumentText size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Appointment Queue
            </h2>
            <p className="text-xs font-bold text-slate-400 font-arabic mt-1">
              قائمة المواعيد اليوم
            </p>
          </div>
        </div>

        <div className="relative">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="research...."
            className="pl-10 pr-4 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Queue List */}
      <div className="w-full">
        {queue.map((item, index) => (
          <QueueItem key={item.id} {...item} delay={index * 0.1} />
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineUserAdd,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlinePaperAirplane,
  HiOutlineViewGrid
} from 'react-icons/hi';
import { cn } from '../../utils/cn';

const InputField = ({ label, labelAr, placeholder, icon: Icon, type = "text" }) => (
  <div className="flex flex-col gap-2">
    <div className="flex justify-between items-center px-1">
      <label className="text-sm font-bold text-slate-700 dark:text-slate-200">{label}</label>
      <label className="text-sm font-bold text-slate-500 dark:text-slate-400 font-arabic">{labelAr}</label>
    </div>
    <div className="relative">
      {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />}
      <input
        type={type}
        placeholder={placeholder}
        className={cn(
          "w-full py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm",
          Icon ? "pl-12 pr-4" : "px-4"
        )}
      />
    </div>
  </div>
);

export const PatientRegistration = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-soft w-full"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary-600">
          <HiOutlineUserAdd size={30} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            New Patient Registration
          </h2>
          <p className="text-sm font-bold text-slate-400 font-arabic mt-1">
            تسجيل مريض جديد
          </p>
        </div>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <InputField
          label="Full Name (English)"
          labelAr="الاسم الكامل (عربي)"
          placeholder="John Doe"
        />
        <InputField
          label="Arabic Name"
          labelAr="الاسم الكامل (عربي)"
          placeholder="أحمد محمد"
        />

        <InputField
          label="National ID"
          labelAr="الرقم القومي"
          placeholder="patient@example.com"
          icon={HiOutlineMail}
        />
        <InputField
          label="Phone Number"
          labelAr="رقم الهاتف"
          placeholder="+966 50 123 4567"
          icon={HiOutlinePhone}
        />

        <div className="md:col-span-2">
          <InputField
            label="Doctor Specialty"
            labelAr="تخصص الدكتور"
            placeholder=""
          />
        </div>

        <InputField
          label="Appointment Date"
          labelAr="تاريخ الموعد"
          placeholder=""
          icon={HiOutlineCalendar}
          type="date"
        />
        <InputField
          label="Appointment Time"
          labelAr="وقت الموعد"
          placeholder="تعديل"
          icon={HiOutlineClock}
          type="time"
        />

        <div className="md:col-span-2 flex flex-col gap-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-200">Notes</label>
            <label className="text-sm font-bold text-slate-500 dark:text-slate-400 font-arabic">ملاحظات</label>
          </div>
          <textarea
            placeholder="Additional notes or medical history..."
            className="w-full p-4 h-32 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm resize-none"
          ></textarea>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button className="flex items-center justify-center gap-3 py-4 px-12 rounded-2xl bg-primary-600 text-white font-bold shadow-lg shadow-primary-500/40 hover:bg-primary-700 transition-all active:scale-95">
          <HiOutlinePaperAirplane className="rotate-90" size={20} />
          <span className="font-arabic">Register Patient • تسجيل المريض</span>
        </button>
      </div>
    </motion.div>
  );
};

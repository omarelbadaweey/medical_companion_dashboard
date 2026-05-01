import React from 'react';
import { PatientManagement } from '../dashboard/PatientManagement';
import { DashboardHeader } from '../dashboard/DashboardHeader';
import { useLanguage } from '../../context/LanguageContext';

export const PatientsPage = () => {
  const { t } = useLanguage();
  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto animate-fade-in pb-20">
      <DashboardHeader 
        title={t('Patients Management', 'إدارة المرضى')} 
        subtitleAr="لوحة تحكم إدارة المرضى وصلاحياتهم" 
      />
      <div className="mt-8">
        <PatientManagement />
      </div>
    </div>
  );
};

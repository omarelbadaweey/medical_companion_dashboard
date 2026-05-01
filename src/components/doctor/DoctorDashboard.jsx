import { DoctorHero } from './DoctorHero';
import { DoctorStats } from './DoctorStats';
import { DoctorSchedule } from './DoctorSchedule';

export const DoctorDashboard = () => {
  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1200px] mx-auto animate-fade-in pb-20">
      <DoctorHero />
      <DoctorStats />
      <DoctorSchedule />
    </div>
  );
};

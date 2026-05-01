import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './components/dashboard/Dashboard'
import { DoctorDashboard } from './components/doctor/DoctorDashboard'
import { AssistantDashboard } from './components/assistant/AssistantDashboard'
import { PatientsPage } from './components/patient/PatientsPage'
import { PatientProfile } from './components/patient/PatientProfile'
import { SuperAdminPage } from './components/admin/SuperAdminPage'
import { useLanguage } from './context/LanguageContext'
import { cn } from './utils/cn'

function App() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <div className={cn(
      "min-h-screen",
      "bg-slate-50 dark:bg-slate-950",
      "text-slate-900 dark:text-slate-100",
      isRTL ? "font-arabic" : "font-sans"
    )}>
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <main className={cn(
        "min-h-screen transition-all duration-300 pb-12",
        isRTL ? "lg:mr-72" : "lg:ml-72"
      )}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/doctors" element={<DoctorDashboard />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/patient/:id" element={<PatientProfile />} />
          <Route path="/super-admin" element={<SuperAdminPage />} />
          <Route path="/assistant" element={<AssistantDashboard />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

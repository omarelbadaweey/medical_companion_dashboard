import React from 'react'
import { motion } from 'framer-motion'
import { RiArrowUpLine, RiUser3Line, RiGroupLine, RiMoneyDollarCircleLine, RiCalendarCheckLine } from 'react-icons/ri'
import { useTheme } from '../../context/ThemeContext'
import { cn } from '../../utils/cn'

const iconMap = {
  doctors: RiUser3Line,
  patients: RiGroupLine,
  revenue: RiMoneyDollarCircleLine,
  appointments: RiCalendarCheckLine,
}

const colorMap = {
  doctors: {
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    icon: 'text-blue-500',
    gradient: 'from-blue-400 to-blue-600',
  },
  patients: {
    bg: 'bg-purple-50 dark:bg-purple-500/10',
    icon: 'text-purple-500',
    gradient: 'from-purple-400 to-purple-600',
  },
  revenue: {
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    icon: 'text-emerald-500',
    gradient: 'from-emerald-400 to-emerald-600',
  },
  appointments: {
    bg: 'bg-orange-50 dark:bg-orange-500/10',
    icon: 'text-orange-500',
    gradient: 'from-orange-400 to-orange-600',
  },
}

export const StatCard = ({ 
  title, 
  titleAr, 
  value, 
  growth, 
  type = 'doctors',
  index = 0 
}) => {
  const { isRTL } = useTheme()
  const Icon = iconMap[type]
  const colors = colorMap[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: 0.2 + (index * 0.1), 
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2 }
      }}
      className={cn(
        "relative overflow-hidden",
        "bg-white dark:bg-slate-800",
        "rounded-2xl p-6",
        "shadow-card dark:shadow-none",
        "border border-slate-100 dark:border-slate-700",
        "transition-all duration-300",
        "hover:shadow-card-hover dark:hover:border-slate-600"
      )}
    >
      {/* Background gradient decoration */}
      <div className={cn(
        "absolute top-0 right-0 w-32 h-32 opacity-5",
        "bg-gradient-to-br",
        colors.gradient,
        "rounded-full blur-3xl transform translate-x-8 -translate-y-8"
      )} />
      
      <div className="relative z-10">
        {/* Header with icon */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <p 
              className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 font-arabic"
              dir="rtl"
            >
              {titleAr}
            </p>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              colors.bg
            )}
          >
            <Icon className={cn("w-6 h-6", colors.icon)} />
          </motion.div>
        </div>

        {/* Value */}
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {value}
          </h3>
        </div>

        {/* Growth indicator */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + (index * 0.1), duration: 0.3 }}
          className="flex items-center gap-1.5 mt-3"
        >
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10">
            <RiArrowUpLine className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {growth}
            </span>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500">
            {isRTL ? 'من الشهر الماضي' : 'from last month'}
          </span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default StatCard

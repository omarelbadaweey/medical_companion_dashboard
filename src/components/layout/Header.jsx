import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'
import { cn } from '../../utils/cn'

export const Header = () => {
  const { isRTL } = useTheme()

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="mb-8"
    >
      <div className="flex flex-col gap-1">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className={cn(
            "text-3xl font-bold tracking-tight",
            "text-slate-900 dark:text-white"
          )}
        >
          Admin Overview
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className={cn(
            "text-lg",
            "text-slate-500 dark:text-slate-400",
            "font-arabic"
          )}
          dir="rtl"
        >
          لوحة التحكم الإدارية - نظرة شاملة
        </motion.p>
      </div>
    </motion.header>
  )
}

export default Header

'use client'

import { MotionSection, fadeInUp } from '@/components/motion-provider'

interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
}

export function SectionWrapper({ children, className = '' }: SectionWrapperProps) {
  return (
    <MotionSection
      {...fadeInUp}
      className={`px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 ${className}`}
    >
      {children}
    </MotionSection>
  )
}

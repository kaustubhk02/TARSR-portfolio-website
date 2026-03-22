'use client'

import { MotionDiv, staggerItem } from '@/components/motion-provider'

interface TechBadgeProps {
  label: string
  category?: string
}

export function TechBadge({ label, category }: TechBadgeProps) {
  return (
    <MotionDiv
      {...staggerItem}
      className="inline-block px-3 py-1.5 rounded-full bg-card border border-border hover:border-primary/50 transition-colors duration-300"
    >
      {category && (
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
          {category} •{' '}
        </span>
      )}
      <span className="text-xs sm:text-sm text-foreground/90">{label}</span>
    </MotionDiv>
  )
}

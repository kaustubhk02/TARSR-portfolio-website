'use client'

import { MotionDiv, staggerContainer, staggerItem } from '@/components/motion-provider'

interface TimelineStep {
  label: string
  description?: string
}

interface TimelineProps {
  steps: TimelineStep[]
}

export function Timeline({ steps }: TimelineProps) {
  return (
    <MotionDiv {...staggerContainer} className="space-y-6">
      {steps.map((step, index) => (
        <MotionDiv
          key={index}
          {...staggerItem}
          className="flex gap-4"
        >
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-primary border border-primary/50" />
            {index < steps.length - 1 && (
              <div className="w-0.5 h-12 bg-gradient-to-b from-primary/50 to-primary/0 mt-2" />
            )}
          </div>
          <div className="pb-6">
            <h4 className="font-semibold text-foreground uppercase tracking-wide text-sm">
              {step.label}
            </h4>
            {step.description && (
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {step.description}
              </p>
            )}
          </div>
        </MotionDiv>
      ))}
    </MotionDiv>
  )
}

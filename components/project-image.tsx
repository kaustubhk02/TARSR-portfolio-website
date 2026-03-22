'use client'

import { MotionDiv, fadeIn } from '@/components/motion-provider'
import Image from 'next/image'

interface ProjectImageProps {
  src: string
  alt: string
  title: string
  caption: string
  className?: string
}

export function ProjectImage({
  src,
  alt,
  title,
  caption,
  className = '',
}: ProjectImageProps) {
  return (
    <MotionDiv {...fadeIn} className={`space-y-3 ${className}`}>
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border bg-card/50">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={false}
        />
      </div>
      <div className="space-y-1">
        <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide">
          {title}
        </h4>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {caption}
        </p>
      </div>
    </MotionDiv>
  )
}

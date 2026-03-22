'use client'

import { MotionDiv, staggerContainer, staggerItem } from '@/components/motion-provider'
import Image from 'next/image'

interface GalleryItem {
  src: string
  alt: string
  title: string
  caption: string
}

interface GalleryGridProps {
  items: GalleryItem[]
  columns?: number
}

export function GalleryGrid({ items, columns = 3 }: GalleryGridProps) {
  const gridCols = `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns}`

  return (
    <MotionDiv
      {...staggerContainer}
      className={`grid ${gridCols} gap-6`}
    >
      {items.map((item, index) => (
        <MotionDiv
          key={index}
          {...staggerItem}
          className="group cursor-pointer"
        >
          <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-border bg-card/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority={false}
            />
          </div>
          <div className="mt-4 space-y-2">
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {item.caption}
            </p>
          </div>
        </MotionDiv>
      ))}
    </MotionDiv>
  )
}

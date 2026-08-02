'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer, viewportOnce } from '@/lib/animation'

type As = 'div' | 'section' | 'ul' | 'li'

interface RevealProps {
  children: ReactNode
  className?: string
  stagger?: boolean
  as?: As
}

/**
 * Subtle scroll-reveal wrapper. Use `stagger` on a parent and plain
 * <Reveal> children (or RevealItem) to cascade the animation.
 */
export function Reveal({ children, className, stagger, as = 'div' }: RevealProps) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={stagger ? staggerContainer : fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  )
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: As
}) {
  const MotionTag = motion[as]
  return (
    <MotionTag className={className} variants={fadeIn}>
      {children}
    </MotionTag>
  )
}

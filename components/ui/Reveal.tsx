'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type As = 'div' | 'section' | 'ul' | 'li'

interface RevealProps {
  children: ReactNode
  className?: string
  stagger?: boolean
  as?: As
}

/**
 * Subtle scroll-reveal wrapper (CSS transitions + IntersectionObserver).
 * Use `stagger` on a parent and <RevealItem> children to cascade the animation.
 */
export function Reveal({ children, className, stagger, as = 'div' }: RevealProps) {
  const Tag = as as ElementType
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -100px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={cn(stagger ? 'reveal-stagger' : 'reveal', className)}>
      {children}
    </Tag>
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
  const Tag = as as ElementType
  return <Tag className={cn('reveal-item', className)}>{children}</Tag>
}

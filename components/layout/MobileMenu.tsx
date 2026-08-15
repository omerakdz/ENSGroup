'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { navItems } from '@/constants/navigation'
import { isActivePath } from '@/lib/navigation'
import { cn } from '@/lib/utils'
import { GoldButton } from '@/components/ui/GoldButton'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  pathname: string
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ backgroundColor: '#111111' }}
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Full background overlay */}
          <div className="absolute inset-0" style={{ backgroundColor: '#111111' }} />
          
          <div className="relative flex h-20 items-center justify-between border-b border-border px-4 sm:px-6">
            <span className="font-serif text-lg text-foreground">Menu</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Menu sluiten"
              className="flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:text-gold"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="relative flex flex-col gap-1 px-4 sm:px-6" style={{ backgroundColor: '#111111' }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'border-b border-border py-4 font-serif text-2xl transition-colors',
                  isActivePath(pathname, item.href) ? 'text-gold' : 'text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
            <GoldButton href="/contact" onClick={onClose} className="mt-8">
              Offerte aanvragen
            </GoldButton>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

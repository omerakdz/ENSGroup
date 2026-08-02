'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useScroll } from '@/hooks/useScroll'

/**
 * Encapsulates navbar UI state: scroll appearance, mobile menu open/close,
 * body scroll locking and auto-closing the menu on route change.
 */
export function useNavbar() {
  const scrolled = useScroll(24)
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return { scrolled, pathname, menuOpen, openMenu, closeMenu, toggleMenu }
}

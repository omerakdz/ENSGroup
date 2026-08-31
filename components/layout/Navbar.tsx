'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'
import { navItems } from '@/constants/navigation'
import { useNavbar } from '@/hooks/useNavbar'
import { isActivePath } from '@/lib/navigation'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { GoldButton } from '@/components/ui/GoldButton'
import { MobileMenu } from '@/components/layout/MobileMenu'

export function Navbar() {
  const { scrolled, pathname, menuOpen, openMenu, closeMenu } = useNavbar()

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'border-b border-border bg-background/95 backdrop-blur' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo showText={true} size={56} />

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'text-sm tracking-wide transition-colors hover:text-gold',
                  isActivePath(pathname, item.href) ? 'text-gold' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <GoldButton href="/contact" className="px-5 py-2.5">
            Offerte aanvragen
          </GoldButton>
        </div>

        <button
          type="button"
          onClick={openMenu}
          aria-label="Menu openen"
          className="flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:text-gold md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </header>
  )
}

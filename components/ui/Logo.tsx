import Image from 'next/image'
import Link from 'next/link'
import { company } from '@/constants/company'
import { cn } from '@/lib/utils'

export function Logo({ className, size = 44, showText = true }: { className?: string; size?: number; showText?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${company.name} — home`}
      className={cn('inline-flex items-center gap-3', className)}
    >
      <Image
        src={company.logo || '/placeholder.svg'}
        alt={`${company.name} logo`}
        width={size}
        height={size}
        className="rounded-xl object-contain opacity-85"
        style={{ width: size, height: size }}
        priority
      />
      {showText && (
        <span className="font-serif text-lg tracking-wide text-foreground">{company.name}</span>
      )}
    </Link>
  )
}

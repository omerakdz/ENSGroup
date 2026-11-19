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
        width={581}
        height={388}
        sizes="160px"
        className="object-contain"
        style={{ height: size, width: 'auto' }}
        priority
      />
      {showText && (
        <span className="font-serif text-lg tracking-wide text-foreground">{company.name}</span>
      )}
    </Link>
  )
}

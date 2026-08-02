import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'solid' | 'outline'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  solid: 'bg-gold text-gold-foreground shadow-sm shadow-black/40 hover:bg-gold-soft',
  outline: 'border border-gold/60 text-gold hover:bg-gold hover:text-gold-foreground',
}

interface GoldButtonBaseProps {
  variant?: Variant
  className?: string
}

type LinkProps = GoldButtonBaseProps & { href: string } & Omit<ComponentProps<typeof Link>, 'href' | 'className'>
type ButtonProps = GoldButtonBaseProps & { href?: undefined } & ComponentProps<'button'>

export function GoldButton(props: LinkProps | ButtonProps) {
  const { variant = 'solid', className, ...rest } = props

  if ('href' in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as LinkProps
    return (
      <Link href={href} className={cn(base, variants[variant], className)} {...linkRest} />
    )
  }

  return <button className={cn(base, variants[variant], className)} {...(rest as ButtonProps)} />
}

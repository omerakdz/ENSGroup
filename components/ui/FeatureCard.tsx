import type { Feature } from '@/types'

export function FeatureCard({ feature }: { feature: Feature }) {
  const { icon: Icon, title, description } = feature
  return (
    <div className="flex flex-col gap-4">
      <span className="flex h-12 w-12 items-center justify-center rounded-md border border-gold/30 bg-card text-gold">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

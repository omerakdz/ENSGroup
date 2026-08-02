import type { Service } from '@/types'

export function ServiceCard({ service }: { service: Service }) {
  const { icon: Icon, title, description } = service
  return (
    <article className="group flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-6 transition-colors duration-300 hover:border-gold/50">
      <span className="flex h-12 w-12 items-center justify-center rounded-md bg-muted text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-foreground">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-serif text-xl text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </article>
  )
}

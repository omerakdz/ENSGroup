interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-36 sm:px-6">
        {eyebrow ? (
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="mt-4 max-w-3xl text-balance font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  )
}

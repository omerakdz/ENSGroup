import Image from 'next/image'
import type { Project } from '@/types'

export function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, image } = project
  return (
    <figure className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-card">
      <Image
        src={image || '/placeholder.svg'}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          {category}
        </span>
        <p className="mt-1 font-serif text-lg text-foreground">{title}</p>
        <p className="mt-1 text-sm leading-snug text-muted-foreground">{description}</p>
      </figcaption>
    </figure>
  )
}

import { projects } from '@/constants/services'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { GoldButton } from '@/components/ui/GoldButton'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function ProjectsSection({ limit, showCta = true }: { limit?: number; showCta?: boolean }) {
  const items = limit ? projects.slice(0, limit) : projects

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionTitle
          eyebrow="Realisaties"
          title="Een greep uit onze projecten"
          description="Een selectie van recent uitgevoerd werk. Elk project weerspiegelt onze aandacht voor detail en afwerking."
        />
        {showCta ? (
          <GoldButton href="/projecten" variant="outline" className="shrink-0">
            Alle projecten
          </GoldButton>
        ) : null}
      </div>

      <Reveal stagger className="mt-14 flex flex-wrap justify-center gap-6">
        {items.map((project) => (
          <RevealItem
            key={project.title}
            className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <ProjectCard project={project} />
          </RevealItem>
        ))}
      </Reveal>
    </section>
  )
}

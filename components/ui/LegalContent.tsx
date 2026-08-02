import type { LegalSection } from '@/constants/legal'

export function LegalContent({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-serif text-xl text-foreground">{section.title}</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}

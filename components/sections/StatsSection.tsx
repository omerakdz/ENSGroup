'use client'

import { stats } from '@/constants/stats'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function StatsSection() {
    return (
        <section className="border-y border-border bg-gradient-to-b from-background via-gold/5 to-background">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <Reveal stagger className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat, index) => (
                        <RevealItem key={index}>
                            <div className="text-center">
                                <div className="font-serif text-4xl font-bold text-gold sm:text-5xl">
                                    {stat.value}
                                </div>
                                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                                    {stat.label}
                                </div>
                            </div>
                        </RevealItem>
                    ))}
                </Reveal>
            </div>
        </section>
    )
}

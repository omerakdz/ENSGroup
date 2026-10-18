'use client'

import { CheckCircle2 } from 'lucide-react'
import { useContactForm } from '@/hooks/useContactForm'
import { cn } from '@/lib/utils'
import { GoldButton } from '@/components/ui/GoldButton'

const fieldClass =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'

export function ContactForm() {
  const { form, status, onSubmit } = useContactForm()
  const {
    register,
    formState: { errors },
  } = form

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-gold/40 bg-card p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-gold" aria-hidden="true" />
        <h3 className="font-serif text-xl text-foreground">Bedankt voor uw aanvraag</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          We hebben uw offerte-aanvraag goed ontvangen en nemen zo snel mogelijk contact met u op.
        </p>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          U ontvangt een bevestiging per e-mail. Vindt u die niet in uw inbox? Controleer dan ook
          uw spam- of ongewenste e-mail.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-2 block text-sm text-foreground">
            Voornaam
          </label>
          <input
            id="firstName"
            type="text"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            className={cn(fieldClass, errors.firstName && 'border-red-500')}
            {...register('firstName', { required: 'Vul uw voornaam in' })}
          />
          {errors.firstName ? (
            <p className="mt-1.5 text-xs text-red-400">{errors.firstName.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="lastName" className="mb-2 block text-sm text-foreground">
            Achternaam
          </label>
          <input
            id="lastName"
            type="text"
            autoComplete="family-name"
            aria-invalid={!!errors.lastName}
            className={cn(fieldClass, errors.lastName && 'border-red-500')}
            {...register('lastName', { required: 'Vul uw achternaam in' })}
          />
          {errors.lastName ? (
            <p className="mt-1.5 text-xs text-red-400">{errors.lastName.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-foreground">
          E-mailadres
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={cn(fieldClass, errors.email && 'border-red-500')}
          placeholder="naam@voorbeeld.be"
          {...register('email', {
            required: 'Vul uw e-mailadres in',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Ongeldig e-mailadres' },
          })}
        />
        {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p> : null}
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm text-foreground">
          Onderwerp
        </label>
        <input
          id="subject"
          type="text"
          aria-invalid={!!errors.subject}
          className={cn(fieldClass, errors.subject && 'border-red-500')}
          placeholder="Bv. Renovatie badkamer, Gevelwerken, ..."
          {...register('subject', { required: 'Vul een onderwerp in' })}
        />
        {errors.subject ? (
          <p className="mt-1.5 text-xs text-red-400">{errors.subject.message}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm text-foreground">
          Beschrijving van de werken
        </label>
        <textarea
          id="description"
          rows={6}
          aria-invalid={!!errors.description}
          className={cn(fieldClass, 'resize-none', errors.description && 'border-red-500')}
          placeholder="Vertel ons meer over uw project, de gewenste werken en uw planning..."
          {...register('description', { required: 'Vul een beschrijving in' })}
        />
        {errors.description ? (
          <p className="mt-1.5 text-xs text-red-400">{errors.description.message}</p>
        ) : null}
      </div>

      {status === 'error' ? (
        <p className="text-sm text-red-400">
          Verzenden mislukt. Probeer het later opnieuw of contacteer ons rechtstreeks.
        </p>
      ) : null}

      <GoldButton type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? 'Bezig met verzenden...' : 'Verzenden'}
      </GoldButton>
    </form>
  )
}

'use client'

import { CheckCircle2 } from 'lucide-react'
import { useContactForm } from '@/hooks/useContactForm'
import { cn } from '@/lib/utils'
import { GoldButton } from '@/components/ui/GoldButton'

const fieldClass =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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
        <h3 className="font-serif text-xl text-foreground">Bedankt voor uw bericht</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          We hebben uw aanvraag goed ontvangen en nemen zo snel mogelijk contact met u op.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-foreground">
            Naam
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={cn(fieldClass, errors.name && 'border-red-500')}
            placeholder="Uw naam"
            {...register('name', { required: 'Vul uw naam in' })}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm text-foreground">
            Telefoon
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            placeholder="+32 ..."
            {...register('phone')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-foreground">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={cn(fieldClass, errors.email && 'border-red-500')}
          placeholder="uw@email.be"
          {...register('email', {
            required: 'Vul uw e-mailadres in',
            pattern: { value: emailPattern, message: 'Ongeldig e-mailadres' },
          })}
        />
        {errors.email ? (
          <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-foreground">
          Bericht
        </label>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          className={cn(fieldClass, 'resize-none', errors.message && 'border-red-500')}
          placeholder="Vertel ons over uw project..."
          {...register('message', { required: 'Vul uw bericht in' })}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>
        ) : null}
      </div>

      <GoldButton type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? 'Bezig met verzenden...' : 'Verstuur aanvraag'}
      </GoldButton>
    </form>
  )
}

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import type { ContactFormValues } from '@/types'

type Status = 'idle' | 'submitting' | 'success'

/**
 * Contact form logic: validation rules and a simulated async submit.
 * Keeps the ContactSection component purely presentational.
 */
export function useContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  const form = useForm<ContactFormValues>({
    defaultValues: { name: '', email: '', phone: '', message: '' },
    mode: 'onTouched',
  })

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus('submitting')
    // Placeholder submit — connect to an email service or API route later.
    await new Promise((resolve) => setTimeout(resolve, 900))
    console.log('[v0] Contact form submitted:', values)
    setStatus('success')
    form.reset()
  })

  return { form, status, onSubmit }
}

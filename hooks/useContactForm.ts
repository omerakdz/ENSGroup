"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type { ContactFormValues } from "@/types";
import { company } from "@/constants/company";

type Status = "idle" | "submitting" | "success";

/**
 * Contact form logic: validation rules and email submission.
 * Sends quote requests directly to the company email.
 */
export function useContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const form = useForm<ContactFormValues>({
    defaultValues: { subject: "", description: "" },
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus("submitting");

    // Create mailto link with pre-filled data
    const mailtoLink = `mailto:${company.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.description)}`;
    window.location.href = mailtoLink;

    // Simulate completion for UI feedback
    await new Promise((resolve) => setTimeout(resolve, 500));
    setStatus("success");
    form.reset();
  });

  return { form, status, onSubmit };
}

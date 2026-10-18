"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type { ContactFormValues } from "@/types";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Contact form logic: validation rules and email submission.
 * Sends quote requests directly to the company email.
 */
export function useContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const form = useForm<ContactFormValues>({
    defaultValues: { firstName: "", lastName: "", email: "", subject: "", description: "" },
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  });

  return { form, status, onSubmit };
}

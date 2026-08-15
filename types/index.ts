import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export type SocialPlatform = "instagram" | "tiktok" | "facebook" | "whatsapp";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface ContactFormValues {
  subject: string;
  description: string;
}

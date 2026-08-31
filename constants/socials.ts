import type { SocialLink } from "@/types";

// Update de WhatsApp link met uw eigen telefoonnummer (formaat: 32XXXXXXXXX zonder + of spaties)
// Bijvoorbeeld: https://wa.me/32471234567
export const socials: SocialLink[] = [
  {
    label: "WhatsApp",
    href: "https://wa.me/32471234567",
    platform: "whatsapp",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/e.n.s.group/",
    platform: "instagram",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/insgroup",
    platform: "facebook",
  },
];

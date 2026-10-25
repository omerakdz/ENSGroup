import type { SocialLink } from "@/types";
import { company } from "@/constants/company";

export const socials: SocialLink[] = [
  {
    label: "WhatsApp",
    href: company.whatsappHref,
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

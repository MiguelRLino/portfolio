import type { Social, SocialId } from "@/types";

// Preencha `url` para ativar cada canal em todo o site.
export const socials: Social[] = [
  { id: "email", label: "E-mail", icon: "/icons/email.svg", value: "miguel_rlino@hotmail.com", url: "mailto:miguel_rlino@hotmail.com" },
  { id: "whatsapp", label: "WhatsApp", icon: "/icons/phone.svg", value: "(17) 99115-9142", url: "https://wa.me/5517991159142" },
  { id: "linkedin", label: "LinkedIn", icon: "/icons/linkedin.svg", value: "linkedin.com/in/miguelrodrigueslino", url: "https://www.linkedin.com/in/miguelrodrigueslino/" },
  { id: "github", label: "GitHub", icon: "/icons/github.svg", value: "github.com/MiguelRLino", url: "https://github.com/MiguelRLino" },
];

export const getSocial = (id: SocialId): Social => {
  const social = socials.find((item) => item.id === id);
  if (!social) throw new Error(`Canal "${id}" ausente em src/data/socials.ts`);
  return social;
};

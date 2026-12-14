import { profile } from "@/data/profile";
import { filled } from "@/lib/placeholder";

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const displayName = filled([profile.fullName])[0] ?? profile.name;

export const siteTitle = `${displayName} | ${profile.title}`;

export const siteDescription =
  filled([profile.summary, ...profile.bio])[0] ??
  `Portfólio de ${displayName}, ${profile.title}: currículo, projetos, habilidades e contato em uma área de trabalho interativa.`;

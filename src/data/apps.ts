import type { AppDefinition, AppId } from "@/types";

const size = (width: number, height: number, minWidth = 320, minHeight = 240) => ({
  width,
  height,
  minWidth,
  minHeight,
});

export const apps: Record<AppId, AppDefinition> = {
  "about-me": { id: "about-me", title: "Meu Computador", icon: "/icons/computer.svg", description: "Quem sou eu", ...size(500, 540) },
  resume: { id: "resume", title: "Meu Currículo", icon: "/icons/resume.svg", description: "Experiência, formação e PDF", ...size(820, 580) },
  projects: { id: "projects", title: "Meus Projetos", icon: "/icons/projects.svg", description: "Explorar projetos", ...size(800, 560) },
  skills: { id: "skills", title: "Minhas Habilidades", icon: "/icons/skills.svg", description: "Tecnologias e ferramentas", ...size(760, 540) },
  contact: { id: "contact", title: "Contato", icon: "/icons/contact.svg", description: "E-mail, WhatsApp e redes", ...size(330, 520, 280) },
  terminal: { id: "terminal", title: "Prompt de Comando", icon: "/icons/terminal.svg", description: "Navegue por comandos", ...size(660, 400) },
  "recycle-bin": { id: "recycle-bin", title: "Lixeira", icon: "/icons/recycle.svg", description: "Lixeira vazia", ...size(520, 340) },
  settings: { id: "settings", title: "Configurações", icon: "/icons/settings.svg", description: "Papel de parede e animações", ...size(420, 470) },
  "about-site": { id: "about-site", title: "Sobre o portfólio", icon: "/icons/about.svg", description: "Como este site foi feito", ...size(430, 430) },
};

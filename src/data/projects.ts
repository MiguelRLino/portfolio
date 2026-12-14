import type { Project, ProjectStatus } from "@/types";

// Para cadastrar um projeto, acrescente um objeto a esta lista.
// Ele aparece sozinho em "Meus Projetos" e, com `featured: true`, na área de trabalho.
export const projects: Project[] = [
  {
    id: "studyhub",
    name: "StudyHub",
    description:
      "Plataforma de organização de estudos, desenvolvida como Trabalho de Conclusão de Curso. Reúne disciplinas, tarefas, calendário, sessões de estudo cronometradas e relatórios de desempenho. Também oferece caderno digital, assistente de IA, avisos pelo Telegram, acompanhamento por responsáveis e planos por assinatura.",
    icon: "/icons/studyhub.svg",
    thumbnail: "/projects/studyhub.webp",
    technologies: ["React", "Vite", "JavaScript", "Python", "Django", "Django REST Framework", "MySQL"],
    category: "Aplicação web (TCC)",
    status: "published",
    liveUrl: "https://studyhub-weld-zeta.vercel.app/",
    githubUrl: "https://github.com/MiguelRLino/projeto-tcc-studyhub",
    featured: false,
    createdAt: "2026-05",
  },
];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  published: "Publicado",
  development: "Em desenvolvimento",
  archived: "Arquivado",
};

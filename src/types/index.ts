export type AppId =
  | "about-me"
  | "resume"
  | "projects"
  | "skills"
  | "contact"
  | "terminal"
  | "recycle-bin"
  | "settings"
  | "about-site";

export interface AppDefinition {
  id: AppId;
  title: string;
  icon: string;
  /** Texto curto exibido como dica ao passar o mouse. */
  description: string;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
}

export interface Profile {
  /** Nome curto: menu Iniciar e mensagens. */
  name: string;
  fullName: string;
  title: string;
  location: string;
  photo: string;
  /** Apresentação pessoal; cada item é um parágrafo. */
  bio: string[];
  /** Resumo profissional do currículo. */
  summary: string;
  areas: string[];
  goals: string[];
  /** Mensagem de status da janela de contato. */
  statusMessage: string;
  /** Caminho em /public, ex.: "/documents/curriculo.pdf". Vazio = botão desativado. */
  resumePdf: string;
  system: {
    name: string;
    edition: string;
    version: string;
    specialty: string;
  };
  languages: Language[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface Education {
  id: string;
  course: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface Skill {
  name: string;
  description: string;
  /** Caminho em /public. Sem ele, um ícone genérico é usado. */
  icon?: string;
  /** Só aparece quando informado. */
  level?: "Básico" | "Intermediário" | "Avançado";
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export type SocialId = "email" | "whatsapp" | "linkedin" | "github";

export interface Social {
  id: SocialId;
  label: string;
  icon: string;
  /** Texto exibido, ex.: "voce@exemplo.com". */
  value: string;
  /** Endereço real. Vazio = canal mostrado como não configurado. */
  url: string;
}

export type ProjectStatus = "published" | "development" | "archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  icon: string;
  thumbnail: string;
  technologies: string[];
  category: string;
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  /** "AAAA-MM" ou "AAAA-MM-DD". */
  createdAt?: string;
}

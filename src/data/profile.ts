import type { Profile } from "@/types";

// Textos entre [colchetes] são placeholders: aparecem destacados em amarelo
// no site e ficam de fora do SEO até serem substituídos.
export const profile: Profile = {
  name: "Miguel",
  fullName: "Miguel Rodrigues Lino",
  title: "Desenvolvedor Full Stack",
  location: "Auriflama, SP",
  photo: "/images/miguel-rodrigues-lino.webp",
  bio: [
    "Oi, eu sou o Miguel, desenvolvedor full stack de Auriflama, interior de São Paulo.",
    "Gosto de entender um problema e transformar a solução em um sistema simples de usar. Trabalho do front-end ao back-end e tenho interesse em aplicativos Android e em inteligência artificial.",
  ],
  summary:
    "Desenvolvedor full stack formado pelo UniSALESIANO de Araçatuba. Trabalho com React e TypeScript no front-end e com Python, FastAPI, Django e MySQL no back-end. Também desenvolvo para Android e aplico inteligência artificial em sistemas e automações. Tenho experiência com atendimento ao cliente, documentação e controle de estoque.",
  areas: ["Desenvolvimento full stack", "Desenvolvimento Android", "Inteligência artificial aplicada", "Automação com IA"],
  goals: [
    "Atuar como desenvolvedor e participar de projetos reais",
    "Aprender com pessoas mais experientes e evoluir sempre",
    "Criar sistemas úteis e fáceis de usar",
  ],
  statusMessage: "Bora conversar sobre o seu projeto?",
  resumePdf: "/documents/curriculo-miguel-rodrigues-lino.pdf",
  system: {
    name: "Developer XP",
    edition: "Professional Edition",
    version: "1.0",
    specialty: "Desenvolvimento de Software",
  },
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Básico" },
  ],
};

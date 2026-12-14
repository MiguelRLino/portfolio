import type { SkillCategory } from "@/types";

// Revise as tecnologias, remova o que
// não quiser destacar e preencha `level` apenas se quiser informar a experiência.
export const skillCategories: SkillCategory[] = [
  {
    id: "front-end",
    name: "Front-end",
    skills: [
      { name: "React", description: "Interfaces web com componentes reutilizáveis.", icon: "/icons/skills/react.svg" },
      { name: "Next.js", description: "Sites e aplicações web com React.", icon: "/icons/skills/nextdotjs.svg" },
      { name: "TypeScript", description: "JavaScript com tipagem, para um código mais seguro.", icon: "/icons/skills/typescript.svg" },
      { name: "Tailwind CSS", description: "Estilos e layouts responsivos.", icon: "/icons/skills/tailwindcss.svg" },
    ],
  },
  {
    id: "back-end",
    name: "Back-end",
    skills: [
      { name: "Python", description: "Linguagem para back-end e automações.", icon: "/icons/skills/python.svg" },
      { name: "FastAPI", description: "Framework para criar APIs em Python.", icon: "/icons/skills/fastapi.svg" },
      { name: "Django", description: "Sistemas web e APIs em Python.", icon: "/icons/skills/django.svg" },
      { name: "Java", description: "Linguagem orientada a objetos.", icon: "/icons/skills/java.svg" },
    ],
  },
  {
    id: "banco-de-dados",
    name: "Banco de dados",
    skills: [
      { name: "MySQL", description: "Banco de dados relacional.", icon: "/icons/skills/mysql.svg" },
    ],
  },
  {
    id: "inteligencia-artificial",
    name: "Inteligência artificial",
    skills: [
      { name: "IA aplicada", description: "Uso de modelos de IA dentro de sistemas.", icon: "/icons/skills/ai.svg" },
      { name: "Automação com IA", description: "Automação de tarefas com apoio de IA.", icon: "/icons/skills/automation.svg" },
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    skills: [{ name: "Android", description: "Desenvolvimento de aplicativos para Android.", icon: "/icons/skills/android.svg" }],
  },
  {
    id: "ferramentas",
    name: "Ferramentas de desenvolvimento",
    skills: [
      { name: "ESLint", description: "Padronização e revisão automática do código.", icon: "/icons/skills/eslint.svg" },
      { name: "npm", description: "Gerenciamento de pacotes JavaScript.", icon: "/icons/skills/npm.svg" },
    ],
  },
  {
    id: "infraestrutura",
    name: "Hospedagem e infraestrutura",
    skills: [{ name: "Vercel", description: "Publicação de sites e aplicações.", icon: "/icons/skills/vercel.svg" }],
  },
];

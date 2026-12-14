import type { Certification, Education } from "@/types";

export const education: Education[] = [
  {
    id: "formacao-1",
    course: "Tecnologia em Análise e Desenvolvimento de Sistemas",
    institution: "UniSALESIANO Araçatuba (Centro Universitário Católico Salesiano Auxilium)",
    period: "2023 – 2026",
  },
];

// Lista vazia: a seção "Cursos e certificações" não aparece no currículo.
// Exemplo: { id: "curso-1", name: "Nome do curso", issuer: "Instituição", year: "2026" }
export const certifications: Certification[] = [];

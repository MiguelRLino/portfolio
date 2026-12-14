import type { Experience } from "@/types";

// Da mais recente para a mais antiga. Em `highlights`, descreva as atividades, uma frase por item;
// com a lista vazia, o currículo mostra apenas cargo, empresa e período.
export const experiences: Experience[] = [
  {
    id: "encanto-adesivos",
    role: "Expedidor",
    company: "Encanto Adesivos",
    period: "fev. 2025 – atual",
    highlights: [
      "Separação de pedidos de e-commerce para envio",
      "Controle e organização do estoque",
    ],
  },
  {
    id: "arsufi-despachante",
    role: "Auxiliar de Escritório",
    company: "Arsufi Despachante",
    period: "mar. 2020 – jan. 2025",
    highlights: [
      "Atendimento aos clientes",
      "Elaboração de contratos de compra e venda",
      "Documentação de veículos, como licenciamento e transferência",
    ],
  },
];

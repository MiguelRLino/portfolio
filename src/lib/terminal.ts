import { profile } from "@/data/profile";
import { projects, projectStatusLabels } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { getSocial, socials } from "@/data/socials";
import type { SocialId } from "@/types";

export type TerminalAction = { type: "open"; url: string } | { type: "clear" } | { type: "exit" };

export interface CommandResult {
  output: string[];
  action?: TerminalAction;
}

interface Command {
  description: string;
  run: () => CommandResult;
}

const print = (...output: string[]): CommandResult => ({ output });

const openSocial = (id: SocialId): CommandResult => {
  const { label, url } = getSocial(id);
  if (!url) return print(`O endereço do ${label} ainda não foi configurado.`);
  return { output: [`Abrindo ${label} em uma nova janela...`], action: { type: "open", url } };
};

const commands: Record<string, Command> = {
  help: {
    description: "Lista os comandos disponíveis",
    run: () => print(...Object.entries(commands).map(([name, { description }]) => `${name.toUpperCase().padEnd(11)}${description}`)),
  },
  about: {
    description: "Apresenta informações sobre mim",
    run: () =>
      print(profile.fullName, profile.title, `Localização: ${profile.location}`, "", ...profile.bio),
  },
  skills: {
    description: "Lista minhas habilidades",
    run: () =>
      print(...skillCategories.flatMap(({ name, skills }) => [`${name}:`, `  ${skills.map((skill) => skill.name).join(", ")}`])),
  },
  projects: {
    description: "Lista meus projetos",
    run: () =>
      print(
        ...projects.flatMap(({ name, status, liveUrl }) => [
          `${name} (${projectStatusLabels[status]})`,
          `  ${liveUrl ?? "Endereço ainda não configurado"}`,
        ]),
        "",
        `${projects.length} projeto(s)`,
      ),
  },
  github: { description: "Abre meu GitHub", run: () => openSocial("github") },
  linkedin: { description: "Abre meu LinkedIn", run: () => openSocial("linkedin") },
  contact: {
    description: "Exibe minhas informações de contato",
    run: () => print(...socials.map(({ label, value }) => `${label.padEnd(11)}${value}`)),
  },
  date: {
    description: "Mostra a data atual",
    run: () => print(`A data atual é: ${new Date().toLocaleDateString("pt-BR")}`),
  },
  time: {
    description: "Mostra o horário atual",
    run: () => print(`A hora atual é: ${new Date().toLocaleTimeString("pt-BR")}`),
  },
  cls: { description: "Limpa o terminal", run: () => ({ output: [], action: { type: "clear" } }) },
  exit: { description: "Fecha a janela", run: () => ({ output: [], action: { type: "exit" } }) },
};

export const PROMPT = "C:\\Documentos\\Portfolio>";

export const bannerLines = [
  `${profile.system.name} [versão ${profile.system.version}]`,
  "Digite HELP para ver os comandos disponíveis.",
  "",
];

export const runCommand = (input: string): CommandResult => {
  const name = input.trim().split(/\s+/)[0] ?? "";
  if (!name) return print();
  const key = name.toLowerCase();
  // Object.hasOwn impede que "constructor" e afins passem por comandos.
  const command = Object.hasOwn(commands, key) ? commands[key] : undefined;
  if (!command) return print(`'${name}' não é reconhecido como um comando.`, "Digite HELP para ver os comandos disponíveis.");
  return command.run();
};

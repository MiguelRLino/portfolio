import Image from "next/image";
import { ExternalButton } from "@/components/ui/external-button";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { projectStatusLabels } from "@/data/projects";
import { formatProjectDate } from "@/lib/format";
import type { Project } from "@/types";

export const ProjectDetails = ({ project }: { project: Project }) => {
  const { name, icon, thumbnail, description, technologies, category, createdAt, status, liveUrl, githubUrl } = project;

  return (
    <article className="max-w-2xl leading-relaxed">
      <header className="mb-3 flex items-center gap-3">
        <Icon src={icon} size={40} />
        <h3 className="text-[18px] font-bold">
          <Field>{name}</Field>
        </h3>
      </header>
      <div className="mb-4 flex flex-wrap gap-2">
        <ExternalButton href={liveUrl} unavailable="Este projeto ainda não tem endereço publicado">
          Abrir projeto
        </ExternalButton>
        <ExternalButton href={githubUrl} unavailable="Código-fonte não disponível">
          Código-fonte
        </ExternalButton>
      </div>
      <Image
        src={thumbnail}
        alt={`Tela do projeto ${name}`}
        width={1280}
        height={720}
        sizes="(max-width: 767px) 100vw, 560px"
        className="mb-4 h-auto w-full border border-[#7f9db9]"
      />
      <p className="mb-4">
        <Field>{description}</Field>
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-bold">Tecnologias</dt>
        <dd>
          {technologies.map((technology, index) => (
            <span key={technology}>
              {index > 0 && ", "}
              <Field>{technology}</Field>
            </span>
          ))}
        </dd>
        <dt className="font-bold">Categoria</dt>
        <dd>
          <Field>{category}</Field>
        </dd>
        <dt className="font-bold">Data</dt>
        <dd>{formatProjectDate(createdAt)}</dd>
        <dt className="font-bold">Status</dt>
        <dd>{projectStatusLabels[status]}</dd>
      </dl>
    </article>
  );
};

import { ExternalButton } from "@/components/ui/external-button";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { SidePanel, TaskPane } from "@/components/ui/task-pane";
import { apps } from "@/data/apps";
import { projects, projectStatusLabels } from "@/data/projects";
import { getSocial } from "@/data/socials";
import { openApp } from "@/lib/actions";
import { pluralize } from "@/lib/format";
import type { AppId, Project } from "@/types";

const otherPlaces: AppId[] = ["about-me", "resume", "contact"];

const ProjectTasks = ({ project }: { project: Project }) => (
  <TaskPane title="Tarefas do projeto">
    <ExternalButton href={project.liveUrl} unavailable="Ainda não publicado" className="pane-item">
      <Icon src="/icons/app.svg" />
      Abrir projeto
    </ExternalButton>
    <ExternalButton href={project.githubUrl} unavailable="Código-fonte não disponível" className="pane-item">
      <Icon src="/icons/github.svg" />
      Código-fonte
    </ExternalButton>
  </TaskPane>
);

const FolderTasks = () => (
  <TaskPane title="Tarefas da pasta">
    <ExternalButton href={getSocial("github").url} unavailable="GitHub ainda não configurado" className="pane-item">
      <Icon src="/icons/github.svg" />
      Ver meu GitHub
    </ExternalButton>
  </TaskPane>
);

export const ProjectSidePanel = ({ project }: { project?: Project }) => (
  <SidePanel label="Tarefas">
    {project ? <ProjectTasks project={project} /> : <FolderTasks />}
    <TaskPane title="Outros locais">
      {otherPlaces.map((id) => (
        <button key={id} type="button" className="pane-item" onClick={() => openApp(id)}>
          <Icon src={apps[id].icon} />
          {apps[id].title}
        </button>
      ))}
    </TaskPane>
    <TaskPane title="Detalhes">
      <strong>
        <Field>{project?.name ?? "Projetos"}</Field>
      </strong>
      <p>
        {project
          ? projectStatusLabels[project.status]
          : pluralize(projects.length, "projeto cadastrado", "projetos cadastrados")}
      </p>
    </TaskPane>
  </SidePanel>
);

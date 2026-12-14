import { apps } from "@/data/apps";
import { projects } from "@/data/projects";
import { getSocial } from "@/data/socials";
import { openApp, openProjectDetails } from "@/lib/actions";
import { handleArrowNavigation } from "@/lib/arrow-navigation";
import type { AppId, Project, SocialId } from "@/types";
import { DesktopIcon } from "./desktop-icon";

const AppIcon = ({ id }: { id: AppId }) => {
  const { icon, title, description } = apps[id];
  return <DesktopIcon icon={icon} label={title} tooltip={description} appId={id} onOpen={() => openApp(id)} />;
};

const SocialIcon = ({ id }: { id: SocialId }) => {
  const { icon, label, url } = getSocial(id);
  return (
    <DesktopIcon
      icon={icon}
      label={label}
      tooltip={url ? `Abrir ${label} em uma nova janela` : `${label} ainda não configurado: ver Contato`}
      href={url || undefined}
      onOpen={() => openApp("contact")}
      isShortcut
    />
  );
};

const ProjectIcon = ({ project }: { project: Project }) => (
  <DesktopIcon
    icon={project.icon}
    label={project.name}
    tooltip={project.liveUrl ? "Abrir o site em uma nova janela" : "Ver detalhes do projeto"}
    href={project.liveUrl}
    onOpen={() => openProjectDetails(project.id)}
    isShortcut
  />
);

const featuredProjects = projects.filter((project) => project.featured);

export const DesktopIcons = () => (
  <div className="desktop-icons">
    <nav className="icon-grid" aria-label="Área de trabalho" onKeyDown={handleArrowNavigation}>
      <AppIcon id="about-me" />
      <AppIcon id="resume" />
      <AppIcon id="projects" />
      <AppIcon id="skills" />
      <SocialIcon id="github" />
      <SocialIcon id="linkedin" />
      <AppIcon id="contact" />
      <AppIcon id="terminal" />
      <AppIcon id="recycle-bin" />
    </nav>
    {featuredProjects.length > 0 && (
      <nav className="icon-grid icon-grid-end" aria-label="Atalhos dos projetos" onKeyDown={handleArrowNavigation}>
        {featuredProjects.map((project) => (
          <ProjectIcon key={project.id} project={project} />
        ))}
      </nav>
    )}
  </div>
);

import { Icon } from "@/components/ui/icon";
import { MenuBar, type Menu } from "@/components/ui/menu-bar";
import { StatusBar } from "@/components/ui/status-bar";
import { projects, projectStatusLabels } from "@/data/projects";
import { closeWindow, openApp } from "@/lib/actions";
import { openExternalWindow } from "@/lib/external-window";
import { pluralize } from "@/lib/format";
import { useExplorerStore } from "@/stores/explorer-store";
import { ProjectDetails } from "./project-details";
import { ProjectList } from "./project-list";
import { ProjectSidePanel } from "./project-side-panel";

const ROOT_ADDRESS = "C:\\Documentos\\Portfolio\\Projetos";

const openExternal = (url?: string) => url && openExternalWindow(url);

export const ProjectExplorer = () => {
  const { history, index, navigate, back, forward } = useExplorerStore();
  const location = history[index] ?? null;
  const project = projects.find(({ id }) => id === location);

  const navigation = [
    { label: "Voltar", icon: "/icons/nav-back.svg", disabled: index === 0, onSelect: back },
    { label: "Avançar", icon: "/icons/nav-forward.svg", disabled: index === history.length - 1, onSelect: forward },
    { label: "Acima", icon: "/icons/nav-up.svg", disabled: !project, onSelect: () => navigate(null) },
  ];

  const menus: Menu[] = [
    {
      label: "Arquivo",
      items: [
        { label: "Abrir projeto", disabled: !project?.liveUrl, onSelect: () => openExternal(project?.liveUrl) },
        { label: "Código-fonte", disabled: !project?.githubUrl, onSelect: () => openExternal(project?.githubUrl) },
        { label: "Fechar", onSelect: () => closeWindow("projects") },
      ],
    },
    { label: "Ir", items: navigation },
    { label: "Ajuda", items: [{ label: "Sobre o portfólio", onSelect: () => openApp("about-site") }] },
  ];

  return (
    <>
      <MenuBar menus={menus} />
      <div className="toolbar" role="toolbar" aria-label="Navegação">
        {navigation.map(({ label, icon, disabled, onSelect }) => (
          <button key={label} type="button" className="toolbar-button" disabled={disabled} onClick={onSelect}>
            <Icon src={icon} size={24} />
            {label}
          </button>
        ))}
      </div>
      <div className="address-bar">
        Endereço
        <div className="address-field">
          <Icon src="/icons/folder.svg" />
          <span className="truncate">{project ? `${ROOT_ADDRESS}\\${project.name}` : ROOT_ADDRESS}</span>
        </div>
      </div>
      <div className="flex min-h-0 flex-1">
        <ProjectSidePanel project={project} />
        <div className="min-w-0 flex-1 overflow-y-auto bg-white p-4">
          {project ? <ProjectDetails project={project} /> : <ProjectList onSelect={navigate} />}
        </div>
      </div>
      <StatusBar
        items={project ? [project.name, projectStatusLabels[project.status]] : [pluralize(projects.length, "objeto", "objetos")]}
      />
    </>
  );
};

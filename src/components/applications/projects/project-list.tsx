import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { projects, projectStatusLabels } from "@/data/projects";

export const ProjectList = ({ onSelect }: { onSelect: (id: string) => void }) => (
  <>
    <h3 className="section-heading">Projetos</h3>
    <ul className="grid gap-2 @xl:grid-cols-2">
      {projects.map(({ id, name, icon, category, status }) => (
        <li key={id}>
          <button type="button" className="list-item" title="Ver detalhes" onClick={() => onSelect(id)}>
            <Icon src={icon} size={48} />
            <span className="min-w-0 leading-snug">
              <strong className="block">
                <Field>{name}</Field>
              </strong>
              <span className="block">
                <Field>{category}</Field>
              </span>
              <span className="block text-neutral-600">{projectStatusLabels[status]}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  </>
);

import { useRef } from "react";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { SidePanel, TaskPane } from "@/components/ui/task-pane";
import { skillCategories } from "@/data/skills";

export const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => ref.current?.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ block: "start" });

  return (
    <div className="flex min-h-0 flex-1">
      <SidePanel label="Categorias">
        <TaskPane title="Categorias">
          {skillCategories.map(({ id, name }) => (
            <button key={id} type="button" className="pane-item" onClick={() => scrollTo(id)}>
              {name}
            </button>
          ))}
        </TaskPane>
      </SidePanel>
      <div ref={ref} tabIndex={0} role="region" aria-label="Habilidades" className="min-w-0 flex-1 overflow-y-auto bg-white p-4">
        {skillCategories.map(({ id, name, skills }) => (
          <section key={id} data-section={id} className="mb-5 scroll-mt-3">
            <h3 className="section-heading">{name}</h3>
            <ul className="grid gap-x-3 @xl:grid-cols-2">
              {skills.map((skill) => (
                <li key={skill.name} className="list-item">
                  <Icon src={skill.icon ?? "/icons/skills/generic.svg"} size={32} />
                  <span className="min-w-0 leading-snug">
                    <strong>
                      <Field>{skill.name}</Field>
                    </strong>
                    {skill.level && <span className="text-neutral-600"> ({skill.level})</span>}
                    <span className="block">
                      <Field>{skill.description}</Field>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

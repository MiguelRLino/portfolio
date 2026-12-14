import { useRef, type ReactNode } from "react";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { SidePanel, TaskPane } from "@/components/ui/task-pane";
import { certifications, education } from "@/data/education";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { socials } from "@/data/socials";
import { isPlaceholder } from "@/lib/placeholder";

interface EntryProps {
  title: string;
  subtitle: string;
  period: string;
  children?: ReactNode;
}

const Entry = ({ title, subtitle, period, children }: EntryProps) => (
  <article className="mb-3 last:mb-0">
    <div className="flex flex-wrap justify-between gap-x-4">
      <h4 className="text-[1em] font-bold">
        <Field>{title}</Field>
      </h4>
      <span className="text-neutral-600">
        <Field>{period}</Field>
      </span>
    </div>
    <p>
      <Field>{subtitle}</Field>
    </p>
    {children}
  </article>
);

const allSections: { id: string; title: string; content: ReactNode }[] = [
  { id: "resumo", title: "Resumo profissional", content: <Field>{profile.summary}</Field> },
  {
    id: "experiencias",
    title: "Experiências profissionais",
    content: experiences.map(({ id, role, company, location, period, highlights }) => (
      <Entry key={id} title={role} subtitle={location ? `${company}, ${location}` : company} period={period}>
        {highlights.length > 0 && (
          <ul className="list-disc pl-5">
            {highlights.map((item) => (
              <li key={item}>
                <Field>{item}</Field>
              </li>
            ))}
          </ul>
        )}
      </Entry>
    )),
  },
  {
    id: "formacao",
    title: "Formação acadêmica",
    content: education.map(({ id, course, institution, period, description }) => (
      <Entry key={id} title={course} subtitle={institution} period={period}>
        {description && <p>{description}</p>}
      </Entry>
    )),
  },
  {
    id: "cursos",
    title: "Cursos e certificações",
    content: certifications.map(({ id, name, issuer, year, url }) => (
      <Entry key={id} title={name} subtitle={issuer} period={year}>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className="xp-link">
            Ver certificado
          </a>
        )}
      </Entry>
    )),
  },
  {
    id: "habilidades",
    title: "Habilidades técnicas",
    content: (
      <dl>
        {skillCategories.map(({ id, name, skills }) => (
          <div key={id}>
            <dt className="inline font-bold">{name}: </dt>
            <dd className="inline">
              {skills.map((skill, index) => (
                <span key={skill.name}>
                  {index > 0 && ", "}
                  <Field>{skill.name}</Field>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "idiomas",
    title: "Idiomas",
    content: profile.languages.map(({ name, level }) => (
      <p key={name}>
        <Field>{name}</Field>: <Field>{level}</Field>
      </p>
    )),
  },
  {
    id: "contato",
    title: "Informações de contato",
    content: socials.map(({ id, label, value, url }) => (
      <p key={id}>
        {label}:{" "}
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="xp-link">
            {value}
          </a>
        ) : (
          <Field>{value}</Field>
        )}
      </p>
    )),
  },
];

/** Seções com lista vazia em src/data não são exibidas. */
const sections = allSections.filter(({ content }) => !Array.isArray(content) || content.length > 0);

const DownloadButton = () => {
  const content = (
    <>
      <Icon src="/icons/download.svg" />
      Baixar currículo em PDF
    </>
  );
  return profile.resumePdf ? (
    <a href={profile.resumePdf} download className="xp-button">
      {content}
    </a>
  ) : (
    <button type="button" disabled className="xp-button" title="O PDF ainda não foi adicionado">
      {content}
    </button>
  );
};

export const Resume = () => {
  const ref = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => ref.current?.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ block: "start" });

  return (
    <>
      <div className="toolbar">
        <DownloadButton />
      </div>
      <div className="flex min-h-0 flex-1">
        <SidePanel label="Seções do currículo">
          <TaskPane title="Neste currículo">
            {sections.map(({ id, title }) => (
              <button key={id} type="button" className="pane-item" onClick={() => scrollTo(id)}>
                {title}
              </button>
            ))}
          </TaskPane>
        </SidePanel>
        <div ref={ref} tabIndex={0} role="region" aria-label="Currículo" className="min-w-0 flex-1 overflow-y-auto bg-[#9a988c] p-3">
          <div className="paper">
            <header className="mb-5">
              <h3 className="text-[22px] leading-tight font-bold">
                <Field>{profile.fullName}</Field>
              </h3>
              <p className="mt-1">
                {profile.title}
                {!isPlaceholder(profile.location) && `, ${profile.location}`}
              </p>
            </header>
            {sections.map(({ id, title, content }) => (
              <section key={id} data-section={id} className="mb-5 scroll-mt-3 last:mb-0">
                <h3 className="section-heading text-[14px]">{title}</h3>
                {content}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

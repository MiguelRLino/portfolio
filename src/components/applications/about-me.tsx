import type { ReactNode } from "react";
import { Field } from "@/components/ui/field";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { Tabs } from "@/components/ui/tabs";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { closeWindow, openApp } from "@/lib/actions";

const Spec = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="mb-3">
    <dt className="font-bold">{label}:</dt>
    <dd className="ml-4 leading-relaxed">{children}</dd>
  </div>
);

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <fieldset className="xp-fieldset">
    <legend>{title}</legend>
    {children}
  </fieldset>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">
    {items.map((item) => (
      <li key={item}>
        <Field>{item}</Field>
      </li>
    ))}
  </ul>
);

const { system } = profile;

const GeneralTab = () => (
  <div className="flex flex-col gap-5 @sm:flex-row">
    <ProfilePhoto size={150} portrait />
    <dl className="min-w-0 flex-1">
      <Spec label="Sistema">
        {system.name}
        <br />
        {system.edition}
        <br />
        Versão {system.version}
      </Spec>
      <Spec label="Usuário registrado">
        <Field>{profile.fullName}</Field>
        <br />
        <Field>{profile.title}</Field>
        <br />
        <Field>{profile.location}</Field>
      </Spec>
      <Spec label="Especialidade">{system.specialty}</Spec>
    </dl>
  </div>
);

const PresentationTab = () => (
  <div className="space-y-4 leading-relaxed">
    <Group title="Apresentação">
      <div className="space-y-2">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>
            <Field>{paragraph}</Field>
          </p>
        ))}
      </div>
    </Group>
    <Group title="Objetivos profissionais">
      <BulletList items={profile.goals} />
    </Group>
  </div>
);

const BackgroundTab = () => (
  <div className="space-y-4 leading-relaxed">
    <Group title="Formação acadêmica">
      <ul className="space-y-2">
        {education.map(({ id, course, institution, period }) => (
          <li key={id}>
            <strong>
              <Field>{course}</Field>
            </strong>
            <br />
            <Field>{institution}</Field>, <Field>{period}</Field>
          </li>
        ))}
      </ul>
    </Group>
    <Group title="Áreas de atuação">
      <BulletList items={profile.areas} />
    </Group>
  </div>
);

const tabs = [
  { label: "Geral", content: <GeneralTab /> },
  { label: "Apresentação", content: <PresentationTab /> },
  { label: "Formação e atuação", content: <BackgroundTab /> },
];

export const AboutMe = () => (
  <div className="flex min-h-0 flex-1 flex-col gap-2 p-2">
    <Tabs label="Propriedades do sistema" tabs={tabs} />
    <div className="flex justify-end gap-2">
      <button type="button" className="xp-button" onClick={() => openApp("resume")}>
        Ver currículo
      </button>
      <button type="button" className="xp-button" onClick={() => closeWindow("about-me")}>
        OK
      </button>
    </div>
  </div>
);

import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { StatusBar } from "@/components/ui/status-bar";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { displayName } from "@/lib/site";
import type { Social } from "@/types";

const ContactItem = ({ social: { label, icon, value, url } }: { social: Social }) => {
  const content = (
    <>
      <Icon src={icon} size={32} />
      <span className="min-w-0 leading-snug wrap-anywhere">
        <strong className="block">{label}</strong>
        <Field>{value}</Field>
      </span>
    </>
  );
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="contact-item">
      {content}
    </a>
  ) : (
    <div className="contact-item contact-item-offline">{content}</div>
  );
};

const groups = [
  { title: "Disponíveis", items: socials.filter(({ url }) => url) },
  { title: "Offline, a configurar", items: socials.filter(({ url }) => !url) },
].filter(({ items }) => items.length > 0);

export const Contact = () => (
  <>
    <header className="contact-header">
      <ProfilePhoto size={72} />
      <div className="min-w-0 leading-snug">
        <p className="text-[15px] font-bold">{displayName}</p>
        <p>{profile.title}</p>
        <p className="mt-1 italic">
          <Field>{profile.statusMessage}</Field>
        </p>
      </div>
    </header>
    <div className="contact-body">
      {groups.map(({ title, items }) => (
        <section key={title} className="mb-4">
          <h3 className="section-heading">
            {title} ({items.length})
          </h3>
          {items.map((social) => (
            <ContactItem key={social.id} social={social} />
          ))}
        </section>
      ))}
    </div>
    <StatusBar items={["Escolha um canal para falar comigo"]} />
  </>
);

import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { socials } from "@/data/socials";
import { filled, isPlaceholder } from "@/lib/placeholder";
import { displayName, siteDescription, siteUrl } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: displayName,
  jobTitle: profile.title,
  description: siteDescription,
  url: siteUrl,
  sameAs: socials.filter(({ id, url }) => url && (id === "linkedin" || id === "github")).map(({ url }) => url),
};

/**
 * As janelas só existem depois de um clique. Este resumo entrega o conteúdo
 * essencial no HTML inicial para buscadores e leitores de tela.
 */
export const SeoSummary = () => (
  <section className="sr-only">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
    />
    <h1>
      {displayName}, {profile.title}
    </h1>
    <p>{siteDescription}</p>
    <p>Habilidades: {filled(skillCategories.flatMap(({ skills }) => skills.map(({ name }) => name))).join(", ")}.</p>
    {experiences
      .filter(({ role }) => !isPlaceholder(role))
      .map(({ id, role, company, period }) => (
        <p key={id}>
          {role}, {company}, {period}
        </p>
      ))}
    {projects
      .filter(({ name }) => !isPlaceholder(name))
      .map(({ id, name, description }) => (
        <p key={id}>
          Projeto {name}: {description}
        </p>
      ))}
  </section>
);

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import { techById } from "@/data/stack";
import ProjectCover from "./ProjectCover";

/*
  ════════════════════════════════════════════════
  CARTE D'UN PROJET
  Même structure pour tous les projets :
  couverture, infos, titre, accroche, résumé, technologies, liens.

  Deux mises en page possibles :
  - "vertical"   : image au-dessus du texte (par défaut)
  - "horizontal" : image à gauche, texte à droite (projet mis en avant)
  ════════════════════════════════════════════════
*/

type Props = {
  project: Project;
  number: string; // numéro affiché, ex. « 01 »
  layout?: "vertical" | "horizontal";
};

export default function ProjectCard({ project, number, layout = "vertical" }: Props) {
  const estHorizontale = layout === "horizontal";

  // Noms lisibles des technologies (ex. « laravel » → « Laravel »)
  const technologies = project.stack.map((id) => (techById[id] ? techById[id].name : id));
  // On n'en montre que quelques-unes, la suite est résumée par « +3 »
  const nombreAffiche = estHorizontale ? 8 : 5;
  const technologiesAffichees = technologies.slice(0, nombreAffiche);
  const technologiesCachees = technologies.length - technologiesAffichees.length;

  const lienEtudeDeCas = "/projets/" + project.slug;

  return (
    <article
      className={
        "group rounded-3xl border border-fg/10 bg-night-2 p-3 transition-colors hover:border-fg/25 " +
        (estHorizontale ? "grid grid-cols-1 gap-2 lg:grid-cols-12" : "flex w-full flex-col")
      }
    >
      {/* ─── Image ─── */}
      <div className={estHorizontale ? "lg:col-span-7" : ""}>
        <ProjectCover
          project={project}
          sizes={estHorizontale ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 768px) 600px, 100vw"}
          className={estHorizontale ? "lg:aspect-auto lg:h-full lg:min-h-[420px]" : ""}
        />
      </div>

      {/* ─── Texte ─── */}
      <div className={"flex flex-1 flex-col gap-4 p-4 md:p-6 " + (estHorizontale ? "lg:col-span-5 lg:justify-center" : "")}>
        {/* Infos : numéro · catégorie · équipe · badge */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted">
          <span>{number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          {project.team && <span>· {project.team}</span>}
          {project.badge && <span className="rounded-full border border-ochre/40 px-2.5 py-0.5 font-sans font-medium text-ochre">{project.badge}</span>}
        </div>

        {/* Titre et sous-titre */}
        <div>
          <h3 className={"font-display font-bold tracking-tight " + (estHorizontale ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl")}>
            <Link href={lienEtudeDeCas} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-muted">{project.subtitle}</p>
        </div>

        {/* Accroche, avec un trait coloré à gauche */}
        {project.tagline && <p className={"border-l-2 border-accent pl-4 font-medium leading-snug text-fg " + (estHorizontale ? "text-xl" : "text-lg")}>{project.tagline}</p>}

        {/* Résumé (coupé à 3 lignes sur les petites cartes) */}
        <p className={"leading-relaxed text-fg/70 " + (estHorizontale ? "" : "line-clamp-3")}>{project.summary}</p>

        {/* Chiffres clés (seulement sur la grande carte) */}
        {estHorizontale && project.metrics && (
          <dl className="grid grid-cols-3 gap-4 border-y border-fg/10 py-4">
            {project.metrics.map((chiffre) => (
              <div key={chiffre.label}>
                <dd className="font-display text-3xl font-bold text-ochre md:text-4xl">{chiffre.value}</dd>
                <dt className="text-xs leading-tight text-muted">{chiffre.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {/* Technologies */}
        <p className="font-mono text-xs leading-relaxed text-muted">
          {technologiesAffichees.join(" · ")}
          {technologiesCachees > 0 && " · +" + technologiesCachees}
        </p>

        {/* Liens */}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
          <Link href={lienEtudeDeCas} className="inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-accent">
            Voir l&apos;étude de cas <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          {project.demo && project.demo.href && (
            <a href={project.demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
              <Play className="size-3.5 fill-current" aria-hidden="true" /> {project.demo.label}
            </a>
          )}

          {project.links.map((lien) => (
            <a key={lien.href} href={lien.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
              {lien.label} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ))}

          {project.status && <span className="text-sm text-muted">· {project.status}</span>}
        </div>
      </div>
    </article>
  );
}

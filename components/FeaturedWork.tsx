import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { getProjects } from "@/lib/projects.server";
import ProjectCard from "./ProjectCard";
import { Button, Label } from "./ui";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  SECTION « PROJETS » DE LA PAGE D'ACCUEIL
  On n'affiche que 3 projets (ceux marqués featured: true dans data/projects.ts),
  puis un bouton vers la page qui les liste tous.
  ════════════════════════════════════════════════
*/

export default function FeaturedWork() {
  const tousLesProjets = getProjects();
  const projetsMisEnAvant = tousLesProjets.filter((projet) => projet.featured).slice(0, 3);

  // Le 1er est affiché en grand, les 2 suivants côte à côte
  const premier = projetsMisEnAvant[0];
  const suivants = projetsMisEnAvant.slice(1);

  // Numéro d'un projet dans la liste complète, ex. « 02 »
  function numeroDuProjet(projet: Project) {
    const position = tousLesProjets.findIndex((p) => p.slug === projet.slug) + 1;
    return String(position).padStart(2, "0");
  }

  return (
    <section id="projets" className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label>Projets</Label>
          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-6xl">Trois projets à connaître</h2>
        </div>
        <Button href="/projets" variant="ghost" className="hidden md:inline-flex">
          Tous les projets ({tousLesProjets.length}) <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </Reveal>

      <div className="mt-14 space-y-6">
        {premier && (
          <Reveal>
            <ProjectCard project={premier} number={numeroDuProjet(premier)} layout="horizontal" />
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {suivants.map((projet, position) => (
            <Reveal key={projet.slug} delay={position * 150} className="flex">
              <ProjectCard project={projet} number={numeroDuProjet(projet)} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <Button href="/projets" className="px-8 py-4 text-base">
          Voir tous les projets <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

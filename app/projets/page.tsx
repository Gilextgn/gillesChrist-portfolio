import type { Metadata } from "next";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import { getProjects } from "@/lib/projects.server";
import { Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projets",
  description: "Tous les projets de Gilles-Christ TOGNISSE : SaaS, thèse, IA, fintech et intégrations web.",
};

/** Page /projets : la liste complète des projets, avec les filtres par catégorie */
export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-32 md:px-8 md:pt-40">
      <Label>Projets</Label>
      <h1 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">Tous mes projets</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Des SaaS conçus seul, une thèse en temps réel, de l&apos;IA et des intégrations. Chaque projet a son étude de cas.
      </p>
      <div className="mt-12">
        <ProjectsBrowser projects={getProjects()} />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
import { projects } from "@/data/projects";
import { getProjects } from "@/lib/projects.server";
import { techById } from "@/data/stack";
import Gallery from "@/components/Gallery";
import { Button, Label } from "@/components/ui";
import Reveal from "@/components/Reveal";

/*
  ════════════════════════════════════════════════
  PAGE « ÉTUDE DE CAS » D'UN PROJET
  Adresse : /projets/<slug>   (ex. /projets/sigs)
  Le dossier s'appelle [slug] : les crochets veulent dire que
  cette partie de l'adresse change selon le projet.
  ════════════════════════════════════════════════
*/

// Next.js nous donne le « slug » (nom du projet dans l'adresse)
type Params = { params: Promise<{ slug: string }> };

/** Liste des pages à fabriquer à l'avance : une par projet */
export function generateStaticParams() {
  return projects.map((projet) => ({ slug: projet.slug }));
}

/** Titre et description de la page (pour Google et l'onglet du navigateur) */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const projet = projects.find((p) => p.slug === slug);
  if (!projet) return {};

  return {
    title: projet.title + " — " + projet.subtitle,
    description: projet.summary,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const tousLesProjets = getProjects();

  // On cherche le projet demandé
  const position = tousLesProjets.findIndex((p) => p.slug === slug);
  if (position === -1) notFound(); // projet inconnu → page 404
  const projet = tousLesProjets[position];

  // Le projet suivant (après le dernier, on revient au premier)
  const estLeDernier = position === tousLesProjets.length - 1;
  const projetSuivant = estLeDernier ? tousLesProjets[0] : tousLesProjets[position + 1];

  const numero = String(position + 1).padStart(2, "0");

  // « 1 technologie » au singulier, « 3 technologies » au pluriel
  let texteStack = projet.stack.length + " technologies";
  if (projet.stack.length === 1) {
    texteStack = "1 technologie";
  }

  // Les 4 informations affichées sous le titre
  const infos = [
    { titre: "Catégorie", valeur: projet.category },
    { titre: "Équipe", valeur: projet.team || "—" },
    { titre: "Statut", valeur: projet.status || "Livré" },
    { titre: "Stack", valeur: texteStack },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-28 md:px-8 md:pt-36">
      <Link href="/projets" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" aria-hidden="true" /> Tous les projets
      </Link>

      {/* ─── EN-TÊTE ─── */}
      <header className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs text-muted">
            {numero} · {projet.category}
            {projet.badge && <span className="ml-3 rounded-full border border-ochre/40 px-2.5 py-0.5 font-sans font-medium text-ochre">{projet.badge}</span>}
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight md:text-7xl">{projet.title}</h1>
          <p className="mt-3 text-xl text-muted">{projet.subtitle}</p>
          {projet.tagline && <p className="mt-6 max-w-3xl border-l-2 border-accent pl-5 text-2xl font-medium leading-snug md:text-3xl">{projet.tagline}</p>}
        </div>

        {/* Boutons : démo vidéo, site, code */}
        <div className="flex flex-wrap items-end gap-3 lg:col-span-4 lg:justify-end">
          {projet.demo && projet.demo.href && (
            <Button href={projet.demo.href}>
              <Play className="size-4 fill-current" aria-hidden="true" /> {projet.demo.label}
            </Button>
          )}
          {projet.links.map((lien) => (
            <Button key={lien.href} href={lien.href} variant={lien.kind === "site" ? "primary" : "ghost"}>
              {lien.label} <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          ))}
        </div>
      </header>

      {/* ─── LES 4 INFOS ─── */}
      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/10 bg-fg/10 md:grid-cols-4">
        {infos.map((info) => (
          <div key={info.titre} className="bg-night px-5 py-5">
            <dt className="text-xs text-muted">{info.titre}</dt>
            <dd className="mt-1 font-medium">{info.valeur}</dd>
          </div>
        ))}
      </dl>

      {/* ─── GALERIE ─── */}
      <Reveal className="mt-12">
        <Gallery project={projet} />
      </Reveal>

      {/* ─── DESCRIPTION + FONCTIONNALITÉS ─── */}
      <Reveal className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <Label>Le projet</Label>
          <p className="mt-6 text-xl leading-relaxed text-fg/90 md:text-2xl">{projet.summary}</p>
          {projet.context && <p className="mt-6 leading-relaxed text-muted">{projet.context}</p>}

          <h2 className="mt-12 text-sm font-medium text-muted">Mon rôle</h2>
          <p className="mt-2 leading-relaxed text-fg/90">{projet.role}</p>
        </section>

        <section className="lg:col-span-5">
          <Label>Fonctionnalités clés</Label>
          <ul className="mt-6">
            {projet.features.map((fonctionnalite) => (
              <li key={fonctionnalite} className="flex gap-3 border-b border-fg/10 py-4 text-fg/90">
                <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                {fonctionnalite}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* ─── CHIFFRES CLÉS (si le projet en a) ─── */}
      {projet.metrics && (
        <dl className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {projet.metrics.map((chiffre) => (
            <div key={chiffre.label} className="rounded-3xl border border-fg/10 bg-night-2 p-8">
              <dd className="font-display text-6xl font-bold text-ochre md:text-7xl">{chiffre.value}</dd>
              <dt className="mt-2 text-muted">{chiffre.label}</dt>
            </div>
          ))}
        </dl>
      )}

      {/* ─── DÉTAILS (si le projet en a) ─── */}
      {projet.details && (
        <section className="mt-20">
          <Label>En détail</Label>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {projet.details.map((bloc) => (
              <div key={bloc.title} className="rounded-3xl border border-fg/10 bg-night-2 p-6">
                <h3 className="font-display text-lg font-bold">{bloc.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {bloc.items.map((ligne) => (
                    <li key={ligne}>{ligne}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── TECHNOLOGIES ─── */}
      <Reveal as="section" className="mt-20">
        <Label>Stack</Label>
        <ul className="mt-6 flex flex-wrap gap-2">
          {projet.stack.map((id) => (
            <li key={id} className="rounded-full border border-fg/15 px-4 py-2 text-sm">
              {techById[id] ? techById[id].name : id}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* ─── LIEN VERS LE PROJET SUIVANT ─── */}
      <Link
        href={"/projets/" + projetSuivant.slug}
        className="group mt-24 flex items-center justify-between gap-6 rounded-3xl border border-fg/10 bg-night-2 p-8 transition-colors hover:border-fg/25 md:p-10"
      >
        <div>
          <p className="text-sm text-muted">Projet suivant</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">
            {projetSuivant.title} <span className="text-muted">— {projetSuivant.subtitle}</span>
          </p>
        </div>
        <ArrowRight className="size-8 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </main>
  );
}

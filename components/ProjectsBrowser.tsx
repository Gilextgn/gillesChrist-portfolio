"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  LISTE DE TOUS LES PROJETS, AVEC DES FILTRES
  (page /projets)
  Les boutons du haut permettent de n'afficher qu'une catégorie.
  ════════════════════════════════════════════════
*/

const TOUS = "Tous";

export default function ProjectsBrowser({ projects }: { projects: Project[] }) {
  // La catégorie choisie (« Tous » au départ)
  const [categorieChoisie, setCategorieChoisie] = useState(TOUS);

  // Liste des catégories, sans doublon, dans l'ordre d'apparition des projets
  const categories = [TOUS];
  for (const projet of projects) {
    if (!categories.includes(projet.category)) categories.push(projet.category);
  }

  // Nombre de projets dans une catégorie
  function nombreDeProjets(categorie: string) {
    if (categorie === TOUS) return projects.length;
    return projects.filter((projet) => projet.category === categorie).length;
  }

  // Numéro d'un projet, ex. « 01 » pour le premier de la liste complète
  function numeroDuProjet(projet: Project) {
    const position = projects.indexOf(projet) + 1;
    return String(position).padStart(2, "0");
  }

  // Les projets à afficher avec le filtre actuel
  const projetsAffiches = categorieChoisie === TOUS ? projects : projects.filter((projet) => projet.category === categorieChoisie);

  return (
    <>
      {/* Boutons de filtre */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
        {categories.map((categorie) => {
          const estChoisie = categorie === categorieChoisie;
          return (
            <button
              key={categorie}
              type="button"
              onClick={() => setCategorieChoisie(categorie)}
              aria-pressed={estChoisie}
              className={
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors " +
                (estChoisie ? "border-accent bg-accent text-on-accent" : "border-fg/15 text-fg/80 hover:border-fg/40")
              }
            >
              {categorie} <span className="opacity-60">{nombreDeProjets(categorie)}</span>
            </button>
          );
        })}
      </div>

      {/* Grille des cartes (2 colonnes sur ordinateur) */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projetsAffiches.map((projet, position) => {
          // Dans une même rangée, la carte de droite apparaît un peu après celle de gauche
          const estADroite = position % 2 === 1;
          return (
            <Reveal key={categorieChoisie + "-" + projet.slug} delay={estADroite ? 120 : 0} className="flex">
              <ProjectCard project={projet} number={numeroDuProjet(projet)} />
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

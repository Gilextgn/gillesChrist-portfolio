"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import Lightbox from "./Lightbox";
import ProjectCover from "./ProjectCover";

/*
  ════════════════════════════════════════════════
  GALERIE D'UN PROJET (page /projets/<nom-du-projet>)
  La 1re image est affichée en grand, les autres en vignettes.
  Un clic sur une image l'ouvre en plein écran (lightbox).
  ════════════════════════════════════════════════
*/

export default function Gallery({ project }: { project: Project }) {
  // Position de l'image ouverte en plein écran (null = aucune)
  const [imageOuverte, setImageOuverte] = useState<number | null>(null);
  const images = project.images;

  // Pas encore de captures : on affiche la couverture typographique du projet
  if (images.length === 0) {
    return <ProjectCover project={project} sizes="(min-width: 1280px) 1200px, 100vw" priority className="md:aspect-[21/9]" />;
  }

  // Captures de téléphone : une rangée d'écrans verticaux, tous de la même taille
  if (project.capturesMobiles) {
    return (
      <>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {images.map((image, position) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setImageOuverte(position)}
              aria-label={"Agrandir : " + image.alt}
              className="group relative aspect-[1/2.16] overflow-hidden rounded-[1.4rem] border-4 border-night-3 bg-night-3"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={position < 2}
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>

        {imageOuverte !== null && <Lightbox images={images} index={imageOuverte} onChange={setImageOuverte} onClose={() => setImageOuverte(null)} />}
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((image, position) => {
          const estLaPremiere = position === 0;
          // La 1re image prend toute la largeur ; les autres sont des vignettes
          const taille = estLaPremiere ? "col-span-2 aspect-[2/1] md:col-span-3 md:aspect-[5/2]" : "aspect-video";

          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setImageOuverte(position)}
              aria-label={"Agrandir : " + image.alt}
              className={"group relative overflow-hidden rounded-2xl bg-night-3 " + taille}
            >
              {/* Next.js optimise l'image (format WebP/AVIF) et la charge seulement quand elle devient visible */}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={estLaPremiere}
                sizes={estLaPremiere ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 400px, 50vw"}
                className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </button>
          );
        })}
      </div>

      {imageOuverte !== null && <Lightbox images={images} index={imageOuverte} onChange={setImageOuverte} onClose={() => setImageOuverte(null)} />}
    </>
  );
}

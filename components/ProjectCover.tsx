"use client";

import { useState } from "react";
import Image from "next/image";
import { Images, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import Lightbox from "./Lightbox";

/*
  ════════════════════════════════════════════════
  COUVERTURE D'UN PROJET (format 16:9)
  - Si le projet a des images : on affiche la 1re.
    Un clic ouvre toute la galerie en plein écran.
  - Sinon : une couverture « texte » aux couleurs du projet.
  ════════════════════════════════════════════════
*/

type Props = {
  project: Project;
  sizes: string; // largeur affichée de l'image, pour que Next.js choisisse la bonne taille
  priority?: boolean; // true = image chargée tout de suite (en haut de page)
  className?: string; // classes supplémentaires
};

export default function ProjectCover({ project, sizes, priority = false, className = "" }: Props) {
  // Position de l'image ouverte en plein écran (null = aucune)
  const [imageOuverte, setImageOuverte] = useState<number | null>(null);
  const images = project.images;
  const cadre = "relative block aspect-video w-full overflow-hidden rounded-2xl " + className;

  // ─── Cas 1 bis : captures de téléphone (format vertical) ───
  // On montre les 3 premières côte à côte, comme 3 téléphones posés sur la couleur du projet.
  if (images.length > 0 && project.capturesMobiles) {
    const troisPremieres = images.slice(0, 3);
    const fond = "radial-gradient(120% 120% at 0% 0%, " + project.accent + " 0%, #16100D 100%)";

    return (
      <>
        <button
          type="button"
          onClick={() => setImageOuverte(0)}
          aria-label={"Agrandir les images de " + project.title}
          className={"group/couverture " + cadre}
          style={{ background: fond }}
        >
          <div className="absolute inset-x-0 top-[8%] flex h-[105%] justify-center gap-[4%] transition-transform duration-700 group-hover/couverture:-translate-y-[4%]">
            {troisPremieres.map((image, position) => {
              // Le téléphone du milieu est un peu plus haut que les deux autres
              const decalage = position === 1 ? "" : "mt-[6%]";
              return (
                <div key={image.src} className={"relative aspect-[1/2.16] h-full overflow-hidden rounded-[1.2rem] border-4 border-black/70 shadow-2xl " + decalage}>
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 220px, 30vw" priority={priority} className="object-cover object-top" />
                </div>
              );
            })}
          </div>

          {images.length > 1 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-night/80 px-3 py-1.5 text-xs font-semibold text-fg backdrop-blur">
              <Images className="size-3.5" aria-hidden="true" /> {images.length} captures
            </span>
          )}
        </button>

        {imageOuverte !== null && <Lightbox images={images} index={imageOuverte} onChange={setImageOuverte} onClose={() => setImageOuverte(null)} />}
      </>
    );
  }

  // ─── Cas 1 : le projet a des images ───
  if (images.length > 0) {
    const premiere = images[0];

    return (
      <>
        <button type="button" onClick={() => setImageOuverte(0)} aria-label={"Agrandir les images de " + project.title} className={"group/couverture bg-night-3 " + cadre}>
          <Image
            src={premiere.src}
            alt={premiere.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-left-top transition-transform duration-700 group-hover/couverture:scale-[1.04]"
          />

          {/* Pastille « 7 captures » */}
          {images.length > 1 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-night/80 px-3 py-1.5 text-xs font-semibold text-fg backdrop-blur">
              <Images className="size-3.5" aria-hidden="true" /> {images.length} captures
            </span>
          )}
        </button>

        {imageOuverte !== null && <Lightbox images={images} index={imageOuverte} onChange={setImageOuverte} onClose={() => setImageOuverte(null)} />}
      </>
    );
  }

  // ─── Cas 2 : pas encore d'images → couverture « texte » ───
  // Dégradé : de la couleur du projet (en haut à gauche) vers le brun foncé du site
  const degrade = "radial-gradient(130% 130% at 0% 0%, " + project.accent + " 0%, #16100D 100%)";
  const aUneDemoVideo = Boolean(project.demo && project.demo.href);

  return (
    <div className={cadre} style={{ background: degrade }}>
      <span className="absolute left-6 top-4 font-mono text-[11px] uppercase tracking-widest text-white/75">{project.subtitle}</span>

      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
        {aUneDemoVideo && <Play className="size-3 fill-current" aria-hidden="true" />}
        {aUneDemoVideo ? "Démo vidéo" : "Captures à venir"}
      </span>

      {/* Titre court (coverTitle) s'il existe, sinon le titre du projet */}
      <span className="absolute bottom-5 left-6 right-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none tracking-tight text-white">
        {project.coverTitle || project.title}
      </span>
    </div>
  );
}

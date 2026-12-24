"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";

/*
  ════════════════════════════════════════════════
  LIGHTBOX : affiche une image en plein écran.
  - Flèches ← → (boutons ou clavier) : image précédente / suivante
  - Touche Échap ou bouton ✕ : fermer
  - Sur téléphone : glisser à gauche/droite pour changer d'image,
    glisser vers le bas pour fermer
  ════════════════════════════════════════════════
*/

type Props = {
  images: ProjectImage[]; // toutes les images de la galerie
  index: number; // position de l'image affichée (0 = la première)
  onChange: (nouvelIndex: number) => void; // appelé pour changer d'image
  onClose: () => void; // appelé pour fermer la lightbox
};

// Distance minimale (en pixels) pour qu'un glissement du doigt compte
const DISTANCE_MINIMALE = 60;

export default function Lightbox({ images, index, onChange, onClose }: Props) {
  const boutonFermer = useRef<HTMLButtonElement>(null);
  // Position du doigt au début d'un glissement
  const departDuDoigt = useRef({ x: 0, y: 0 });

  const nombreImages = images.length;
  const image = images[index];

  // Passe à l'image précédente (si on est sur la première, on va à la dernière)
  function imagePrecedente() {
    if (index === 0) {
      onChange(nombreImages - 1);
    } else {
      onChange(index - 1);
    }
  }

  // Passe à l'image suivante (si on est sur la dernière, on revient à la première)
  function imageSuivante() {
    if (index === nombreImages - 1) {
      onChange(0);
    } else {
      onChange(index + 1);
    }
  }

  // À l'ouverture : on bloque le défilement de la page et on place le curseur clavier sur « Fermer ».
  // À la fermeture : on remet tout comme avant.
  useEffect(() => {
    const elementActifAvant = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    boutonFermer.current?.focus();

    return () => {
      document.body.style.overflow = "";
      elementActifAvant?.focus();
    };
  }, []);

  // Raccourcis clavier
  useEffect(() => {
    function quandOnAppuieSurUneTouche(evenement: KeyboardEvent) {
      if (evenement.key === "Escape") onClose();
      if (evenement.key === "ArrowLeft") imagePrecedente();
      if (evenement.key === "ArrowRight") imageSuivante();
    }

    window.addEventListener("keydown", quandOnAppuieSurUneTouche);
    // Quand la lightbox se ferme, on arrête d'écouter le clavier
    return () => window.removeEventListener("keydown", quandOnAppuieSurUneTouche);
  });

  // Glissement du doigt : on note où il commence…
  function debutDuGlissement(evenement: React.TouchEvent) {
    departDuDoigt.current = { x: evenement.touches[0].clientX, y: evenement.touches[0].clientY };
  }

  // …puis, quand le doigt se lève, on regarde dans quelle direction il est allé
  function finDuGlissement(evenement: React.TouchEvent) {
    const deplacementX = evenement.changedTouches[0].clientX - departDuDoigt.current.x;
    const deplacementY = evenement.changedTouches[0].clientY - departDuDoigt.current.y;
    const glissementHorizontal = Math.abs(deplacementX) > Math.abs(deplacementY);

    if (glissementHorizontal && deplacementX < -DISTANCE_MINIMALE) imageSuivante(); // vers la gauche
    if (glissementHorizontal && deplacementX > DISTANCE_MINIMALE) imagePrecedente(); // vers la droite
    if (!glissementHorizontal && deplacementY > DISTANCE_MINIMALE) onClose(); // vers le bas
  }

  // Un clic sur le fond (et pas sur l'image) ferme la lightbox
  function clicSurLeFond(evenement: React.MouseEvent) {
    if (evenement.target === evenement.currentTarget) onClose();
  }

  // Exemple : « 03 / 07 »
  const compteur = String(index + 1).padStart(2, "0") + " / " + String(nombreImages).padStart(2, "0");

  // createPortal : on affiche la lightbox directement dans <body>, par-dessus toute la page
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={"Galerie, image " + (index + 1) + " sur " + nombreImages} className="lb-in fixed inset-0 z-[100] flex flex-col bg-[#16100D]/95 text-white">
      {/* Barre du haut : compteur + bouton fermer */}
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <span className="font-mono text-sm font-bold text-white/60">{compteur}</span>
        <button ref={boutonFermer} type="button" onClick={onClose} aria-label="Fermer (Échap)" className="grid size-11 place-items-center rounded-lg border border-white/20 hover:bg-white/10">
          <X className="size-5" />
        </button>
      </div>

      {/* Zone de l'image */}
      <div className="relative flex-1 touch-none select-none" onClick={clicSurLeFond} onTouchStart={debutDuGlissement} onTouchEnd={finDuGlissement}>
        <div className="pointer-events-none absolute inset-4 md:inset-x-20 md:inset-y-4">
          <Image key={image.src} src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" priority />
        </div>

        {/* Flèches (seulement s'il y a plusieurs images, et cachées sur téléphone) */}
        {nombreImages > 1 && (
          <>
            <button
              type="button"
              onClick={imagePrecedente}
              aria-label="Image précédente"
              className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 hover:bg-white/10 md:grid"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={imageSuivante}
              aria-label="Image suivante"
              className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 hover:bg-white/10 md:grid"
            >
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </div>

      {/* Légende = texte alternatif de l'image */}
      <p className="px-4 pb-5 pt-2 text-center text-sm text-white/60 md:px-6">{image.alt}</p>
    </div>,
    document.body,
  );
}

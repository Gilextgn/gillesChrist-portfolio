"use client";

import { useEffect, useRef, useState } from "react";

/*
  ════════════════════════════════════════════════
  FRISE DU PARCOURS
  Une ligne verticale se remplit quand on fait défiler la page.
  Chaque étape « s'allume » quand la ligne l'atteint.
  ════════════════════════════════════════════════
*/

/** Une étape du parcours */
export type Step = {
  when: string; // petit libellé à gauche (ex. « Thèse »)
  title: string; // titre de l'étape
  text: string; // description
};

// La « ligne de lecture » est placée à 60 % de la hauteur de l'écran.
// Une étape s'allume quand son point passe au-dessus de cette ligne.
const LIGNE_DE_LECTURE = 0.6;

export default function Timeline({ steps }: { steps: Step[] }) {
  const liste = useRef<HTMLOListElement>(null);

  // Remplissage de la ligne, entre 0 (vide) et 1 (pleine)
  const [remplissage, setRemplissage] = useState(0);
  // Nombre d'étapes allumées
  const [etapesAllumees, setEtapesAllumees] = useState(0);

  useEffect(() => {
    // Si le visiteur a demandé moins d'animations : tout est allumé d'office
    const moinsDAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (moinsDAnimations) {
      setRemplissage(1);
      setEtapesAllumees(steps.length);
      return;
    }

    function mettreAJour() {
      if (!liste.current) return;

      const hauteurLigne = window.innerHeight * LIGNE_DE_LECTURE;
      const cadre = liste.current.getBoundingClientRect();

      // Quelle part de la frise est passée au-dessus de la ligne de lecture ?
      let part = (hauteurLigne - cadre.top) / cadre.height;
      if (part < 0) part = 0;
      if (part > 1) part = 1;
      setRemplissage(part);

      // Combien de points sont passés au-dessus de la ligne de lecture ?
      const points = liste.current.querySelectorAll("[data-point]");
      let compteur = 0;
      points.forEach((point) => {
        if (point.getBoundingClientRect().top < hauteurLigne) compteur = compteur + 1;
      });
      setEtapesAllumees(compteur);
    }

    mettreAJour();
    window.addEventListener("scroll", mettreAJour);
    window.addEventListener("resize", mettreAJour);

    // Quand la frise disparaît de la page, on arrête d'écouter
    return () => {
      window.removeEventListener("scroll", mettreAJour);
      window.removeEventListener("resize", mettreAJour);
    };
  }, [steps.length]);

  return (
    <ol ref={liste} className="relative mt-14">
      {/* Le rail gris (fond de la ligne) */}
      <span className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-fg/15 md:left-[13.5rem]" aria-hidden="true" />
      {/* La partie colorée, dont la hauteur suit le défilement */}
      <span
        className="absolute left-4 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent to-ochre md:left-[13.5rem]"
        style={{ height: remplissage * 100 + "%" }}
        aria-hidden="true"
      />

      {steps.map((etape, position) => {
        const estAllumee = position < etapesAllumees;
        const estLaPremiere = position === 0; // l'étape « En ce moment »

        // Classes qui changent selon que l'étape est allumée ou non
        const stylePoint = estAllumee ? "scale-125 border-accent bg-accent" : "border-fg/25 bg-night";
        const styleLibelle = estAllumee ? "text-accent" : "text-muted";
        const styleContenu = estAllumee ? "opacity-100 translate-x-0" : "opacity-35 translate-x-3";

        return (
          <li key={etape.title} className="relative grid grid-cols-[2rem_1fr] gap-x-4 py-9 md:grid-cols-[12rem_3rem_1fr] md:gap-x-0">
            {/* Le point sur la ligne */}
            <span className="col-start-1 row-span-2 row-start-1 flex justify-center pt-1.5 md:col-start-2 md:row-span-1" aria-hidden="true">
              <span data-point className={"relative size-4 rounded-full border-2 transition-all duration-500 " + stylePoint}>
                {/* Petit battement sur l'étape en cours */}
                {estLaPremiere && estAllumee && <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />}
              </span>
            </span>

            {/* Le libellé (à gauche sur ordinateur, au-dessus sur téléphone) */}
            <p className={"col-start-2 row-start-1 text-sm font-medium transition-colors duration-500 md:col-start-1 md:pr-6 md:pt-1 md:text-right " + styleLibelle}>{etape.when}</p>

            {/* Le titre et le texte */}
            <div className={"col-start-2 row-start-2 mt-1 transition-all duration-700 md:col-start-3 md:row-start-1 md:mt-0 md:pl-6 " + styleContenu}>
              <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{etape.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{etape.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/*
  ════════════════════════════════════════════════
  APPARITION AU DÉFILEMENT
  Entoure un bloc avec <Reveal> … </Reveal> :
  il apparaîtra en fondu (avec une légère montée)
  au moment où il entre dans l'écran.
  L'animation elle-même est écrite dans app/globals.css (classes .reveal et .in).
  ════════════════════════════════════════════════
*/

type Props = {
  children: ReactNode;
  delay?: number; // retard en millisecondes (pour décaler des cartes d'une même rangée)
  as?: ElementType; // balise HTML à utiliser (« div » par défaut, « li » dans une liste…)
  className?: string;
};

export default function Reveal({ children, delay = 0, as = "div", className = "" }: Props) {
  const bloc = useRef<HTMLElement>(null);
  // En React, une balise choisie dynamiquement doit commencer par une majuscule
  const Balise = as;

  useEffect(() => {
    const element = bloc.current;
    if (!element) return;

    // IntersectionObserver prévient quand l'élément devient visible à l'écran
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (entrees[0].isIntersecting) {
          element.classList.add("in"); // déclenche l'animation (voir globals.css)
          observateur.disconnect(); // une seule fois suffit
        }
      },
      // threshold 0.12 = quand 12 % du bloc est visible ; rootMargin = un peu avant le bas de l'écran
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observateur.observe(element);
    return () => observateur.disconnect();
  }, []);

  // --d : le retard, lu par la classe .reveal dans globals.css
  const style = { "--d": delay + "ms" } as React.CSSProperties;

  return (
    <Balise ref={bloc} className={"reveal " + className} style={style}>
      {children}
    </Balise>
  );
}

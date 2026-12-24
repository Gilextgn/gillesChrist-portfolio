"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

/*
  ════════════════════════════════════════════════
  BARRE DE NAVIGATION (toujours visible en haut de l'écran)
  Sur la page d'accueil, le lien de la section visible est mis en avant.
  ════════════════════════════════════════════════
*/

// Les liens du menu.
// « section » = l'identifiant (id) de la section correspondante sur la page d'accueil.
const liens = [
  { adresse: "/#accueil", texte: "Accueil", section: "accueil" },
  { adresse: "/#apropos", texte: "À propos", section: "apropos" },
  { adresse: "/projets", texte: "Projets", section: "projets" },
  { adresse: "/#outils", texte: "Outils", section: "outils" },
  { adresse: "/#parcours", texte: "Parcours", section: "parcours" },
  { adresse: "/#contact", texte: "Contact", section: "contact" },
];

type Lien = (typeof liens)[number];

export default function Nav() {
  // Adresse de la page actuelle (ex. « / » ou « /projets/sigs »)
  const pageActuelle = usePathname();
  const estSurLAccueil = pageActuelle === "/";

  // Le menu mobile est-il ouvert ?
  const [menuOuvert, setMenuOuvert] = useState(false);
  // La section actuellement visible à l'écran (sur l'accueil)
  const [sectionVisible, setSectionVisible] = useState("");

  // Quand on change de page, on referme le menu mobile
  useEffect(() => {
    setMenuOuvert(false);
  }, [pageActuelle]);

  // Sur l'accueil : on surveille quelle section passe au milieu de l'écran
  useEffect(() => {
    if (!estSurLAccueil) {
      setSectionVisible("");
      return;
    }

    // IntersectionObserver prévient quand un élément entre dans une zone de l'écran.
    // Ici la zone est une bande fine au milieu de l'écran (on retire 45 % en haut et 50 % en bas).
    const observateur = new IntersectionObserver(
      (elements) => {
        elements.forEach((element) => {
          if (element.isIntersecting) setSectionVisible(element.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    liens.forEach((lien) => {
      const section = document.getElementById(lien.section);
      if (section) observateur.observe(section);
    });

    // Quand on quitte l'accueil, on arrête la surveillance
    return () => observateur.disconnect();
  }, [estSurLAccueil]);

  // Ce lien doit-il être mis en avant ?
  function estActif(lien: Lien) {
    // « Projets » est actif sur toutes les pages /projets…
    if (lien.section === "projets" && pageActuelle.startsWith("/projets")) return true;
    // …et pour tous les liens : quand leur section est visible sur l'accueil
    return estSurLAccueil && sectionVisible === lien.section;
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      {/* force-dark : la barre reste sombre, même en mode clair */}
      <nav
        aria-label="Navigation principale"
        className="force-dark mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-fg/10 bg-night/90 px-2 text-fg shadow-2xl backdrop-blur-md md:h-16"
      >
        {/* Logo + nom */}
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight sm:text-lg">
          <span className="grid size-10 place-items-center rounded-full bg-accent font-display text-base italic text-on-accent md:size-11" aria-hidden="true">
            gc
          </span>
          <span>
            Gilles-Christ <span className="text-accent">TOGNISSE</span>
          </span>
        </Link>

        {/* Liens (ordinateur uniquement) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {liens.map((lien) => {
            const actif = estActif(lien);
            return (
              <li key={lien.adresse}>
                <Link
                  href={lien.adresse}
                  aria-current={actif ? "page" : undefined}
                  className={"relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors " + (actif ? "text-accent" : "text-muted hover:text-fg")}
                >
                  {lien.texte}
                  {/* Petit trait sous le lien actif */}
                  {actif && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Boutons de droite */}
        <div className="flex items-center gap-2">
          <a href={site.cv} download className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-fg xl:inline-flex">
            CV (PDF)
          </a>
          <ThemeToggle />
          <Link href="/#contact" className="hidden rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-accent sm:inline-flex">
            Me contacter
          </Link>

          {/* Bouton du menu (téléphone et tablette uniquement) */}
          <button
            type="button"
            onClick={() => setMenuOuvert(!menuOuvert)}
            aria-expanded={menuOuvert}
            aria-controls="menu-mobile"
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-10 place-items-center rounded-full border border-fg/15 lg:hidden"
          >
            {menuOuvert ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Menu déroulant pour téléphone */}
      {menuOuvert && (
        <div id="menu-mobile" className="force-dark mx-auto mt-2 max-w-6xl rounded-3xl border border-fg/10 bg-night px-5 pb-6 pt-2 text-fg shadow-2xl lg:hidden">
          <ul>
            {liens.map((lien) => (
              <li key={lien.adresse} className="border-b border-fg/10">
                <Link
                  href={lien.adresse}
                  onClick={() => setMenuOuvert(false)}
                  aria-current={estActif(lien) ? "page" : undefined}
                  className={"block py-4 font-display text-2xl font-bold " + (estActif(lien) ? "text-accent" : "")}
                >
                  {lien.texte}
                </Link>
              </li>
            ))}
          </ul>
          <a href={site.cv} download className="mt-4 inline-block text-sm text-muted underline underline-offset-4">
            Télécharger mon CV (PDF)
          </a>
        </div>
      )}
    </header>
  );
}

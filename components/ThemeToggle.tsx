"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/*
  ════════════════════════════════════════════════
  BOUTON SOLEIL / LUNE : passe du mode sombre au mode clair.
  Le choix est enregistré dans le navigateur (localStorage),
  pour être retrouvé à la prochaine visite.
  ════════════════════════════════════════════════
*/

type Theme = "light" | "dark";

/** Renvoie le thème affiché en ce moment */
function themeActuel(): Theme {
  // 1. Le visiteur a-t-il déjà choisi un thème sur ce site ?
  const themeChoisi = document.documentElement.dataset.theme;
  if (themeChoisi === "light" || themeChoisi === "dark") return themeChoisi;

  // 2. Sinon, on suit le réglage de son appareil
  const appareilEnModeClair = window.matchMedia("(prefers-color-scheme: light)").matches;
  return appareilEnModeClair ? "light" : "dark";
}

export default function ThemeToggle() {
  // null tant que la page n'est pas chargée (on ne connaît pas encore le thème)
  const [theme, setTheme] = useState<Theme | null>(null);

  // Au chargement, on lit le thème actuel
  useEffect(() => {
    setTheme(themeActuel());
  }, []);

  function changerDeTheme() {
    const nouveauTheme: Theme = themeActuel() === "dark" ? "light" : "dark";

    // On l'applique : app/globals.css change les couleurs selon data-theme
    document.documentElement.dataset.theme = nouveauTheme;

    // On l'enregistre pour la prochaine visite
    try {
      localStorage.setItem("theme", nouveauTheme);
    } catch {
      // Certains navigateurs (navigation privée) refusent : ce n'est pas grave
    }

    setTheme(nouveauTheme);
  }

  const estEnModeClair = theme === "light";

  return (
    <button
      type="button"
      onClick={changerDeTheme}
      aria-label={estEnModeClair ? "Passer en mode sombre" : "Passer en mode clair"}
      className="grid size-10 place-items-center rounded-full border border-fg/15 text-fg transition-colors hover:border-fg/40"
    >
      {/* En mode clair on montre la lune (pour passer en sombre), et inversement */}
      {estEnModeClair ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}

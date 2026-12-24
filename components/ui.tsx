import Link from "next/link";
import type { ReactNode, SVGProps } from "react";

/*
  ════════════════════════════════════════════════
  PETITS ÉLÉMENTS RÉUTILISÉS PARTOUT
  - Label  : le petit titre de section « —— PROJETS »
  - Button : les boutons arrondis
  - GithubIcon, LinkedinIcon : les logos
  ════════════════════════════════════════════════
*/

/** Petit titre de section, précédé d'un trait : « —— PROJETS » */
export function Label({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return (
    <p className={"flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] " + className}>
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

// Les deux styles de bouton
const stylesDeBouton = {
  primary: "bg-accent text-on-accent hover:bg-ochre", // bouton plein, couleur terre cuite
  ghost: "border border-fg/20 text-fg hover:border-fg/50 hover:bg-fg/5", // bouton avec juste un contour
};

type ButtonProps = {
  href: string; // où mène le bouton
  children: ReactNode; // le texte (et l'icône) du bouton
  variant?: "primary" | "ghost";
  className?: string; // classes supplémentaires
  download?: boolean; // true = télécharge le fichier (pour le CV)
};

/**
 * Bouton-lien arrondi.
 * - Lien vers une page du site (ex. « /projets », « #contact ») → composant Link de Next.js (navigation rapide)
 * - Lien externe, e-mail ou fichier PDF → balise <a> classique
 */
export function Button({ href, children, variant = "primary", className = "", download = false }: ButtonProps) {
  const classes = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors " + stylesDeBouton[variant] + " " + className;

  const estExterne = href.startsWith("http");
  const estUnEmail = href.startsWith("mailto:");
  const estUnPdf = href.endsWith(".pdf");

  if (estExterne || estUnEmail || estUnPdf) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        // Les sites externes s'ouvrent dans un nouvel onglet
        target={estExterne ? "_blank" : undefined}
        rel={estExterne ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/* Logos (dessins SVG copiés depuis les sites officiels) */
export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

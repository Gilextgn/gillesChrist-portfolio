import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Button, GithubIcon, LinkedinIcon } from "./ui";

/*
  ════════════════════════════════════════════════
  SECTION D'ACCUEIL
  À gauche : ton nom, une phrase, les boutons.
  À droite : ta photo.
  En dessous : une bande avec tes domaines.
  ════════════════════════════════════════════════
*/

// Tes spécialités, affichées en petites étiquettes sous la phrase d'accroche
const specialites = ["SaaS multi-tenant", "Laravel", "React · Next.js", "Angular · Spring Boot", "Temps réel"];

// Tes réseaux
const reseaux = [
  { lien: site.github, nom: "GitHub", icone: <GithubIcon className="size-4" /> },
  { lien: site.linkedin, nom: "LinkedIn", icone: <LinkedinIcon className="size-4" /> },
  { lien: "mailto:" + site.email, nom: "E-mail", icone: <Mail className="size-4" /> },
];

// Tes domaines, affichés dans la bande en bas de la section
const domaines = ["Applications SaaS", "API Laravel", "Interfaces React & Next.js", "Temps réel", "Paiements mobiles"];

// Nombre de copies pâles du prénom (effet « écho »)
const copiesEcho = [1, 2, 3, 4, 5];

/**
 * Retard d'apparition d'un élément (en millisecondes).
 * Exemple : delai(300) → l'élément apparaît 0,3 seconde après le chargement.
 * La valeur est lue par la classe CSS « rise » (voir app/globals.css).
 */
function delai(ms: number) {
  const style = { "--d": ms + "ms" };
  return style as React.CSSProperties;
}

/** Numéro d'une copie de l'écho (1 = la plus proche du prénom, 5 = la plus haute et la plus pâle) */
function numeroEcho(numero: number) {
  const style = { "--i": numero };
  return style as React.CSSProperties;
}

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Halo de couleur chaude, derrière la photo */}
      <div
        className="pointer-events-none absolute -right-40 top-10 size-[720px] rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--c-accent) 18%, transparent), transparent 75%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:px-8 lg:grid-cols-12 lg:gap-8">
        {/* ─── COLONNE DE GAUCHE ─── */}
        <div className="lg:col-span-7">
          {/* Badge « disponible » */}
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-fg/15 bg-night-2/70 px-4 py-2 text-sm text-muted">
            <span className="size-2 rounded-full bg-olive" aria-hidden="true" />
            Disponible pour un poste, un stage ou une mission
          </p>

          <h1 className="mt-10">
            {/* Texte lu par les lecteurs d'écran (le reste est décoratif) */}
            <span className="sr-only">Gilles-Christ TOGNISSE, développeur full-stack</span>

            <span aria-hidden="true" style={delai(80)} className="rise block font-display text-xl italic text-muted md:text-2xl">
              Bonjour, je suis
            </span>

            {/* Le prénom, avec ses copies pâles empilées au-dessus (effet écho) */}
            <span aria-hidden="true" className="echo isolate mt-[0.7em] whitespace-nowrap font-tech text-[clamp(2.3rem,6.3vw,6rem)] font-bold uppercase leading-[0.95] tracking-tight text-accent">
              {copiesEcho.map((numero) => (
                <span key={numero} className="echo-ghost" style={numeroEcho(numero)}>
                  Gilles-Christ
                </span>
              ))}
              <span style={delai(120)} className="rise relative block">
                Gilles-Christ
              </span>
            </span>

            {/* Le nom de famille */}
            <span aria-hidden="true" style={delai(220)} className="rise mt-1 block font-tech text-[clamp(1.6rem,3.9vw,3.7rem)] font-medium uppercase leading-none tracking-[0.3em] text-fg">
              Tognisse
            </span>
          </h1>

          {/* Phrase d'accroche */}
          <p style={delai(320)} className="rise mt-8 max-w-xl text-xl leading-snug text-fg/85 md:text-2xl">
            Développeur full-stack à Cotonou. Je conçois et livre des <span className="font-semibold text-accent">SaaS complets</span>, de la règle métier
            jusqu&apos;au déploiement.
          </p>

          {/* Spécialités */}
          <ul style={delai(380)} className="rise mt-6 flex flex-wrap gap-2" aria-label="Spécialités">
            {specialites.map((specialite) => (
              <li key={specialite} className="rounded-full border border-fg/15 px-3.5 py-1.5 text-sm text-fg/80">
                {specialite}
              </li>
            ))}
          </ul>

          {/* Boutons + réseaux */}
          <div style={delai(440)} className="rise mt-10 flex flex-wrap items-center gap-3">
            <Button href="#projets">
              Voir mes projets <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href={site.cv} variant="ghost" download>
              Télécharger mon CV
            </Button>

            <div className="ml-2 flex gap-2">
              {reseaux.map((reseau) => {
                // Les liens externes (http…) s'ouvrent dans un nouvel onglet
                const estExterne = reseau.lien.startsWith("http");
                return (
                  <a
                    key={reseau.nom}
                    href={reseau.lien}
                    aria-label={reseau.nom}
                    target={estExterne ? "_blank" : undefined}
                    rel={estExterne ? "noopener noreferrer" : undefined}
                    className="grid size-10 place-items-center rounded-full border border-fg/15 text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {reseau.icone}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* ─── COLONNE DE DROITE : LA PHOTO ─── */}
        <div style={delai(250)} className="rise lg:col-span-5">
          <div className="relative mx-auto w-[min(360px,82vw)] lg:mr-0 lg:w-[420px]">
            {/* Panneau terre cuite décalé derrière la photo */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-3xl bg-accent" aria-hidden="true" />

            {/* La photo, en forme d'arche */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-night-3">
              <Image src={site.portrait} alt="Portrait de Gilles-Christ TOGNISSE" fill priority sizes="(min-width: 1024px) 420px, 82vw" className="object-cover object-top" />
            </div>

            <Sceau />

            {/* Petite carte « chiffre clé » posée sur la photo */}
            <div className="absolute -left-4 bottom-10 rounded-2xl border border-fg/10 bg-night/95 px-5 py-4 shadow-2xl md:-left-14">
              <p className="font-tech text-4xl font-bold leading-none text-fg">
                2<span className="text-accent">+</span>
              </p>
              <p className="mt-1 max-w-[11rem] text-xs leading-snug text-muted">SaaS conçus, développés et déployés seul</p>
            </div>
          </div>
        </div>
      </div>

      <BandeDomaines />
    </section>
  );
}

/** Sceau rond « Travaillons ensemble » : un lien vers la section contact */
function Sceau() {
  return (
    <a
      href="#contact"
      aria-label="Me contacter"
      className="group absolute -right-3 top-6 grid size-24 place-items-center rounded-full bg-fg text-night shadow-2xl transition-transform hover:scale-105 md:-right-4 md:size-28"
    >
      {/* Le texte suit un cercle invisible (balise textPath) et tourne lentement */}
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full motion-safe:animate-[spin_24s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id="cercle-sceau" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text fill="currentColor" fontSize="10" fontFamily="var(--font-jb), monospace" fontWeight="600" letterSpacing="1">
          <textPath href="#cercle-sceau" textLength="272" lengthAdjust="spacing">
            TRAVAILLONS ENSEMBLE · DISPONIBLE ·
          </textPath>
        </text>
      </svg>
      <span className="grid size-10 place-items-center rounded-full bg-accent text-on-accent transition-transform group-hover:-rotate-45">
        <ArrowRight className="size-5" aria-hidden="true" />
      </span>
    </a>
  );
}

/** Bande sombre avec tes domaines (elle ne défile pas) */
function BandeDomaines() {
  return (
    <div className="force-dark relative mt-28 border-b-4 border-accent bg-night text-fg">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-6 md:px-8 xl:justify-between">
        {domaines.map((domaine, position) => (
          <li key={domaine} className="flex items-center gap-5 font-display text-base font-semibold italic md:text-lg">
            {/* Une étoile avant chaque domaine, sauf le premier */}
            {position > 0 && (
              <span className="not-italic text-accent" aria-hidden="true">
                ✦
              </span>
            )}
            {domaine}
          </li>
        ))}
      </ul>
    </div>
  );
}

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { Button, Label } from "./ui";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  SECTION « QUI EST GILLES-CHRIST ? »
  À gauche : ta photo dans un cadre terre cuite, avec des étiquettes inclinées.
  À droite : ta présentation, 4 repères, le bouton CV et ta signature.
  ════════════════════════════════════════════════
*/

// Étiquettes posées sur la photo.
// angle = inclinaison en degrés ; gauche / haut = position dans le cadre (en %)
const etiquettes = [
  { texte: "Laravel", angle: -8, gauche: "4%", haut: "70%" },
  { texte: "React & Next.js", angle: 6, gauche: "46%", haut: "64%" },
  { texte: "SaaS", angle: -4, gauche: "10%", haut: "82%" },
  { texte: "Temps réel", angle: 9, gauche: "52%", haut: "79%" },
  { texte: "Angular · Spring Boot", angle: -3, gauche: "16%", haut: "92%" },
];

// Les 4 repères affichés sous la présentation
const reperes = [
  { titre: "Formation", valeur: "UCAO-UUC, Cotonou" },
  { titre: "Thèse", valeur: "Mention Bien" },
  { titre: "Basé à", valeur: "Cotonou · remote possible" },
  { titre: "En ce moment", valeur: "Projet Angular & Spring Boot" },
];

export default function About() {
  return (
    <section id="apropos" className="force-dark border-t-4 border-accent bg-night text-fg">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 py-28 md:px-8 md:py-32 lg:grid-cols-12">
        {/* Photo dans un cadre terre cuite à coins coupés (.notch-lg, voir globals.css) */}
        <Reveal className="relative mx-auto w-full max-w-[440px] lg:col-span-5">
          <div className="notch-lg relative aspect-[4/5] bg-accent">
            <div className="absolute inset-x-8 bottom-0 top-10 overflow-hidden rounded-t-[999px]">
              <Image src={site.portrait} alt="" fill sizes="(min-width: 1024px) 380px, 80vw" className="object-cover object-top" />
            </div>
          </div>
          <ul aria-label="Mots-clés">
            {etiquettes.map((etiquette) => (
              <li
                key={etiquette.texte}
                className="absolute whitespace-nowrap rounded-full border-2 border-accent bg-night px-4 py-1.5 text-sm font-semibold text-fg shadow-xl"
                style={{ left: etiquette.gauche, top: etiquette.haut, transform: "rotate(" + etiquette.angle + "deg)" }}
              >
                {etiquette.texte}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <Label>À propos</Label>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
            Qui est <span className="italic text-accent">Gilles-Christ</span> ?
          </h2>
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Je suis développeur full-stack à Cotonou. J&apos;aime partir d&apos;un vrai problème de terrain, comme une école qui ne sait plus qui
              lui doit quoi ou un service d&apos;urgences qui perd de précieuses minutes, pour en faire un outil simple et fiable.
            </p>
            <p>
              J&apos;ai conçu et livré seul deux SaaS complets, de l&apos;analyse des règles métier au déploiement. En ce moment, je travaille sur un projet en <span className="text-fg">Angular et Spring Boot</span>.
            </p>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/10 bg-fg/10">
            {reperes.map((repere) => (
              <div key={repere.titre} className="bg-night px-5 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{repere.titre}</dt>
                <dd className="mt-1 font-semibold">{repere.valeur}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button href={site.cv} download>
              Télécharger mon CV <ArrowDown className="size-4" aria-hidden="true" />
            </Button>
            <span className="font-signature text-5xl leading-none text-fg/90" aria-hidden="true">
              Gilles-Christ
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

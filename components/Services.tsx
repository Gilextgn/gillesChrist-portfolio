"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button, Label } from "./ui";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  SECTION « CE QUE JE FAIS »
  Une liste numérotée de services. Un clic sur un service l'ouvre
  (il passe en couleurs inversées et affiche ses détails).
  Un seul service est ouvert à la fois.
  ════════════════════════════════════════════════
*/

const services = [
  {
    titre: "Applications SaaS & métier",
    texte: "Des produits pensés pour être vendus et utilisés au quotidien : plusieurs établissements par compte, rôles fins, tableaux de bord, abonnements.",
    etiquettes: ["Multi-tenant", "Rôles & permissions", "Tableaux de bord", "Abonnements"],
  },
  {
    titre: "API & back-end solides",
    texte: "Des API structurées par domaine, des règles de gestion verrouillées (paiements non modifiables, verrous anti-collision) et des tests automatisés.",
    etiquettes: ["Laravel 11", "Spring Boot", "API REST", "PHPUnit"],
  },
  {
    titre: "Interfaces web, mobile d'abord",
    texte: "Des écrans simples qui vont droit au but, même quand les règles derrière sont complexes. Conçus pour le téléphone avant l'ordinateur.",
    etiquettes: ["React 19", "Next.js", "Angular", "Vue & Inertia", "Tailwind CSS"],
  },
  {
    titre: "Temps réel & notifications",
    texte: "Alertes instantanées, files d'attente qui se mettent à jour seules : quand chaque seconde compte, l'information arrive sans recharger la page.",
    etiquettes: ["WebSockets", "Laravel Reverb", "Files priorisées"],
  },
  {
    titre: "Paiements & mise en production",
    texte: "Intégration du paiement mobile, reçus PDF et QR code, conteneurisation et déploiement continu jusqu'à la mise en ligne.",
    etiquettes: ["Kkiapay", "Docker", "Render", "Vercel"],
  },
];

export default function Services() {
  // Position du service ouvert (0 = le premier). -1 = aucun service ouvert.
  const [serviceOuvert, setServiceOuvert] = useState(0);

  function cliquerSurUnService(position: number) {
    // Un clic sur le service déjà ouvert le referme
    if (serviceOuvert === position) {
      setServiceOuvert(-1);
    } else {
      setServiceOuvert(position);
    }
  }

  return (
    <section id="expertise" className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-36">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label>Ce que je fais</Label>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
            Comment je donne vie
            <br />à vos <span className="italic text-accent">idées</span>
          </h2>
        </div>
        <Button href="#projets" variant="ghost">
          Voir les réalisations <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
      </Reveal>

      <ul className="mt-14 space-y-3">
        {services.map((service, position) => {
          const estOuvert = serviceOuvert === position;
          const numero = String(position + 1).padStart(2, "0") + ".";

          // Couleurs inversées quand le service est ouvert
          const styleCarte = estOuvert ? "bg-fg text-night" : "bg-night-2 text-fg hover:bg-night-3";
          const styleFleche = estOuvert ? "rotate-45 bg-accent text-on-accent" : "bg-accent/15 text-accent";

          return (
            <Reveal as="li" key={service.titre} delay={position * 70}>
              {/* .notch : découpe en escalier en haut à gauche (voir globals.css) */}
              <button
                type="button"
                onClick={() => cliquerSurUnService(position)}
                aria-expanded={estOuvert}
                className={"notch grid w-full grid-cols-[3.5rem_1fr_auto] items-start gap-4 px-5 pb-6 pt-9 text-left transition-colors duration-300 md:grid-cols-[8rem_1fr_auto] md:px-8 " + styleCarte}
              >
                <span className={"pt-1 font-mono text-sm " + (estOuvert ? "text-accent" : "text-muted")}>{numero}</span>

                <span>
                  <span className="block font-display text-2xl font-semibold tracking-tight md:text-4xl">{service.titre}</span>

                  {/* Détails, visibles seulement quand le service est ouvert */}
                  {estOuvert && (
                    <span className="lb-in block">
                      <span className="mt-4 flex flex-wrap gap-2">
                        {service.etiquettes.map((etiquette) => (
                          <span key={etiquette} className="rounded-full border border-night/20 px-3 py-1 text-xs font-medium">
                            {etiquette}
                          </span>
                        ))}
                      </span>
                      <span className="mt-4 block max-w-2xl leading-relaxed opacity-75">{service.texte}</span>
                    </span>
                  )}
                </span>

                <span className={"grid size-11 place-items-center rounded-full transition-transform duration-300 " + styleFleche} aria-hidden="true">
                  <ArrowUpRight className="size-5" />
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

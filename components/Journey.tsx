import { Label } from "./ui";
import Reveal from "./Reveal";
import Timeline, { type Step } from "./Timeline";

/*
  ════════════════════════════════════════════════
  SECTION « MON PARCOURS »
  Les étapes vont de la plus récente (en haut) à la plus ancienne.
  Pour ajouter une étape : copie un bloc { … } et modifie son texte.
  ════════════════════════════════════════════════
*/

const etapes: Step[] = [
  {
    when: "En ce moment",
    title: "Un projet en Angular et Spring Boot",
    text: "Je travaille sur une application d'entreprise avec Java et Spring Boot côté serveur, Angular côté interface.",
  },
  {
    when: "SaaS en solo",
    title: "SIGS et eDeal, de l'idée au produit déployé",
    text: "Analyse des règles métier, architecture, design UI/UX, tests, Docker, Render et Vercel — seul, de bout en bout.",
  },
  {
    when: "Explorations",
    title: "IA, paiement et intégration",
    text: "Un assistant RAG avec Llama 3.3, un prototype de paiement Kkiapay et des intégrations web.",
  },
  {
    when: "Thèse",
    title: "Clinika — Mention Bien",
    text: "Un système de dossiers médicaux avec alertes d'urgence en temps réel, réalisé en binôme.",
  },
  {
    when: "Formation",
    title: "Système Informatique et Logiciel — UCAO-UUC",
    text: "Ingénierie logicielle, modélisation UML, bases de données et implémentation d'applications.",
  },
];

export default function Journey() {
  return (
    <section id="parcours" className="border-t border-fg/10">
      <div className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-36">
        <Reveal>
          <Label>Parcours</Label>
          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-6xl">Mon parcours</h2>
        </Reveal>

        <Timeline steps={etapes} />
      </div>
    </section>
  );
}

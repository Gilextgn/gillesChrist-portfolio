import { stack } from "@/data/stack";
import { Label } from "./ui";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  SECTION « MA BOÎTE À OUTILS »
  Trois colonnes, remplies automatiquement depuis data/stack.ts :
  - Je maîtrise          → level: "maitrise"
  - J'utilise en projet  → level: "pratique"
  - En ce moment         → level: "actuel"
  ════════════════════════════════════════════════
*/

export default function Tools() {
  const technosMaitrisees = stack.filter((tech) => tech.level === "maitrise");
  const technosPratiquees = stack.filter((tech) => tech.level === "pratique");
  const technosActuelles = stack.filter((tech) => tech.level === "actuel");

  return (
    <section id="outils" className="border-t border-fg/10">
      <div className="mx-auto max-w-7xl px-4 py-28 md:px-8 md:py-32">
        <Reveal>
          <Label>Outils</Label>
          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-6xl">Ma boîte à outils</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Colonne 1 : en grand */}
          <Reveal className="lg:col-span-4">
            <h3 className="text-sm font-medium text-muted">Je maîtrise</h3>
            <ul className="mt-5 space-y-1">
              {technosMaitrisees.map((tech) => (
                <li key={tech.id} className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {tech.name}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Colonne 2 : en pastilles */}
          <Reveal delay={120} className="lg:col-span-4">
            <h3 className="text-sm font-medium text-muted">J&apos;utilise en projet</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {technosPratiquees.map((tech) => (
                <li key={tech.id} className="rounded-full border border-fg/15 px-4 py-2 text-base text-fg/90">
                  {tech.name}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Colonne 3 : carte terre cuite */}
          <Reveal delay={240} className="rounded-3xl bg-block p-8 text-block-fg lg:col-span-4">
            <h3 className="text-sm font-semibold">En ce moment</h3>
            <ul className="mt-4">
              {technosActuelles.map((tech) => (
                <li key={tech.id} className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                  {tech.name}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-block-fg/80">
              Je travaille actuellement sur un projet en Angular et Spring Boot (Java).
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/*
  ════════════════════════════════════════════════
  TES TECHNOLOGIES
  Utilisées dans la section « Ma boîte à outils » et sur les cartes de projets.

  Pour chaque technologie :
  - id    : identifiant court, utilisé dans data/projects.ts (champ stack)
  - name  : nom affiché
  - level : « maitrise » (je maîtrise), « pratique » (j'utilise en projet)
            ou « actuel » (ce sur quoi je travaille en ce moment)
  ════════════════════════════════════════════════
*/

export type Tech = {
  id: string;
  name: string;
  level: "maitrise" | "pratique" | "actuel";
};

export const stack: Tech[] = [
  // ── Langages ──
  { id: "php", name: "PHP", level: "maitrise" },
  { id: "javascript", name: "JavaScript", level: "maitrise" },
  { id: "htmlcss", name: "HTML / CSS", level: "maitrise" },
  { id: "typescript", name: "TypeScript", level: "pratique" },
  { id: "sql", name: "SQL", level: "maitrise" },
  { id: "java", name: "Java", level: "actuel" },

  // ── Front-end ──
  { id: "react", name: "React", level: "pratique" },
  { id: "nextjs", name: "Next.js", level: "pratique" },
  { id: "vue", name: "Vue.js", level: "pratique" },
  { id: "inertia", name: "Inertia.js", level: "pratique" },
  { id: "tailwind", name: "Tailwind CSS", level: "pratique" },
  { id: "bootstrap", name: "Bootstrap", level: "pratique" },
  { id: "tanstack", name: "TanStack Query", level: "pratique" },
  { id: "angular", name: "Angular", level: "actuel" },

  // ── Back-end ──
  { id: "laravel", name: "Laravel", level: "maitrise" },
  { id: "rest", name: "API REST", level: "maitrise" },
  { id: "sanctum", name: "Sanctum · RBAC", level: "pratique" },
  { id: "reverb", name: "Reverb · WebSockets", level: "pratique" },
  { id: "supabase", name: "Supabase", level: "pratique" },
  { id: "springboot", name: "Spring Boot", level: "actuel" },

  // ── Données & conception ──
  { id: "mysql", name: "MySQL", level: "maitrise" },
  { id: "postgres", name: "PostgreSQL", level: "pratique" },
  { id: "uml", name: "UML · Modélisation", level: "maitrise" },

  // ── Outils, déploiement, tests ──
  { id: "git", name: "Git · GitHub", level: "pratique" },
  { id: "docker", name: "Docker", level: "pratique" },
  { id: "vercel", name: "Vercel", level: "pratique" },
  { id: "render", name: "Render", level: "pratique" },
  { id: "phpunit", name: "PHPUnit", level: "pratique" },

  // ── IA & intégrations ──
  { id: "llama", name: "Llama 3.3 · RAG", level: "pratique" },
  { id: "kkiapay", name: "API Kkiapay", level: "pratique" },
];

/**
 * Pour retrouver une technologie à partir de son id.
 * Exemple : techById["laravel"].name → "Laravel"
 */
export const techById: Record<string, Tech> = {};
for (const tech of stack) {
  techById[tech.id] = tech;
}

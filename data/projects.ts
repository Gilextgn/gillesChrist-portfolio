/**
 * ─────────────────────────────────────────────────────────────
 *  AJOUTER DES IMAGES À UN PROJET
 *  1. Dépose les fichiers dans /public/projects/<slug>/
 *     (ex. /public/projects/sigs/sigs-1.jpg, sigs-2.jpg…)
 *  2. Renseigne `images` avec gallery("<slug>", [textes alternatifs])
 *     → la 1re image devient la couverture 16:9 de la carte,
 *       toutes s'ouvrent dans la lightbox.
 *  Next.js les convertit automatiquement en WebP/AVIF et les charge en lazy loading.
 * ─────────────────────────────────────────────────────────────
 */

export type ProjectImage = { src: string; alt: string };
export type Category = "SaaS" | "Thèse" | "IA" | "Fintech" | "Intégration";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tagline?: string;
  category: Category;
  team?: "Solo" | "Binôme";
  badge?: string;
  status?: string;
  /** Affiché sur la page d'accueil (3 projets conseillés) */
  featured?: boolean;
  /** Titre court affiché sur la couverture quand il n'y a pas encore d'image */
  coverTitle?: string;
  /** Couleur propre au projet (couverture typographique, détails) */
  accent: string;
  summary: string;
  context?: string;
  metrics?: { value: string; label: string }[];
  features: string[];
  /** Identifiants de data/stack.ts */
  stack: string[];
  role: string;
  links: { label: string; href: string; kind: "site" | "code" }[];
  images: ProjectImage[];
  /** true si les captures sont prises sur téléphone (format vertical) */
  capturesMobiles?: boolean;
  /** Lien externe vers une démo vidéo (ex. Google Drive). Laissé vide, le bouton est masqué. */
  demo?: { label: string; href: string };
  details?: { title: string; items: string[] }[];
  keywords?: string[];
};

/**
 * Fabrique la liste des images d'un projet.
 * Exemple : gallery("sigs", ["Tableau de bord", "Caisse"])
 *   → /projects/sigs/sigs-1.jpg (texte alternatif « Tableau de bord »)
 *   → /projects/sigs/sigs-2.jpg (texte alternatif « Caisse »)
 * Le 3e paramètre (facultatif) est l'extension des fichiers : "jpg" par défaut, ou "png".
 */
export function gallery(slug: string, textesAlternatifs: string[], extension = "jpg"): ProjectImage[] {
  const images: ProjectImage[] = [];
  textesAlternatifs.forEach((texte, position) => {
    const numero = position + 1;
    images.push({ src: "/projects/" + slug + "/" + slug + "-" + numero + "." + extension, alt: texte });
  });
  return images;
}

export const projects: Project[] = [
  {
    slug: "dossiers-medicaux",
    featured: true,
    coverTitle: "Clinika",
    title: "Clinika",
    subtitle: "Dossiers médicaux & gestion des urgences en temps réel",
    tagline: "Du clic à l’alerte : la gestion des urgences critiques en temps réel.",
    category: "Thèse",
    team: "Binôme",
    badge: "Mention Bien",
    accent: "#6F8F4E",
    summary:
      "Dans le cadre de notre thèse universitaire, mon binôme et moi avons développé un système de gestion électronique des dossiers médicaux pensé pour optimiser chaque seconde du parcours patient.",
    features: [
      "Admission : création instantanée d'une fiche d'urgence critique, même pour un patient anonyme",
      "Alerte : notification en temps réel chez le médecin, qui prend en charge et prescrit des examens",
      "Laboratoire : le laborantin traite la demande sur son tableau de bord et renvoie des résultats sécurisés",
      "File d'attente priorisée : urgences vitales en tête, score NEWS2 calculé à partir des constantes",
      "Résultats d'analyses transmis au médecin et téléchargeables en PDF",
    ],
    stack: ["laravel", "php", "inertia", "vue", "bootstrap", "reverb"],
    role: "Conception et développement en binôme, dans le cadre de notre thèse à l'UCAO-UUC.",
    links: [],
    images: gallery(
      "dossiers-medicaux",
      [
        "Clinika, espace médecin : file d'attente avec les urgences vitales en tête, consultations en cours et patients en attente avec leur score NEWS2",
        "Clinika, dossier patient en consultation : identité, dernières constantes (température, tension, fréquences, poids, taille) et clôture de la consultation",
        "Clinika : prescription d'examens complémentaires pour un patient, avec option « demande urgente »",
        "Clinika, espace laboratoire : demandes d'analyses en attente de prélèvement, les urgences signalées en rouge",
        "Clinika, espace laboratoire : saisie des résultats d'une analyse urgente avant transmission au médecin",
        "Clinika : liste des résultats d'analyses transmis, téléchargeables en PDF",
        "Clinika : page de connexion",
      ],
      "png",
    ),
    // TODO : colle ici le lien de partage Google Drive de la vidéo de démo
    demo: { label: "Voir la démo vidéo", href: "" },
  },
  {
    slug: "sigs",
    featured: true,
    coverTitle: "SIGS",
    title: "SIGS",
    subtitle: "Système Intégré de Gestion Scolaire",
    tagline: "Suivre les élèves, sécuriser les encaissements, connaître le reste dû en temps réel.",
    category: "SaaS",
    team: "Solo",
    badge: "SaaS multi-écoles",
    accent: "#B07A2A",
    summary:
      "SIGS aide les établissements scolaires à suivre leurs élèves, à sécuriser leurs encaissements et à connaître en temps réel les montants restant dus. C'est une plateforme SaaS multi-écoles avec une API Laravel 11 et une interface React 19 en TypeScript.",
    context:
      "Au départ, c'était un prototype monolithique (un seul index.html avec du PHP procédural). Je l'ai entièrement refondu en deux applications séparées, chacune organisée par domaine métier, sans perdre aucune fonctionnalité ni règle de gestion.",
    metrics: [
      { value: "7", label: "domaines métier" },
      { value: "20+", label: "suites de tests PHPUnit" },
      { value: "2", label: "applications découplées" },
    ],
    features: [
      "Reste dû calculé en direct, paiements verrouillés après validation",
      "Point de caisse, passation entre caissiers, reçus PDF et tickets thermiques avec QR code",
      "Rôles et permissions par case à cocher, avec surcharges individuelles",
      "Données isolées par établissement (multi-tenant) et chiffrées au repos",
    ],
    stack: ["laravel", "php", "rest", "sanctum", "mysql", "postgres", "react", "typescript", "tailwind", "tanstack", "phpunit", "docker", "render", "vercel"],
    role:
      "Conçu et développé seul, de bout en bout : analyse des règles métier, architecture, backend, frontend, sécurité, tests, déploiement et réflexion sur le modèle commercial (frais d'installation puis abonnement).",
    links: [],
    images: gallery(
      "sigs",
      [
        "SIGS — page d'accueil : élèves, classes et paiements réunis dans un seul tableau de bord",
        "SIGS — les points forts : suivi des paiements, reçus, rôles et sauvegardes automatiques",
        "SIGS — page de connexion, avec l'illustration de la caisse « Encaissez en trois gestes »",
      ],
      "png"
    ),
    details: [
      {
        title: "Scolarité",
        items: [
          "Années scolaires, cycles, classes",
          "Inscriptions et réinscriptions (module « Rentrée »)",
          "Élèves et tuteurs, matricule généré automatiquement (ELV-AAAA-000001)",
        ],
      },
      {
        title: "Finances",
        items: [
          "Tranches de scolarité : leur somme ne peut pas dépasser la scolarité annuelle",
          "Frais annexes et mensuels affectables à plusieurs classes en un clic",
          "Paiements multi-lignes non modifiables après validation, reste dû calculé en direct",
        ],
      },
      {
        title: "Encaissement & recouvrement",
        items: [
          "Point de caisse et passation de caisse entre caissiers",
          "Reçus PDF et tickets thermiques avec QR code",
          "Débiteurs filtrables par classe ou par tranche, relances, impression",
        ],
      },
      {
        title: "Ressources humaines & pilotage",
        items: [
          "Enseignants, emplois du temps avec détection des conflits, paie par période",
          "Tableau de bord : taux de recouvrement, répartition par cycle, derniers paiements, principaux débiteurs",
          "Clôture d'année scolaire",
        ],
      },
      {
        title: "Console plateforme (SaaS)",
        items: [
          "Création, suspension et réactivation d'écoles",
          "Multi-sites et groupes scolaires",
          "Facturation des abonnements et relances aux établissements",
        ],
      },
      {
        title: "Sécurité & conformité",
        items: [
          "Authentification SPA par Laravel Sanctum (cookies de session, CSRF), limitation des tentatives",
          "Middleware permission:<code>, rôles et surcharges individuelles",
          "Chiffrement au repos (identité des élèves, coordonnées des tuteurs, téléphones)",
          "Journal d'audit filtrable, sauvegardes SQL automatiques chaque jour",
        ],
      },
      {
        title: "Architecture",
        items: [
          "Backend PHP 8.2 / Laravel 11 modulaire (app/Modules/<Domaine>), routes et migrations chargées automatiquement",
          "Eloquent, Form Requests, services métier, verrou pessimiste contre les collisions de matricules",
          "Frontend React 19, Vite, Tailwind CSS 4, TanStack Query, React Router 7, Recharts, jsPDF — structure src/features/<domaine>",
        ],
      },
      {
        title: "Qualité & DevOps",
        items: [
          "Plus de 20 suites de tests fonctionnels PHPUnit (paiements, permissions, multi-écoles, paie…)",
          "Linting avec Oxlint",
          "Backend conteneurisé (Docker) sur Render, frontend sur Vercel avec proxy API",
        ],
      },
    ],
    keywords: ["Laravel", "React", "TypeScript", "SaaS", "Multi-tenant", "API REST", "Sanctum", "RBAC", "Docker", "PHPUnit", "Gestion scolaire", "Fintech"],
  },
  {
    slug: "edeal",
    featured: true,
    coverTitle: "eDeal",
    title: "eDeal",
    subtitle: "Gestion de dépôt-vente de téléphones",
    tagline: "Vos téléphones, vos dealers, vos comptes. Au clair.",
    category: "SaaS",
    team: "Solo",
    badge: "Mobile first",
    accent: "#F4632B",
    summary:
      "Application web SaaS, pensée mobile d'abord, qui permet aux boutiques de téléphones (iPhone, Samsung…) de gérer le dépôt-vente avec leurs dealers : stock par IMEI, fiches d'état, ventes, comptes et soldes de chaque dealer, plusieurs boutiques par compte.",
    features: [
      "Connexion par e-mail et Google, réinitialisation du mot de passe par code à 6 chiffres",
      "Gestion multi-boutiques avec rôles",
      "Historique des ventes non modifiable",
      "Supabase : PostgreSQL, authentification et Row Level Security",
      "Interface sombre avec accent orange #f4632b",
    ],
    stack: ["nextjs", "typescript", "react", "supabase", "postgres", "vercel"],
    role: "Conception, design UI/UX et développement complet, en solo.",
    links: [{ label: "Voir le site", href: "https://edeal-mu.vercel.app", kind: "site" }],
    // Vérifie que chaque texte alternatif décrit bien la capture correspondante
    capturesMobiles: true,
    images: gallery("edeal", [
      "eDeal — accueil d'une boutique : total vendu sur 30 jours, raccourcis et téléphones en stock (thème sombre)",
      "eDeal — liste du stock avec recherche par numéro IMEI",
      "eDeal — ajout d'un appareil : l'IMEI est lu automatiquement depuis une photo",
      "eDeal — choix de la boutique dans laquelle on travaille, avec son rôle (thème clair)",
      "eDeal — soldes des dealers : ce que chacun doit ou a déjà réglé",
      "eDeal — historique des ventes de la boutique",
    ]),
  },
  {
    slug: "assistant-rag",
    coverTitle: "Assistant IA",
    title: "Assistant IA (RAG)",
    subtitle: "Chatbot d'analyse documentaire",
    category: "IA",
    accent: "#7A4A6B",
    summary:
      "Agent intelligent qui exploite la génération augmentée par récupération (RAG) pour indexer et interroger une base de connaissances. Le programme de campagne de M. Romuald WADAGNI (PDF) sert de source : le chatbot répond aux questions des citoyens à partir de ce document.",
    features: [
      "Indexation d'un document PDF en base de connaissances",
      "Réponses générées par Llama 3.3 à partir des passages retrouvés",
      "Backend Laravel 12",
    ],
    stack: ["laravel", "php", "llama"],
    role: "Conception et développement de l'agent.",
    links: [{ label: "Code source", href: "https://github.com/Gilextgn/chatbot-wadagni-2026", kind: "code" }],
    images: [],
  },
  {
    slug: "fintech-kkiapay",
    coverTitle: "Kkiapay",
    title: "Fintech & flux transactionnels",
    subtitle: "Prototype d'interface de paiement",
    category: "Fintech",
    status: "En amélioration",
    accent: "#8C6A3F",
    summary:
      "Prototype d'interface de paiement inspiré de la cinématique de validation des systèmes SBEE/SONEB, pour tester l'intégration et la sécurité de l'API Kkiapay. Périmètre volontairement limité à l'interface de paiement.",
    features: ["Cinématique de validation inspirée de SBEE/SONEB", "Intégration de l'API Kkiapay", "Backend Laravel 11"],
    stack: ["laravel", "php", "kkiapay"],
    role: "Conception et développement du prototype.",
    links: [],
    images: [],
  },
  {
    slug: "fluxdigital",
    coverTitle: "FluxDigital",
    title: "FluxDigital",
    subtitle: "Intégration web",
    category: "Intégration",
    accent: "#3F7C7A",
    summary: "Travail d'intégration axé sur l'ergonomie, la clarté et l'adaptation à tous les types d'écrans.",
    features: ["Responsive sur tous les écrans", "Hiérarchie visuelle claire"],
    stack: ["htmlcss"],
    role: "Intégration.",
    links: [{ label: "Voir le site", href: "https://gilextgn.github.io/fluxdigital/", kind: "site" }],
    images: gallery(
      "fluxdigital",
      [
        "FluxDigital — page d'accueil : « L'agence qui donne vie à vos idées », avec une illustration sur écran",
        "FluxDigital — section « Une approche 360° » : design produit, développement, SEO et data",
        "FluxDigital — section « Nos créations » : trois projets présentés en cartes illustrées",
      ],
      "png"
    ),
  },
  {
    slug: "calicali",
    coverTitle: "CaliCali",
    title: "CaliCali",
    subtitle: "Site vitrine",
    category: "Intégration",
    accent: "#B5462E",
    summary: "Conception d'une interface utilisateur fluide et structurée selon les bonnes pratiques modernes.",
    features: ["Navigation fluide", "Structure selon les bonnes pratiques"],
    stack: ["htmlcss"],
    role: "Conception et intégration.",
    links: [{ label: "Voir le site", href: "https://gilextgn.github.io/calicali_siteweb/", kind: "site" }],
    images: gallery("calicali", [
      "CaliCali — page d'accueil du restaurant, titre en style graffiti sur une photo de terrasse",
      "CaliCali — section « Notre style urbain » avec texte de présentation et photo",
      "CaliCali — « Carte urbaine » : trois plats présentés en cartes avec leur prix",
      "CaliCali — « Street Talk » : carrousel d'avis de clients",
      "CaliCali — « Contact + Résas » : coordonnées et formulaire de contact",
    ]),
  },
];


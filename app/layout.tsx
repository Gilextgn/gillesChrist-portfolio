import type { Metadata } from "next";
import { Chakra_Petch, Fraunces, Inter_Tight, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

/*
  ── LES POLICES ──
  Next.js les télécharge une seule fois et les sert depuis le site.
  Chaque police est rangée dans une « variable CSS » (ex. --font-inter-tight),
  qu'on utilise ensuite dans app/globals.css.
*/

// Texte courant (paragraphes, boutons)
const policeTexte = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

// Titres (serif élégante)
const policeTitres = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"], // réglages spéciaux de Fraunces (arrondi, fantaisie, taille optique)
  variable: "--font-fraunces",
  display: "swap",
});

// Police « tech » : réservée à ton nom dans la section d'accueil
const policeTech = Chakra_Petch({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-chakra", display: "swap" });

// Petits libellés techniques (« 01. », « PROJETS »…)
const policeMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" });

// Signature manuscrite (section « À propos » uniquement)
const policeSignature = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-mrs", display: "swap" });

const toutesLesPolices = [policeTexte, policeTitres, policeTech, policeMono, policeSignature].map((police) => police.variable).join(" ");

/*
  ── SCRIPT DE DÉMARRAGE ──
  Il s'exécute avant l'affichage de la page :
  1. il applique le thème (clair ou sombre) choisi lors d'une visite précédente,
     pour éviter un « flash » de la mauvaise couleur ;
  2. il ajoute la classe « js » sur <html> : les animations ne s'activent
     que si JavaScript fonctionne (sinon tout le contenu reste visible).
*/
const scriptDeDemarrage = `
  try {
    var themeEnregistre = localStorage.getItem("theme");
    if (themeEnregistre === "light" || themeEnregistre === "dark") {
      document.documentElement.dataset.theme = themeEnregistre;
    }
  } catch (erreur) {}
  document.documentElement.classList.add("js");
`;

/*
  ── INFORMATIONS POUR GOOGLE ET LES RÉSEAUX SOCIAUX ──
  L'image d'aperçu (LinkedIn, WhatsApp…) est fabriquée dans app/opengraph-image.tsx.
*/
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gilles-Christ TOGNISSE — Développeur full-stack",
    template: "%s — Gilles-Christ TOGNISSE", // %s est remplacé par le titre de chaque page
  },
  description:
    "Développeur full-stack à Cotonou. Je conçois et livre des SaaS complets avec Laravel, React et Next.js, de la règle métier au déploiement.",
  openGraph: {
    title: "Gilles-Christ TOGNISSE — Développeur full-stack",
    description: "SaaS complets avec Laravel, React et Next.js, de la règle métier au déploiement.",
    locale: "fr_FR",
    type: "website",
    siteName: "Gilles-Christ TOGNISSE",
  },
  twitter: { card: "summary_large_image" },
};

/** Gabarit commun à toutes les pages : barre de navigation + contenu + pied de page */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning : le script de démarrage modifie <html>, on dit à React que c'est normal
    <html lang="fr" suppressHydrationWarning className={toutesLesPolices}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptDeDemarrage }} />
      </head>
      <body className="overflow-x-hidden font-sans antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

export const site = {
  /**
   * Adresse publique du site, utilisée pour les aperçus LinkedIn.
   * Sur Vercel, on la définit avec la variable NEXT_PUBLIC_SITE_URL.
   * Si elle n'est pas définie, on utilise l'adresse par défaut ci-dessous.
   * Attention : écrire l'adresse sans « / » à la fin.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gilles-christ-tognisse.vercel.app",
  name: "Gilles-Christ TOGNISSE",
  shortName: "Gilles-Christ",
  email: "gilchristtognisse@gmail.com",
  whatsapp: "2290191489743",
  location: "Cotonou, Bénin",
  github: "https://github.com/gilextgn",
  // TODO : remplacer par l'URL de ton profil LinkedIn
  linkedin: "https://www.linkedin.com/",
  cv: "/cv/cv-gilles-christ-tognisse.pdf",
  portrait: "/images/portrait.jpg",
};

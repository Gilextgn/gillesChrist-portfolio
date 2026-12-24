import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Fichier robots.txt : indique aux moteurs de recherche
 * qu'ils peuvent visiter tout le site, et où trouver le plan du site.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*", // « * » = tous les moteurs de recherche
      allow: "/", // ils peuvent visiter toutes les pages
    },
    sitemap: site.url + "/sitemap.xml",
  };
}

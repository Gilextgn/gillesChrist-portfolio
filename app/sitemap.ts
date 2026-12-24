import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

/**
 * Plan du site (accessible sur /sitemap.xml).
 * Il liste toutes les pages pour aider Google à les trouver.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Les pages fixes
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, priority: 1 }, // page d'accueil (la plus importante)
    { url: site.url + "/projets", priority: 0.8 }, // liste des projets
  ];

  // Une page par projet
  for (const projet of projects) {
    pages.push({ url: site.url + "/projets/" + projet.slug, priority: 0.6 });
  }

  return pages;
}

import fs from "node:fs";
import path from "node:path";
import { projects, type Project } from "@/data/projects";

/**
 * Renvoie la liste des projets, en gardant seulement les images
 * qui existent vraiment dans le dossier /public.
 *
 * Pourquoi ? Tu peux déclarer des images dans data/projects.ts avant de les déposer.
 * Tant que le fichier n'est pas là, la carte affiche la couverture « texte »
 * au lieu d'une image cassée.
 *
 * Ce code s'exécute sur le serveur, au moment de construire le site (npm run build).
 */
export function getProjects(): Project[] {
  const resultat: Project[] = [];

  for (const projet of projects) {
    const imagesPresentes = projet.images.filter((image) => {
      // Ex. : /projects/sigs/sigs-1.jpg → <dossier du site>/public/projects/sigs/sigs-1.jpg
      const cheminDuFichier = path.join(process.cwd(), "public", image.src);
      return fs.existsSync(cheminDuFichier);
    });

    // Copie du projet, avec seulement les images présentes
    resultat.push({ ...projet, images: imagesPresentes });
  }

  return resultat;
}

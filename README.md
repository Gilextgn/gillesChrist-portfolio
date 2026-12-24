# Portfolio — Gilles-Christ TOGNISSE

Next.js 16 · TypeScript · Tailwind CSS 4 · Bricolage Grotesque, Inter Tight, Instrument Serif

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Pages

- `/` — accueil : présentation, ce que je fais, 3 projets mis en avant, outils, parcours, contact
- `/projets` — tous les projets, filtrables par catégorie
- `/projets/<slug>` — étude de cas d'un projet (galerie + lightbox)

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Projets (et `featured: true` pour l'accueil) | `data/projects.ts` |
| Outils et niveaux | `data/stack.ts` |
| E-mail, WhatsApp, liens, CV | `data/site.ts` |
| Parcours | `components/Journey.tsx` |

## Ajouter des images à un projet

1. Dépose les fichiers dans `public/projects/<slug>/` : `<slug>-1.jpg`, `<slug>-2.jpg`…
2. Dans `data/projects.ts`, renseigne `images: gallery("<slug>", ["texte alternatif 1", …])`.

La première image devient la couverture. Tant qu'un fichier n'existe pas, le site affiche une
couverture typographique aux couleurs du projet. Les images sont converties en AVIF/WebP et chargées en lazy loading.

## Vidéo de démo (thèse)

La vidéo n'est plus servie par le site : elle se trouve dans `media/app_soutenance.mp4` (hors de `public/`).
Mets-la sur Google Drive (partage « Toute personne disposant du lien »), puis colle le lien dans
`data/projects.ts` → projet `dossiers-medicaux` → `demo.href`. Le bouton « Voir la démo vidéo » apparaîtra.
Une fois en ligne sur Drive, tu peux supprimer `media/`.

## Mettre en ligne (Vercel) et partager sur LinkedIn

1. Pousse le dépôt sur GitHub, puis sur https://vercel.com : **Add New → Project**, importe le dépôt (Vercel détecte Next.js, rien à configurer).
2. Dans **Settings → Environment Variables**, ajoute `NEXT_PUBLIC_SITE_URL` = l'adresse finale du site (ex. `https://gilles-christ-tognisse.vercel.app`), puis redéploie.
3. Vérifie l'aperçu du lien sur https://www.linkedin.com/post-inspector/ avant de publier.

L'image d'aperçu (LinkedIn, WhatsApp…) est générée par `app/opengraph-image.tsx`.

import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./ui";

/** Pied de page : copyright + liens vers tes réseaux */
export default function Footer() {
  // L'année se met à jour toute seule
  const annee = new Date().getFullYear();
  const styleIcone = "grid size-10 place-items-center rounded-full hover:bg-fg/5 hover:text-fg";

  return (
    <footer className="border-t border-fg/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm text-muted md:px-8">
        <p>
          &copy; {annee} {site.name}. Conçu et développé par moi.
        </p>

        <div className="flex items-center gap-1">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styleIcone}>
            <GithubIcon className="size-5" />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styleIcone}>
            <LinkedinIcon className="size-5" />
          </a>
          <a href={"mailto:" + site.email} aria-label="E-mail" className={styleIcone}>
            <Mail className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy, MapPin, Send } from "lucide-react";
import { site } from "@/data/site";
import { Label } from "./ui";
import Reveal from "./Reveal";

/*
  ════════════════════════════════════════════════
  SECTION CONTACT
  Le formulaire n'envoie pas d'e-mail : il ouvre WhatsApp
  avec un message déjà rédigé, que le visiteur n'a plus qu'à envoyer.
  ════════════════════════════════════════════════
*/

// Les choix proposés pour l'objet du message
const objets = ["Offre d'emploi", "Stage", "Mission freelance", "Autre"];

// Style commun aux champs du formulaire (nom, e-mail, message)
const styleChamp = "w-full rounded-xl border border-transparent bg-block-fg px-4 py-3.5 text-ink placeholder:text-ink/50 outline-none transition-colors focus:border-ochre";

export default function Contact() {
  // L'objet choisi (le premier par défaut)
  const [objetChoisi, setObjetChoisi] = useState(objets[0]);
  // Vrai pendant 2 secondes après avoir copié l'adresse e-mail
  const [emailCopie, setEmailCopie] = useState(false);

  // Copie l'adresse e-mail dans le presse-papiers
  async function copierEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setEmailCopie(true);
      // Après 2 secondes, le bouton redevient « Copier »
      setTimeout(() => setEmailCopie(false), 2000);
    } catch {
      // Si la copie est impossible, on ouvre la messagerie à la place
      window.location.href = "mailto:" + site.email;
    }
  }

  // Quand on clique sur « Envoyer sur WhatsApp »
  function envoyerSurWhatsApp(evenement: React.FormEvent<HTMLFormElement>) {
    // Empêche le rechargement de la page (comportement normal d'un formulaire)
    evenement.preventDefault();

    // On récupère ce que le visiteur a tapé
    const formulaire = new FormData(evenement.currentTarget);
    const nom = formulaire.get("name");
    const email = formulaire.get("email");
    const message = formulaire.get("message");

    // On rédige le message WhatsApp, ligne par ligne (\n = retour à la ligne)
    const texte =
      "📩 Message depuis le portfolio de Gilles-Christ !\n\n" +
      "📌 Objet : " + objetChoisi + "\n" +
      "👤 Nom : " + nom + "\n" +
      "📧 Email : " + email + "\n\n" +
      "💬 Message :\n" + message;

    // encodeURIComponent transforme le texte pour qu'il puisse aller dans une adresse web
    const lienWhatsApp = "https://api.whatsapp.com/send?phone=" + site.whatsapp + "&text=" + encodeURIComponent(texte);
    window.open(lienWhatsApp, "_blank", "noopener");
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 pb-28 md:px-8 md:pb-32">
      <Reveal className="grid grid-cols-1 gap-12 rounded-[2rem] bg-block p-6 text-block-fg sm:p-10 lg:grid-cols-12 lg:p-14">
        {/* ─── À GAUCHE : le titre et l'e-mail ─── */}
        <div className="lg:col-span-6">
          <Label className="text-block-fg/70">Contact</Label>
          <h2 className="mt-6 whitespace-nowrap font-display text-[clamp(3.5rem,12vw,6.5rem)] font-semibold italic leading-[0.9] lg:text-[clamp(3.5rem,6.5vw,6.5rem)]">Parlons-en.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-block-fg/80">Un poste, un stage ou un projet ? Écrivez-moi, je réponds rapidement.</p>

          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={"mailto:" + site.email}
                className="break-all font-display text-xl font-bold underline decoration-block-fg/30 underline-offset-8 transition-colors hover:decoration-block-fg md:text-2xl"
              >
                {site.email}
              </a>

              {/* aria-live : les lecteurs d'écran annoncent le changement « Copié » */}
              <button
                type="button"
                onClick={copierEmail}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 rounded-full border border-block-fg/25 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-block-fg/10"
              >
                {emailCopie ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {emailCopie ? "Copié" : "Copier"}
              </button>
            </div>

            <p className="inline-flex items-center gap-2 text-block-fg/80">
              <MapPin className="size-4" aria-hidden="true" /> {site.location}
            </p>
          </div>
        </div>

        {/* ─── À DROITE : le formulaire ─── */}
        <form onSubmit={envoyerSurWhatsApp} className="space-y-4 lg:col-span-6">
          {/* Choix de l'objet : des boutons radio cachés, habillés en pastilles */}
          <fieldset>
            <legend className="mb-3 text-sm font-semibold">Objet</legend>
            <div className="flex flex-wrap gap-2">
              {objets.map((objet) => {
                const estChoisi = objet === objetChoisi;
                const stylePastille = estChoisi ? "border-block-fg bg-block-fg text-block" : "border-block-fg/30 hover:border-block-fg/70";

                return (
                  <label key={objet} className={"cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-block-fg " + stylePastille}>
                    <input type="radio" name="subject" value={objet} checked={estChoisi} onChange={() => setObjetChoisi(objet)} className="sr-only" />
                    {objet}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Votre nom</span>
              <input name="name" required placeholder="Votre nom" autoComplete="name" className={styleChamp} />
            </label>
            <label className="block">
              <span className="sr-only">Votre e-mail</span>
              <input name="email" type="email" required placeholder="Votre e-mail" autoComplete="email" className={styleChamp} />
            </label>
          </div>

          <label className="block">
            <span className="sr-only">Votre message</span>
            <textarea name="message" rows={6} required placeholder="Votre message" className={styleChamp} />
          </label>

          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-block-fg px-6 py-4 font-semibold text-ink transition-colors hover:bg-white sm:w-auto">
            <Send className="size-4" aria-hidden="true" /> Envoyer sur WhatsApp
          </button>
        </form>
      </Reveal>
    </section>
  );
}

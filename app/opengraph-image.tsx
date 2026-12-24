import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

/*
  ════════════════════════════════════════════════
  IMAGE D'APERÇU (1200 × 630 pixels)
  C'est l'image qui s'affiche quand quelqu'un partage le lien
  de ton site sur LinkedIn, WhatsApp, X…
  Next.js la fabrique à partir du code ci-dessous (comme une mini page web).
  Attention : ici, les styles s'écrivent directement dans style={{ … }},
  les classes Tailwind ne fonctionnent pas.
  ════════════════════════════════════════════════
*/

export const alt = "Gilles-Christ TOGNISSE — Développeur full-stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Couleurs du site
const FOND = "#16100D";
const TEXTE = "#F3E9DC";
const TERRE_CUITE = "#C9673F";
const OCRE = "#DDA457";

export default function OpengraphImage() {
  // On lit la photo et on la transforme en texte (base64) pour l'intégrer à l'image
  const cheminPhoto = path.join(process.cwd(), "public", "images", "portrait.jpg");
  const photo = "data:image/jpeg;base64," + fs.readFileSync(cheminPhoto).toString("base64");

  // Les copies pâles du prénom (effet écho) : plus le numéro est grand, plus la copie est haute et pâle
  const copiesEcho = [4, 3, 2, 1];

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: FOND, color: TEXTE }}>
      {/* ─── À gauche : le texte ─── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 80, width: 760 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: "#B5A595" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#9DB07A" }} />
          Disponible · Cotonou, Bénin
        </div>

        <div style={{ display: "flex", position: "relative", marginTop: 60, height: 100 }}>
          {copiesEcho.map((numero) => (
            <div key={numero} style={{ position: "absolute", top: -numero * 14, fontSize: 96, fontWeight: 700, color: TERRE_CUITE, opacity: 0.4 - numero * 0.08 }}>
              GILLES-CHRIST
            </div>
          ))}
          <div style={{ position: "absolute", top: 0, fontSize: 96, fontWeight: 700, color: TERRE_CUITE }}>GILLES-CHRIST</div>
        </div>

        <div style={{ fontSize: 30, letterSpacing: 14, marginTop: 24 }}>TOGNISSE · FULL-STACK</div>
        <div style={{ fontSize: 34, marginTop: 36, lineHeight: 1.3 }}>Je conçois et livre des SaaS complets, de la règle métier au déploiement.</div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 24, color: OCRE }}>Laravel · React · Next.js · Angular · Spring Boot</div>
      </div>

      {/* ─── À droite : la photo en arche, avec un panneau terre cuite décalé ─── */}
      <div style={{ display: "flex", flex: 1, position: "relative" }}>
        <div style={{ position: "absolute", top: 135, left: 75, width: 300, height: 400, borderRadius: "150px 150px 24px 24px", background: TERRE_CUITE }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={300} height={400} style={{ position: "absolute", top: 119, left: 59, objectFit: "cover", objectPosition: "top", borderRadius: "150px 150px 24px 24px" }} />
      </div>
    </div>,
    size,
  );
}

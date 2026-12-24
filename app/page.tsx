import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import FeaturedWork from "@/components/FeaturedWork";
import Tools from "@/components/Tools";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";

/**
 * Page d'accueil : les sections s'affichent dans cet ordre.
 * Pour en déplacer une, déplace simplement sa ligne.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <FeaturedWork />
      <Tools />
      <Journey />
      <Contact />
    </main>
  );
}

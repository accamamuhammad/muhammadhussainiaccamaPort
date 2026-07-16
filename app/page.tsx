import { BonusGame } from "@/components/bonus-game";
import { BootScreen } from "@/components/boot-screen";
import { Footer } from "@/components/footer";
import { LevelSelect } from "@/components/level-select";
import { MapSection } from "@/components/map-section";
import { Nav } from "@/components/nav";
import { SpriteTrail } from "@/components/sprite-trail";

export default function Home() {
  return (
    <>
          <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Accama Muhammad",
            jobTitle: "Full-Stack Developer",
            url: "https://accama.dev",
            address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
            sameAs: [], // add LinkedIn/GitHub/Twitter URLs here
          }),
        }}
      />
      <SpriteTrail />
      <Nav />
<main>
        <BootScreen />
      <LevelSelect />
      <MapSection />
      <BonusGame />
</main>
      <Footer />
    </>
  );
}

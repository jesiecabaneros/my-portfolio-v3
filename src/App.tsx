import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Experience } from "./components/Experience";

// ── PROTOTYPE ────────────────────────────────────────────────────────────────
// Three hero variants for the "AI developer" repositioning, switchable via
// ?variant=A|B|C on this same route. Throwaway — see src/prototype/.
// Fold the winner into components/Hero.tsx, then delete src/prototype/.
import {
  PrototypeSwitcher,
  readVariant,
  type VariantKey,
} from "./prototype/PrototypeSwitcher";
import { HeroVariantA, NAME_A } from "./prototype/HeroVariantA";
import { HeroVariantB, NAME_B } from "./prototype/HeroVariantB";
import { HeroVariantC, NAME_C } from "./prototype/HeroVariantC";

const VARIANT_NAMES: Record<VariantKey, string> = {
  A: NAME_A,
  B: NAME_B,
  C: NAME_C,
};

function usePrototypeVariant() {
  const [variant, setV] = useState<VariantKey>(() =>
    typeof window === "undefined" ? "A" : readVariant(),
  );
  useEffect(() => {
    const sync = () => setV(readVariant());
    window.addEventListener("pt-variant", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("pt-variant", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  return variant;
}
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const variant = usePrototypeVariant();
  const prototyping = !import.meta.env.PROD;

  useEffect(() => {
    // Set dark mode by default for night mode theme
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        {prototyping ? (
          <>
            {variant === "A" && <HeroVariantA />}
            {variant === "B" && <HeroVariantB />}
            {variant === "C" && <HeroVariantC />}
          </>
        ) : (
          <Hero />
        )}
        <About />
        <Skills />
        <Experience />
        {/* <Projects /> todo */}
        {/* make Projects component */}
        <Contact />
      </main>
      <Footer />
      {prototyping && (
        <PrototypeSwitcher current={variant} names={VARIANT_NAMES} />
      )}
    </div>
  );
}

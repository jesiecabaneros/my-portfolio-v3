import { useLenis } from "./lib/motion";
import { Aurora } from "./components/site/Aurora";
import { Nav } from "./components/site/Nav";
import { Hero } from "./components/site/Hero";
import { Bento } from "./components/site/Bento";
import { Marquee } from "./components/site/Marquee";
import { About } from "./components/site/About";
import { WorkReel } from "./components/site/WorkReel";
import { WorkStack } from "./components/site/WorkStack";
import { Experience } from "./components/site/Experience";
import { Certs } from "./components/site/Certs";
import { Contact } from "./components/site/Contact";

export default function App() {
  useLenis();
  return (
    <div className="bg-[#05060b] text-white overflow-x-hidden" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
      <Aurora />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Bento />
        <Marquee />
        <About />
        <WorkReel />
        <WorkStack />
        <Experience />
        <Certs />
        <Contact />
      </main>
    </div>
  );
}
